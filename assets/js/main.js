(function () {
  'use strict';

  var $body = document.body;

  // Mobile dynamic viewport height support (matches original Carrd behavior)
  function setupViewportHeight() {
    var ua = navigator.userAgent;
    var isMobile = /Android|iPhone|iPad|iPod/i.test(ua);
    if (!isMobile) return;

    if (window.CSS && CSS.supports && CSS.supports('height', '100svh')) {
      document.documentElement.style.setProperty('--viewport-height', '100svh');
      document.documentElement.style.setProperty('--background-height', '100lvh');
    } else {
      var update = function () {
        document.documentElement.style.setProperty('--viewport-height', window.innerHeight + 'px');
        document.documentElement.style.setProperty('--background-height', (window.innerHeight + 250) + 'px');
      };
      window.addEventListener('load', update);
      window.addEventListener('orientationchange', function () {
        setTimeout(update, 0);
      });
      update();
    }
  }

  // Exact entrance animation definitions matching sylphin3107.uwu.ai
  var effects = {
    'zoom-out': {
      transition: function (speed, delay) {
        return 'opacity ' + speed + 's ease' + (delay ? ' ' + delay + 's' : '') +
               ', transform ' + speed + 's ease' + (delay ? ' ' + delay + 's' : '');
      },
      rewind: function (el, intensity) {
        el.style.opacity = '0';
        el.style.transform = 'scale(' + (1 + 0.05 * intensity) + ')';
      },
      play: function (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
    },
    'fade-right': {
      transition: function (speed, delay) {
        return 'opacity ' + speed + 's ease' + (delay ? ' ' + delay + 's' : '') +
               ', transform ' + speed + 's ease' + (delay ? ' ' + delay + 's' : '');
      },
      rewind: function (el, intensity) {
        el.style.opacity = '0';
        el.style.transform = 'translateX(' + (-1.5 * intensity) + 'rem)';
      },
      play: function (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
    }
  };

  var animations = [
    { selector: '.image-component.instance-5', style: 'zoom-out', speed: 1250, intensity: 7, delay: 125 },
    { selector: '.text-component.instance-45', style: 'fade-right', speed: 1000, intensity: 5, delay: 125 },
    { selector: '.text-component.instance-46', style: 'fade-right', speed: 1000, intensity: 5, delay: 250 },
    { selector: '.icons-component.instance-7', style: 'fade-right', speed: 1000, intensity: 5, delay: 250, stagger: 125, staggerSelector: ':scope > li' }
  ];

  function initAnimations() {
    var queued = [];

    animations.forEach(function (cfg) {
      var container = document.querySelector(cfg.selector);
      if (!container) return;

      var effect = effects[cfg.style];
      var normIntensity = ((cfg.intensity / 10) * 1.75) + 0.25;
      var targets = cfg.staggerSelector
        ? Array.prototype.slice.call(container.querySelectorAll(cfg.staggerSelector))
        : [container];

      targets.forEach(function (el, idx) {
        effect.rewind(el, normIntensity);
        queued.push({
          el: el,
          effect: effect,
          speedSec: cfg.speed / 1000,
          delaySec: (cfg.delay + (cfg.stagger ? idx * cfg.stagger : 0)) / 1000,
          totalMs: cfg.speed + cfg.delay + (cfg.stagger ? idx * cfg.stagger : 0)
        });
      });
    });

    function playAll() {
      // Ensure initial hidden/transformed state is committed before transitioning
      void document.body.offsetHeight;
      queued.forEach(function (item) {
        var origTransition = item.el.style.transition;
        item.el.style.setProperty('backface-visibility', 'hidden');
        item.el.style.transition = item.effect.transition(item.speedSec, item.delaySec);
        item.effect.play(item.el);
        setTimeout(function () {
          item.el.style.removeProperty('backface-visibility');
          item.el.style.transition = origTransition;
        }, item.totalMs * 2);
      });
    }

    var started = false;
    function startEntrance() {
      if (started) return;
      started = true;

      setTimeout(function () {
        requestAnimationFrame(function () {
          $body.classList.remove('is-loading');
          $body.classList.add('is-playing');
          playAll();

          setTimeout(function () {
            $body.classList.remove('is-playing');
            $body.classList.add('is-ready');
          }, 3000);
        });
      }, 100);
    }

    if (document.readyState === 'complete') {
      startEntrance();
    } else {
      window.addEventListener('load', startEntrance);
    }
  }

  // Background Music (trucxinh.mp3) with auto-loop & browser autoplay unlock
  function setupBackgroundMusic() {
    var audio = document.getElementById('bgm-audio');
    var toggleBtn = document.getElementById('bgm-toggle');
    if (!audio || !toggleBtn) return;

    audio.loop = true;
    audio.volume = 0.6;

    var userPaused = false;
    var unlockBound = false;

    function updateUI() {
      var playing = !audio.paused && !audio.ended;
      toggleBtn.classList.toggle('is-playing', playing);
      toggleBtn.classList.toggle('is-waiting', !playing && !userPaused);
      toggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      toggleBtn.setAttribute('title', playing ? 'Tắt nhạc nền' : 'Bật nhạc nền');
    }

    function removeUnlockListeners() {
      if (!unlockBound) return;
      unlockBound = false;
      document.removeEventListener('pointerdown', unlockOnInteract, true);
      document.removeEventListener('keydown', unlockOnInteract, true);
      document.removeEventListener('touchstart', unlockOnInteract, true);
    }

    function unlockOnInteract(ev) {
      if (userPaused) {
        removeUnlockListeners();
        return;
      }
      if (ev && ev.target && toggleBtn.contains(ev.target)) {
        return;
      }
      tryPlay(true);
    }

    function bindUnlockListeners() {
      if (unlockBound) return;
      unlockBound = true;
      document.addEventListener('pointerdown', unlockOnInteract, { capture: true, passive: true });
      document.addEventListener('keydown', unlockOnInteract, { capture: true, passive: true });
      document.addEventListener('touchstart', unlockOnInteract, { capture: true, passive: true });
    }

    function tryPlay(fromInteraction) {
      var playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(function () {
          userPaused = false;
          removeUnlockListeners();
          updateUI();
        }).catch(function () {
          if (!fromInteraction) {
            bindUnlockListeners();
          }
          updateUI();
        });
      } else {
        updateUI();
      }
    }

    toggleBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (audio.paused) {
        userPaused = false;
        tryPlay(true);
      } else {
        userPaused = true;
        removeUnlockListeners();
        audio.pause();
        updateUI();
      }
    });

    audio.addEventListener('play', updateUI);
    audio.addEventListener('pause', updateUI);
    audio.addEventListener('ended', function () {
      if (!userPaused) {
        audio.currentTime = 0;
        tryPlay(false);
      }
    });

    updateUI();
    tryPlay(false);
  }

  setupViewportHeight();
  initAnimations();
  setupBackgroundMusic();
})();
