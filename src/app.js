import { check, TOPICS, write } from './message.js';

const form = document.getElementById('form');
const $ = id => document.getElementById(id);
const read = () => {
  const data = new FormData(form);
  return { name: data.get('name'), email: data.get('email'), role: data.get('role'), topics: data.getAll('topic') };
};
function showErrors(errors) {
  for (const field of ['name', 'email', 'role', 'topics']) {
    $(`${field}-error`).textContent = errors[field] ?? '';
    const input = form.elements[field];
    if (input instanceof HTMLElement) {
      input.setAttribute('aria-invalid', String(Boolean(errors[field])));
      input.setAttribute('aria-describedby', `${field}-error`);
    }
  }
}
form.elements.role.addEventListener('change', () => {
  const topics = TOPICS[form.elements.role.value] ?? [];
  $('topics').replaceChildren(...topics.map(topic => {
    const label = document.createElement('label');
    label.append(Object.assign(document.createElement('input'), { type: 'checkbox', name: 'topic', value: topic }), topic);
    return label;
  }));
});
form.addEventListener('input', () => { $('result').hidden = true; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const answers = read();
  const errors = check(answers);
  showErrors(errors);
  const first = Object.keys(errors)[0];
  if (first) return (form.elements[first] ?? form.querySelector('[name=topic]'))?.focus();
  $('message').value = write(answers);
  $('copied').textContent = '';
  $('result').hidden = false;
  $('message').focus();
});
$('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('message').value);
    $('copied').textContent = 'Copied.';
  } catch {
    $('message').select();
    $('copied').textContent = 'Press Ctrl+C to copy the selected text.';
  }
});
