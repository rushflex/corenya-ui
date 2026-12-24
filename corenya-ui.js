/* ==========================================================================
   Corenya UI v1.0.0 — etkileşim katmanı (sekmeler, diyalog, toast)
   Sıfır bağımlılık · IIFE · window.CUI
   ========================================================================== */
(function (global) {
  'use strict';

  var doc = global.document;

  function qsa(selector, scope) {
    return Array.prototype.slice.call((scope || doc).querySelectorAll(selector));
  }

  /* ------------------------------------------------------------------------
     Sekmeler
     HTML: <div data-cui-tabs> <button class="cui-tab" role="tab"
           aria-controls="panel-id" aria-selected="true">…</button> … </div>
           <div class="cui-tab-panel" id="panel-id" role="tabpanel">…</div>
     ------------------------------------------------------------------------ */
  function initTabs(scope) {
    qsa('[data-cui-tabs]', scope).forEach(function (tabs) {
      if (tabs.getAttribute('data-cui-ready') === 'true') return;
      var buttons = qsa('.cui-tab', tabs);
      if (!buttons.length) return;

      buttons.forEach(function (btn, index) {
        if (!btn.id) btn.id = 'cui-tab-' + Math.random().toString(36).slice(2, 9);
        if (!btn.hasAttribute('role')) btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-controls', btn.getAttribute('aria-controls') || '');
        btn.setAttribute('tabindex', '-1');
        btn.dataset.cuiIndex = String(index);
      });

      if (!tabs.hasAttribute('role')) tabs.setAttribute('role', 'tablist');

      function activate(button, focus) {
        buttons.forEach(function (btn) {
          var selected = btn === button;
          btn.setAttribute('aria-selected', selected ? 'true' : 'false');
          btn.tabIndex = selected ? 0 : -1;
          var panel = doc.getElementById(btn.getAttribute('aria-controls'));
          if (panel) {
            panel.hidden = !selected;
            if (!panel.hasAttribute('role')) panel.setAttribute('role', 'tabpanel');
            panel.setAttribute('aria-labelledby', btn.id);
          }
        });
        if (focus) button.focus();
      }

      var initial = buttons.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0] || buttons[0];

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () { activate(btn, false); });
        btn.addEventListener('keydown', function (event) {
          var current = buttons.indexOf(btn);
          var next = null;
          if (event.key === 'ArrowRight') next = buttons[(current + 1) % buttons.length];
          else if (event.key === 'ArrowLeft') next = buttons[(current - 1 + buttons.length) % buttons.length];
          else if (event.key === 'Home') next = buttons[0];
          else if (event.key === 'End') next = buttons[buttons.length - 1];
          if (next) {
            event.preventDefault();
            activate(next, true);
          }
        });
      });

      activate(initial, false);
      tabs.setAttribute('data-cui-ready', 'true');
    });
  }

  /* ------------------------------------------------------------------------
     Diyaloglar
     Aç:  <button data-cui-dialog-open="dialog-id">
     Kapat: <button data-cui-dialog-close> veya backdrop / ESC
     ------------------------------------------------------------------------ */
  function openDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
  }

  function findDialog(el) {
    if (!el) return null;
    if (el.matches && el.matches('dialog.cui-dialog, .cui-dialog')) return el;
    return el.closest ? el.closest('dialog.cui-dialog, .cui-dialog') : null;
  }

  function initDialogs() {
    if (doc.documentElement.getAttribute('data-cui-dialogs-ready') === 'true') return;
    doc.documentElement.setAttribute('data-cui-dialogs-ready', 'true');

    doc.addEventListener('click', function (event) {
      var opener = event.target.closest ? event.target.closest('[data-cui-dialog-open]') : null;
      if (opener) {
        var targetId = opener.getAttribute('data-cui-dialog-open');
        var dialog = targetId ? doc.getElementById(targetId) : null;
        if (dialog) {
          event.preventDefault();
          openDialog(dialog);
        }
        return;
      }

      var closer = event.target.closest ? event.target.closest('[data-cui-dialog-close]') : null;
      if (closer) {
        closeDialog(findDialog(closer));
        return;
      }

      // Backdrop tıklaması: tıklama diyalog kutusunun dışındaysa kapat
      if (event.target && event.target.matches && event.target.matches('dialog.cui-dialog')) {
        var dialogEl = event.target;
        var rect = dialogEl.getBoundingClientRect();
        var inside = event.clientX >= rect.left && event.clientX <= rect.right &&
                     event.clientY >= rect.top && event.clientY <= rect.bottom;
        if (!inside) closeDialog(dialogEl);
      }
    });

    // Diyalog içindeki bir [data-cui-dialog-close] form submit'i engellemesin diye ekstra bir şey gerekmiyor.
  }

  /* ------------------------------------------------------------------------
     Toast
     CUI.toast("Mesaj");
     CUI.toast({ title: "Başlık", message: "Mesaj", variant: "success", duration: 4000 });
     HTML: <button data-cui-toast="Mesaj" data-cui-toast-variant="success">
     ------------------------------------------------------------------------ */
  var ICONS = { success: '✓', error: '✕', warning: '!', info: 'i' };
  var VARIANTS = ['success', 'error', 'warning', 'info'];

  function toast(input, variantArg) {
    var options = (typeof input === 'string')
      ? { message: input, variant: variantArg || 'info' }
      : Object.assign({}, input || {});
    var message = options.message || '';
    var title = options.title || '';
    var variant = VARIANTS.indexOf(options.variant) !== -1 ? options.variant : 'info';
    var duration = options.duration === undefined ? 3800 : Number(options.duration);
    if (!message && !title) return null;

    var stack = doc.querySelector('.cui-toast-stack');
    if (!stack) {
      stack = doc.createElement('div');
      stack.className = 'cui-toast-stack';
      stack.setAttribute('aria-live', 'polite');
      stack.setAttribute('aria-atomic', 'false');
      doc.body.appendChild(stack);
    }

    var el = doc.createElement('div');
    el.className = 'cui-toast cui-toast--' + variant;
    el.setAttribute('role', variant === 'error' ? 'alert' : 'status');

    var icon = doc.createElement('span');
    icon.className = 'cui-toast__icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = ICONS[variant];

    var content = doc.createElement('div');
    content.className = 'cui-toast__content';
    if (title) {
      var titleEl = doc.createElement('p');
      titleEl.className = 'cui-toast__title';
      titleEl.textContent = title;
      content.appendChild(titleEl);
    }
    if (message) {
      var msgEl = doc.createElement('p');
      msgEl.className = 'cui-toast__msg';
      msgEl.textContent = message;
      content.appendChild(msgEl);
    }

    var closeBtn = doc.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'cui-toast__close';
    closeBtn.setAttribute('aria-label', 'Bildirimi kapat');
    closeBtn.innerHTML = '&times;';

    el.appendChild(icon);
    el.appendChild(content);
    el.appendChild(closeBtn);
    stack.appendChild(el);

    var dismissed = false;
    var timer = null;
    var bar = null;

    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      if (timer) global.clearTimeout(timer);
      el.classList.add('is-leaving');
      global.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
        if (stack && !stack.children.length) stack.remove();
      }, 260);
    }

    function startTimer(ms) {
      if (timer) global.clearTimeout(timer);
      timer = global.setTimeout(dismiss, ms);
    }

    closeBtn.addEventListener('click', dismiss);

    if (duration > 0) {
      bar = doc.createElement('span');
      bar.className = 'cui-toast__progress';
      bar.setAttribute('aria-hidden', 'true');
      bar.style.animationDuration = duration + 'ms';
      el.appendChild(bar);
      startTimer(duration);

      el.addEventListener('mouseenter', function () {
        if (timer) global.clearTimeout(timer);
        if (bar) bar.style.animationPlayState = 'paused';
      });
      el.addEventListener('mouseleave', function () {
        if (dismissed) return;
        if (bar) bar.style.animationPlayState = 'running';
        startTimer(1400);
      });
    }

    return { element: el, dismiss: dismiss };
  }

  function initToastTriggers() {
    if (doc.documentElement.getAttribute('data-cui-toasts-ready') === 'true') return;
    doc.documentElement.setAttribute('data-cui-toasts-ready', 'true');

    doc.addEventListener('click', function (event) {
      var trigger = event.target.closest ? event.target.closest('[data-cui-toast]') : null;
      if (!trigger) return;
      toast({
        title: trigger.getAttribute('data-cui-toast-title') || '',
        message: trigger.getAttribute('data-cui-toast') || '',
        variant: trigger.getAttribute('data-cui-toast-variant') || 'info',
        duration: Number(trigger.getAttribute('data-cui-toast-duration') || 3800)
      });
    });
  }

  function init() {
    initTabs(doc);
    initDialogs();
    initToastTriggers();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init, { once: true });
  else init();

  global.CUI = {
    version: '1.0.0',
    toast: toast,
    initTabs: function () { initTabs(doc); },
    initDialogs: initDialogs,
    openDialog: function (id) { openDialog(typeof id === 'string' ? doc.getElementById(id) : id); },
    closeDialog: closeDialog
  };
})(window);
