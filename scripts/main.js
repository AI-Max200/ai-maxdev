import { createMotto } from './motto.js';
import { mountPointer } from './pointer.js';

function initMotion(gsap) {
  const button = document.querySelector('.motto');
  const title = document.querySelector('h1');
  const light = document.querySelector('.light');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const motto = createMotto(gsap, button);
  let playing;
  let disposePointer;

  function setPlaying(next) {
    if (playing === next) return;
    playing = next;
    motto.setPlaying(playing);
    if (playing) {
      disposePointer = mountPointer(gsap, title, light);
    } else {
      disposePointer?.();
      disposePointer = undefined;
    }
  }

  button.addEventListener('click', () => setPlaying(!playing));
  preference.addEventListener('change', () => setPlaying(!preference.matches));
  setPlaying(!preference.matches);
  button.disabled = false;
}

if (window.gsap) initMotion(window.gsap);
