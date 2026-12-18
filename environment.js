const controls = document.querySelector('.light-controls');
const view = document.getElementById('light-view');
const title = document.getElementById('light-title').textContent;
controls.hidden = false;
for (const button of controls.children) {
  button.addEventListener('click', () => {
    controls.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    view.src = button.dataset.view;
    view.alt = title + ' · ' + button.textContent;
  });
}
