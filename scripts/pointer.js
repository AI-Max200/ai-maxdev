export function mountPointer(gsap, title, light) {
  const context = gsap.context(() => animatePointer(gsap, title, light));
  return () => context.revert();
}

function animatePointer(gsap, title, light) {
  const original = [...title.childNodes];
  const follow = (el, prop, duration) =>
    gsap.quickTo(el, prop, { duration, ease: 'power3.out' });

  // Preserve emphasis from the markup instead of assuming a fixed prefix length.
  title.setAttribute('aria-label', title.textContent);
  title.replaceChildren(...original.map(node => node.cloneNode(true)));
  const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  const letters = [];
  for (const node of textNodes) {
    node.replaceWith(...Array.from(node.data, char => {
      if (/\s/.test(char)) return char;
      const el = document.createElement('span');
      const ink = document.createElement('i');
      ink.textContent = char;
      ink.setAttribute('aria-hidden', 'true');
      el.append(char, ink);
      letters.push({ el, lift: follow(el, 'y', .38), tint: follow(ink, 'opacity', .32) });
      return el;
    }));
  }

  let baseline, radius;
  function measure() {
    const rect = title.getBoundingClientRect();
    baseline = rect.top + rect.height / 2;
    radius = rect.height * 1.05;
    for (const letter of letters) {
      const box = letter.el.getBoundingClientRect();
      letter.center = box.left + box.width / 2;
    }
  }
  const observer = new ResizeObserver(measure);
  observer.observe(document.body);
  observer.observe(title);
  measure();

  const layers = Array.from(light.children);
  gsap.set(layers, { xPercent: -50, yPercent: -50 });
  const followers = layers.map((el, index) => {
    const duration = [.28, .62, .16][index];
    return { x: follow(el, 'x', duration), y: follow(el, 'y', duration) };
  });
  const ringX = follow(layers[2], 'scaleX', .34);
  const ringY = follow(layers[2], 'scaleY', .34);
  function ring(size) {
    ringX(size);
    ringY(size);
  }
  const reveal = gsap.to(light, { autoAlpha: 1, duration: .24, ease: 'none', paused: true });
  const idle = gsap.delayedCall(.5, rest).pause();
  let moving = false;

  function rest() {
    moving = false;
    idle.pause();
    reveal.timeScale(.3).reverse();
    for (const letter of letters) {
      letter.lift(0);
      letter.tint(0);
    }
    ring(1);
  }
  function move({clientX: x, clientY: y}) {
    const snap = !moving && reveal.progress() === 0;
    if (!moving) reveal.timeScale(1).play();
    moving = true;
    idle.restart(true);
    for (const point of followers) {
      point.x(x, snap ? x : undefined);
      point.y(y, snap ? y : undefined);
    }
    // A soft wave follows the nearest letters, with no threshold jump.
    let nearest = 0;
    for (const letter of letters) {
      const distance = Math.hypot(x - letter.center, y - baseline);
      const weight = Math.exp(-2.2 * (distance / radius) ** 2);
      letter.lift(-radius * .075 * weight);
      letter.tint(weight);
      nearest = Math.max(nearest, weight);
    }
    ring(1 + nearest * .65);
  }
  const events = new AbortController();
  const options = { signal: events.signal, passive: true };
  window.addEventListener('pointermove', move, options);
  window.addEventListener('blur', rest, options);
  document.documentElement.addEventListener('pointerleave', rest, options);
  window.addEventListener('pointercancel', rest, options);
  return () => {
    events.abort();
    observer.disconnect();
    title.replaceChildren(...original);
    title.removeAttribute('aria-label');
  };
}
