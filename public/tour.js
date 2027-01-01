// Play the product tour once while in view, until the visitor takes over: AV1 outside Safari, hls.js without HLS.
const startDelay = 2000;
const video = document.getElementById("tour");
// Safari and Chrome both play HLS, but Safari decodes AV1 only on some hardware, and AV1 is the smaller download.
const codec = "webkitSetPresentationMode" in HTMLVideoElement.prototype ? "h264" : "av1";
// A page without this script keeps the browser's controls and picks a source itself.
video.controls = false;
video.replaceChildren();

// Whether a source was requested. A failed one is requested again on the next play.
let requested = false;
const fail = () => {
  requested = false;
  video.classList.remove("loaded");
  video.pause();
};
let load = (url) => {
  video.src = url;
};
// Firefox has no HLS. Load hls.js for it once the video is less than a screen away.
if (video.canPlayType("application/vnd.apple.mpegurl")) {
  video.addEventListener("error", fail);
} else {
  await new Promise((resolve) => {
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        resolve();
      },
      { rootMargin: "100%" },
    );
    near.observe(video);
  });
  const { default: Hls } = await import("/vendor/hls-1.7.5.light.min.mjs");
  const hls = new Hls();
  hls.on(Hls.Events.ERROR, (_, { fatal }) => {
    if (fatal) fail();
  });
  hls.attachMedia(video);
  load = (url) => hls.loadSource(url);
}

// Choose the theme on the first play, not earlier: it may change until then.
const start = () => {
  if (!requested) {
    requested = true;
    const theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    load(`/videos/tour-${theme}-${codec}.m3u8`);
  }
  return video.play();
};
// The first frame repeats the poster, so removing it does not flicker.
video.addEventListener("loadeddata", () => video.classList.add("loaded"));

const toggle = document.getElementById("tour-toggle");
const labels = { play: "Play the tour", pause: "Pause the tour", replay: "Replay the tour" };
const showState = () => {
  const state = video.ended ? "replay" : video.paused ? "play" : "pause";
  toggle.dataset.state = state;
  toggle.ariaLabel = labels[state];
};
for (const type of ["play", "pause", "ended"]) video.addEventListener(type, showState);
for (const element of [toggle, video]) {
  element.addEventListener("click", () => {
    // A play that fails or that a pause interrupts is rejected. The button already shows the result.
    if (video.paused) start().catch(() => {});
    else video.pause();
  });
}
showState();
toggle.hidden = false;

// Start only now that the player is ready: attaching hls.js would cancel a pending play.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let timer;
  // The state this script last asked for. In a visible tab, any other state comes from the visitor or the video's end.
  let paused = true;
  const observer = new IntersectionObserver(
    ([entry]) => {
      clearTimeout(timer);
      if (entry.isIntersecting) {
        timer = setTimeout(play, video.currentTime > 0 ? 0 : startDelay);
      } else {
        paused = true;
        video.pause();
      }
    },
    { threshold: 0.5 },
  );
  const release = () => {
    clearTimeout(timer);
    observer.disconnect();
  };
  const play = async () => {
    // play() would restart a video that reached its end as it scrolled away.
    if (video.ended) {
      release();
      return;
    }
    paused = false;
    try {
      await start();
    } catch (error) {
      // Scrolling away aborts a pending play. Any other failure means that the browser blocks autoplay.
      if (error.name !== "AbortError") release();
    }
  };
  for (const type of ["play", "pause"]) {
    video.addEventListener(type, () => {
      // Browsers pause a silent video in a hidden tab and resume it later.
      if (!document.hidden && video.paused !== paused) release();
    });
  }
  video.addEventListener("enterpictureinpicture", release);
  observer.observe(video);
}
