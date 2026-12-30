(function () {
  'use strict';
  if (window.__pxDemoGuards) return;
  window.__pxDemoGuards = true;

  var modal, dialog, lastFocus;

  function init() {
    if (!document.getElementById('px-demo-badge')) {
      var badge = document.createElement('div');
      badge.id = 'px-demo-badge';
      badge.setAttribute('role', 'status');
      badge.textContent = 'Recruitment demo · no real transactions';
      if (document.getElementById('gl-canvas') || document.body.hasAttribute('data-page')) badge.classList.add('px-demo-badge--immersive');
      document.body.appendChild(badge);
    }
    modal = document.createElement('div');
    modal.id = 'px-demo-modal';
    modal.className = 'px-demo-modal';
    modal.hidden = true;
    modal.innerHTML = '<div class="px-demo-dialog" role="dialog" aria-modal="true" aria-labelledby="px-demo-modal-title" tabindex="-1"><p class="px-demo-kicker" id="px-demo-modal-kicker"></p><h2 id="px-demo-modal-title"></h2><p id="px-demo-modal-text"></p><code class="px-demo-destination" id="px-demo-modal-dest"></code><div class="px-demo-preview" id="px-demo-modal-preview" hidden></div><div class="px-demo-actions" id="px-demo-modal-actions"></div></div>';
    document.body.appendChild(modal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    modal.addEventListener('keydown', trapFocus);
    document.addEventListener('click', interceptExternal, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal && !modal.hidden) { e.preventDefault(); closeModal(); } });
  }

  function interceptExternal(e) {
    if (e.defaultPrevented || e.button !== 0) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var raw = a.getAttribute('href') || '';
    if (!raw || raw.charAt(0) === '#') return;
    var u;
    try { u = new URL(a.href, location.href); } catch (err) { return; }
    var protocol = u.protocol;
    if (protocol !== 'http:' && protocol !== 'https:' && protocol !== 'mailto:' && protocol !== 'tel:') return;
    if ((protocol === 'http:' || protocol === 'https:') && u.origin === location.origin) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    openModal(u, a);
  }

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    return n;
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.documentElement.classList.remove('px-demo-modal-open');
    if (lastFocus && typeof lastFocus.focus === 'function') { try { lastFocus.focus(); } catch (err) {} }
  }

  function trapFocus(e) {
    if (e.key !== 'Tab' || !dialog) return;
    var items = Array.prototype.slice.call(dialog.querySelectorAll('button, a[href]')).filter(function (n) { return !n.disabled && n.offsetParent !== null; });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function openModal(u, sourceAnchor) {
    if (!modal) return;
    lastFocus = sourceAnchor || document.activeElement;
    dialog = modal.querySelector('.px-demo-dialog');
    var kicker = modal.querySelector('#px-demo-modal-kicker');
    var title = modal.querySelector('#px-demo-modal-title');
    var text = modal.querySelector('#px-demo-modal-text');
    var dest = modal.querySelector('#px-demo-modal-dest');
    var preview = modal.querySelector('#px-demo-modal-preview');
    var actions = modal.querySelector('#px-demo-modal-actions');
    actions.innerHTML = '';
    preview.hidden = true; preview.textContent = '';
    var isWhatsApp = /(^|\.)wa\.me$/.test(u.hostname) || /(^|\.)whatsapp\.com$/.test(u.hostname);
    kicker.textContent = u.protocol === 'tel:' ? 'Phone call preview' : u.protocol === 'mailto:' ? 'Email preview' : isWhatsApp ? 'WhatsApp preview' : 'External destination';
    dest.textContent = u.protocol === 'http:' || u.protocol === 'https:' ? u.href : decodeURIComponent(u.href);

    if (u.protocol === 'tel:') {
      title.textContent = 'No call will be placed';
      text.textContent = 'This demo does not open your phone dialler or contact anyone. In a real conversation you can call Position Xero on the number below.';
      actions.appendChild(el('button', { type: 'button', class: 'px-demo-btn px-demo-btn--primary' }, 'Cancel'));
    } else if (u.protocol === 'mailto:') {
      title.textContent = 'Email is disabled in this demo';
      text.textContent = 'This demo will not open your email app or send a message. Nothing has been sent.';
      actions.appendChild(el('button', { type: 'button', class: 'px-demo-btn px-demo-btn--primary' }, 'Cancel'));
    } else if (isWhatsApp) {
      var message = u.searchParams.get('text') || 'Hi Position Xero, I’d like to know more about a website for my business.';
      title.textContent = 'WhatsApp message preview';
      text.textContent = 'This is a synthetic preview of what would be sent. This demo never opens WhatsApp or sends a message — cancel to stay on this page.';
      preview.innerHTML = '';
      preview.appendChild(el('small', null, 'Synthetic message · not sent'));
      preview.appendChild(document.createTextNode(message));
      preview.hidden = false;
      actions.appendChild(el('button', { type: 'button', class: 'px-demo-btn px-demo-btn--primary' }, 'Cancel — nothing sent'));
    } else {
      title.textContent = 'Leaving the demo';
      text.textContent = 'This destination is a third-party website and is not part of the local demo. It opens in a new tab only if you choose to continue. No page is loaded automatically.';
      var cancel = el('button', { type: 'button', class: 'px-demo-btn' }, 'Cancel');
      cancel.addEventListener('click', closeModal);
      actions.appendChild(cancel);
      var go = el('a', { href: u.href, target: '_blank', rel: 'noopener noreferrer', class: 'px-demo-btn px-demo-btn--primary' }, 'Open external site');
      go.addEventListener('click', function () { setTimeout(closeModal, 0); });
      actions.appendChild(go);
    }
    var focusables = actions.querySelectorAll('button, a');
    focusables.forEach(function (b) { b.addEventListener('click', function () { if (b.tagName === 'BUTTON') closeModal(); }); });
    modal.hidden = false;
    document.documentElement.classList.add('px-demo-modal-open');
    var primary = actions.querySelector('.px-demo-btn--primary') || actions.querySelector('button');
    if (primary) primary.focus();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
