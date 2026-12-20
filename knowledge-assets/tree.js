'use strict';
// Native <details> remains usable without JavaScript.
(() => {
  const controls = document.querySelector('.kt-actions');
  if (!controls) return;
  controls.addEventListener('click', event => {
    const button = event.target.closest('button[data-kt]');
    if (!button || !controls.contains(button)) return;
    document.querySelectorAll('.kt-panel details').forEach(node => { node.open = button.dataset.kt === 'open'; });
  });
  controls.hidden = false;
})();
