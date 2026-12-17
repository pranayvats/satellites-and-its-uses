// Mirror the deck's actual position so direct figure selections and Back work too.
function connectPresenter(position, display) {
  const expectedOrigin = location.protocol === 'file:' ? 'null' : location.origin;
  const target = location.protocol === 'file:' ? '*' : location.origin;
  const keys = ['ArrowLeft','ArrowRight','PageUp','PageDown','Home','End'];
  if (document.documentElement.classList.contains('audience')) {
    document.title = 'Audience · ' + document.title;
    const host = window.opener;
    if (!host) return;
    document.querySelectorAll('main a').forEach(link => link.removeAttribute('href'));
    window.addEventListener('message', event => {
      if (event.source !== host || event.origin !== expectedOrigin) return;
      if (event.data?.type === 'slides:position') display(event.data.position);
    });
    // A clicker may be focused on either screen. Only the presenter advances.
    window.addEventListener('keydown', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || !keys.includes(event.key)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (!event.repeat) host.postMessage({type:'slides:key', key:event.key}, target);
    }, true);
    document.addEventListener('dblclick', () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    });
    host.postMessage({type:'slides:ready'}, target);
    return;
  }

  const button = document.querySelector('#present');
  const status = document.createElement('div');
  status.id = 'present-status';
  status.setAttribute('role','status');
  document.body.append(status);
  let screenWindow, monitor, notice;
  function hint(message) {
    clearTimeout(notice);
    status.textContent = message;
    notice = setTimeout(() => { status.textContent = ''; }, 9000);
  }
  function stop() {
    clearInterval(monitor);
    if (screenWindow && !screenWindow.closed) screenWindow.close();
    screenWindow = null;
    button.textContent = 'Presenter mode';
    button.setAttribute('aria-pressed','false');
    hint('');
  }
  function send() {
    if (screenWindow && !screenWindow.closed) {
      screenWindow.postMessage({type:'slides:position', position:position()}, target);
    }
  }
  window.addEventListener('message', event => {
    if (!screenWindow || event.source !== screenWindow || event.origin !== expectedOrigin) return;
    if (event.data?.type === 'slides:ready') {
      send();
      hint('Move the audience window to the second screen. Double-click the slide there for full screen.');
    }
    if (event.data?.type === 'slides:key' && keys.includes(event.data.key)) {
      document.dispatchEvent(new KeyboardEvent('keydown',{key:event.data.key}));
    }
  });
  button.addEventListener('click', () => {
    if (screenWindow && !screenWindow.closed) return stop();
    stop();
    screenWindow = window.open('#audience','_blank','popup,width=1280,height=720');
    if (!screenWindow) return hint('Allow pop-ups for this site and choose Presenter mode again.');
    button.textContent = 'End presenter mode';
    button.setAttribute('aria-pressed','true');
    monitor = setInterval(() => { if (screenWindow.closed) stop(); }, 500);
  });
  window.addEventListener('pagehide', stop);
  document.addEventListener('slidechange', send);
}
