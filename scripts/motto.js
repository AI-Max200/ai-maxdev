export function createMotto(gsap, button) {
  const lines = Array.from(button.children);
  const label = button.textContent.trim();
  const holds = [];
  const loop = gsap.timeline({ repeat: -1, paused: true });

  for (const line of lines) {
    const text = line.textContent;
    line.setAttribute('aria-label', text);
    line.replaceChildren(...Array.from(text, char => {
      const glyph = document.createElement('span');
      glyph.textContent = char;
      return glyph;
    }));
    const chars = Array.from(line.children);
    gsap.set(chars, { autoAlpha: 0 });
    const start = loop.duration();
    loop.fromTo(chars, { y: 8, autoAlpha: 0, filter: 'blur(2px)' }, {
      y: 0, autoAlpha: 1, filter: 'blur(0px)', ease: 'power2.out',
      duration: .44, stagger: .04, immediateRender: false
    });
    // Store each line's readable position, even if the copy changes length.
    holds.push({ start, readable: loop.duration() + .2 });
    loop.to(chars, {
      y: -9, autoAlpha: 0, ease: 'power2.in',
      duration: .33, stagger: .03
    }, '+=3');
  }
  gsap.set(lines, { visibility: 'visible' });

  function setPlaying(playing) {
    if (playing) {
      loop.play();
    } else {
      const current = holds.filter(line => line.start <= loop.time()).pop();
      loop.pause(current.readable);
    }
    button.setAttribute('aria-label', label + (playing ? '暂停动效' : '开启动效'));
  }
  return { setPlaying };
}
