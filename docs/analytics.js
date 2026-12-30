// Only send statistics for the published archive. Local copies stay offline.
(() => {
  const root = '/hgh-ufo-archive/';
  if (location.origin !== 'https://loong0306.github.io' ||
      ![root, root + 'index.html'].includes(location.pathname)) return;

  const script = document.createElement('script');
  script.async = true;
  script.dataset.goatcounter = 'https://loong0306.goatcounter.com/count';
  script.dataset.goatcounterSettings = JSON.stringify({path: root});
  script.src = 'https://gc.zgo.at/count.js';

  // Keep GoatCounter's normal session-based visits. Count loads and starts
  // separately, even if several happen in the same session.
  let pendingStarts = 0;
  let countedLoad = false;
  function flush() {
    if (document.hidden || !window.goatcounter?.count) return;
    if (!countedLoad) {
      countedLoad = true;
      window.goatcounter.count({event: true, no_session: true,
        path: 'hgh-pageview', title: 'HGH · 页面浏览'});
    }
    while (pendingStarts > 0) {
      pendingStarts--;
      window.goatcounter.count({event: true, no_session: true,
        path: 'hgh-video-play', title: 'HGH · 进近目击模拟播放'});
    }
  }

  // The viewer creates a new video each time either play button is used.
  // Buffering and resuming also fire "playing", but aren't new plays.
  const started = new WeakSet();
  const viewer = document.getElementById('viewer');
  viewer.addEventListener('playing', ({target}) => {
    if (target.tagName !== 'VIDEO' || started.has(target)) return;
    started.add(target);
    pendingStarts++;
    flush();
  }, true);
  viewer.addEventListener('ended', ({target}) => started.delete(target), true);
  document.addEventListener('visibilitychange', flush);
  script.addEventListener('load', flush, {once: true});
  document.head.append(script);
})();
