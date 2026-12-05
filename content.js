(() => {
  'use strict';
  const life = new AbortController();
  document.addEventListener('click', event => {
    if (!event.isTrusted || event.button !== 0 || !(event.target instanceof Element)) return;
    const button = event.target.closest('button[aria-label="Read aloud"][aria-pressed="false"]');
    if (!button || button.disabled || button.getAttribute('aria-disabled') === 'true') return;
    const transcript = button.closest('[data-rail-chat-transcript="true"]');
    const turn = button.closest('[data-talvt-turn-state="complete"]');
    if (!transcript || !turn || !transcript.contains(turn)) return;
    const bodies = [...turn.querySelectorAll('[data-response-body]')]
      .filter(n => !n.parentElement?.closest('[data-response-body]'));
    if (bodies.length !== 1 || !bodies[0].closest('[data-chatgpt-assistant-response]')) return;
    bodies[0].scrollIntoView({behavior:'instant', block:'start', inline:'nearest'});
  }, {capture:true, signal:life.signal});
  window.addEventListener('pagehide', event => {
    if (!event.persisted) life.abort();
  }, {signal:life.signal});
})();
