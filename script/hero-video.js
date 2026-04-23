/* Подгружает разные видео для десктопа и мобильного в hero-секции. */
(function () {
  var video = document.querySelector('.hero-video');
  if (!video) return;

  var mobileQuery = window.matchMedia('(max-width: 768px)');
  var currentSrc = null;

  function applySrc() {
    var desired = mobileQuery.matches
      ? video.getAttribute('data-src-mobile')
      : video.getAttribute('data-src-desktop');
    if (!desired || desired === currentSrc) return;
    currentSrc = desired;

    // Убираем прежние <source>
    while (video.firstChild) video.removeChild(video.firstChild);

    var source = document.createElement('source');
    source.src = desired;
    source.type = 'video/mp4';
    video.appendChild(source);
    video.load();

    var playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(function () { /* autoplay может быть заблокирован */ });
    }
  }

  applySrc();

  // Переключаем при изменении формата экрана (например, повороте).
  if (mobileQuery.addEventListener) {
    mobileQuery.addEventListener('change', applySrc);
  } else if (mobileQuery.addListener) {
    mobileQuery.addListener(applySrc);
  }
})();
