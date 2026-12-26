/* ==========================================================
   Portfolio — security.js
   Client-side UI protections (deterrence layer).
   Note: browsers cannot fully hide source code from direct
   view-source URLs or disable user-installed extensions.
   ========================================================== */
(function () {
  if (!window.ENABLE_SECURITY) return;

  function isEditable(target) {
    if (!target) return false;
    var tag = target.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable;
  }

  function isEmailEl(target) {
    return target && target.closest && !!target.closest('[data-brand-mail]');
  }

  function isCopyableLink(target) {
    return target && target.closest && !!target.closest('[data-link], #resumeBtn');
  }

  function stop(e) {
    try {
      e.preventDefault();
      e.stopPropagation();
    } catch (_) {}
    return false;
  }

  // Block right-click outside editable form fields, email, and social copy links
  document.addEventListener('contextmenu', function (e) {
    if (isEditable(e.target) || isEmailEl(e.target) || isCopyableLink(e.target)) return true;
    return stop(e);
  }, { capture: true });

  // Block common DevTools, view-source, save & print shortcuts
  document.addEventListener('keydown', function (e) {
    var key = (e.key || '').toLowerCase();
    var ctrl = e.ctrlKey || e.metaKey;
    var blocked =
      key === 'f12' ||
      (e.ctrlKey && e.shiftKey && (key === 'i' || key === 'j' || key === 'c' || key === 'k')) ||
      (e.metaKey && e.altKey && (key === 'i' || key === 'j' || key === 'c')) ||
      (ctrl && (key === 'u' || key === 's' || key === 'p'));
    if (blocked) return stop(e);
  }, { capture: true });

  // Block dragging assets outside editable fields
  document.addEventListener('dragstart', function (e) {
    if (e.target && (e.target.closest('input') || e.target.closest('textarea'))) return true;
    return stop(e);
  }, { capture: true });

  // Block text selection, copy & cut outside editable fields and the email ID
  ['selectstart', 'copy', 'cut'].forEach(function (evt) {
    document.addEventListener(evt, function (e) {
      if (isEditable(e.target) || isEmailEl(e.target)) return true;
      return stop(e);
    }, { capture: true });
  });

  // Prevent accidental clickjacking / embedding in external iframes
  try {
    if (window.top !== window.self) {
      window.top.location = window.self.location;
    }
  } catch (_) {}

  // Block view-source redirect guard (cannot intercept direct browser UI navigation)
  if (window.location.href.indexOf('view-source:') === 0) {
    try { window.location.href = '/'; } catch (_) {}
  }

  // Multi-touch guard (prevents accidental pinch zoom gestures)
  document.addEventListener('touchstart', function (e) {
    if (e.touches && e.touches.length > 1) return stop(e);
  }, { passive: false });

  // Silence console output
  try {
    var noop = function () {};
    var c = window.console || {};
    ['log', 'debug', 'info', 'warn', 'error', 'table', 'dir'].forEach(function (m) {
      c[m] = noop;
    });
    window.console = c;
  } catch (_) {}

  // Gentle DevTools open detection (desktop viewports only to avoid mobile false positives)
  var lastNotice = 0;
  function checkDevTools() {
    if (window.innerWidth < 768) return;
    var widthDiff = window.outerWidth - window.innerWidth;
    var heightDiff = window.outerHeight - window.innerHeight;
    var now = Date.now();
    if ((widthDiff > 200 || heightDiff > 220) && now - lastNotice > 2500) {
      lastNotice = now;
      try {
        document.body.innerHTML =
          '<div style="min-height:100vh;display:grid;place-items:center;padding:32px;background:#f6f4f1;color:#0e1022;font-family:\'Fira Sans\',Inter,Arial,sans-serif;text-align:center">' +
            '<div style="max-width:440px;background:#fff;border:1px solid #e4e1dc;border-radius:20px;padding:36px 28px;box-shadow:0 12px 40px rgba(20,20,40,.08)">' +
              '<div style="width:44px;height:44px;margin:0 auto 16px;border-radius:50%;background:rgba(181,82,27,.12);color:#b5521b;display:grid;place-items:center;font-size:20px">!</div>' +
              '<h2 style="margin:0 0 10px;font-size:20px;font-weight:700">Developer tools paused</h2>' +
              '<p style="margin:0 0 22px;font-size:14px;line-height:1.6;color:#3d4052">For a smooth experience, please close developer tools and reload this page to continue browsing.</p>' +
              '<button onclick="location.reload()" style="border:0;border-radius:999px;padding:10px 24px;background:#b5521b;color:#fff;font-size:13.5px;font-weight:600;cursor:pointer">Reload page</button>' +
            '</div>' +
          '</div>';
      } catch (_) {
        location.reload();
      }
    }
  }
  setInterval(checkDevTools, 1800);
})();
