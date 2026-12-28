// Without this script, or with reduced motion on, the apps stay a plain wrapped list.
const apps = document.getElementById('apps');
const pause = document.getElementById('pause');

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (const list of apps.querySelectorAll('.strip ul')) {
    // The copy makes the loop seamless; screen readers and Tab skip it.
    const copy = list.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    for (const link of copy.querySelectorAll('a')) link.tabIndex = -1;
    list.after(copy);
  }
  apps.classList.add('drift');
  pause.hidden = false;
  pause.addEventListener('click', () => {
    const paused = apps.classList.toggle('paused');
    pause.textContent = paused ? pause.dataset.play : pause.dataset.pause;
  });
}
