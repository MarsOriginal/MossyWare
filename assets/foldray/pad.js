// Local sketch demo. Ink lives only in this page's SVG and disappears on reload.
document.querySelectorAll('.foldray-pad').forEach((pad) => {
  const paper = pad.querySelector('.pad-paper');
  const ink = pad.querySelector('.pad-ink');
  const toggle = pad.querySelector('.pad-toggle');
  const undo = pad.querySelector('.pad-undo');
  const clear = pad.querySelector('.pad-clear');
  const tools = pad.querySelectorAll('[data-tool]');
  const history = [];
  let tool = 'pen';
  let stroke;

  function updateControls() {
    const empty = paper.hasAttribute('data-blank') && !ink.childElementCount;
    clear.toggleAttribute('data-empty', empty);
    clear.title = empty ? clear.dataset.restore : clear.dataset.clear;
    clear.setAttribute('aria-label', clear.title);
    undo.disabled = !history.length;
  }

  function remember(revert) {
    history.push(revert);
    if (history.length > 64) history.shift();
    updateControls();
  }

  function finish() {
    if (!stroke) return;
    const { line, id } = stroke;
    stroke = null;
    if (ink.hasPointerCapture(id)) ink.releasePointerCapture(id);
    remember(() => line.remove());
  }

  function setWriting(active) {
    if (!active) finish();
    pad.toggleAttribute('data-writing', active);
  }

  toggle.addEventListener('click', () => setWriting(!pad.hasAttribute('data-writing')));
  tools.forEach((button) => button.addEventListener('click', () => {
    finish();
    tool = button.dataset.tool;
    tools.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    setWriting(true);
  }));

  undo.addEventListener('click', () => {
    finish();
    history.pop()?.();
    updateControls();
  });
  clear.addEventListener('click', () => {
    finish();
    const lines = [...ink.children];
    const blank = paper.hasAttribute('data-blank');
    ink.replaceChildren();
    paper.toggleAttribute('data-blank', !clear.hasAttribute('data-empty'));
    remember(() => {
      paper.toggleAttribute('data-blank', blank);
      ink.replaceChildren(...lines);
    });
  });

  pad.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setWriting(false);
    if ((event.ctrlKey || event.metaKey) && event.key === 'z' && !undo.disabled) {
      event.preventDefault();
      undo.click();
    }
  });

  // Normalise points to the SVG viewBox so resizing never erases a stroke.
  function point(event, box) {
    return {
      x: Math.round((event.clientX - box.left) * 960 / box.width),
      y: Math.round((event.clientY - box.top) * 500 / box.height)
    };
  }

  ink.addEventListener('pointerdown', (event) => {
    if (stroke || !event.isPrimary || event.button !== 0) return;
    // Let touch scroll the page until a visitor explicitly picks a tool.
    if (event.pointerType === 'touch' && !pad.hasAttribute('data-writing')) return;
    event.preventDefault();
    const box = ink.getBoundingClientRect();
    ink.setPointerCapture(event.pointerId);
    setWriting(true);
    toggle.focus({ preventScroll: true });
    const line = document.createElementNS(ink.namespaceURI, 'path');
    const marker = tool === 'marker';
    line.setAttribute('stroke', marker ? '#9ee849' : '#163821');
    line.setAttribute('stroke-width', marker ? '30' : '4');
    if (marker) line.setAttribute('opacity', '.54');
    const { x, y } = point(event, box);
    const d = `M${x} ${y}l.01 0`;
    line.setAttribute('d', d);
    ink.append(line);
    stroke = { id: event.pointerId, box, line, x, y, d };
  });

  const move = (event) => {
    if (stroke?.id !== event.pointerId) return;
    const samples = event.getCoalescedEvents?.();
    for (const sample of samples?.length ? samples : [event]) {
      const { x, y } = point(sample, stroke.box);
      const { x: lastX, y: lastY } = stroke;
      if (x === lastX && y === lastY) continue;
      // Join sample midpoints with a curve through the previous pen position.
      stroke.d += `Q${lastX} ${lastY} ${(x + lastX) / 2} ${(y + lastY) / 2}`;
      stroke.x = x;
      stroke.y = y;
    }
    stroke.line.setAttribute('d', `${stroke.d}L${stroke.x} ${stroke.y}`);
  };
  ink.addEventListener('pointermove', move);
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    ink.addEventListener(type, (event) => {
      if (stroke?.id !== event.pointerId) return;
      if (type === 'pointerup') move(event);
      finish();
    });
  }
  window.addEventListener('blur', finish);

  pad.setAttribute('data-ready', '');
  if ('IntersectionObserver' in window) {
    const intro = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      intro.disconnect();
      if (document.documentElement.hasAttribute('data-paused') ||
          matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const arrow = pad.querySelector('.pad-arrow');
      const stop = () => pad.classList.remove('pad-intro');
      arrow.addEventListener('animationend', stop, { once: true });
      arrow.addEventListener('animationcancel', stop, { once: true });
      pad.classList.add('pad-intro');
    }, { threshold: .25 });
    intro.observe(pad);
  }
});
