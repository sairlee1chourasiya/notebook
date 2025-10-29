
const note = document.getElementById('note');
const toggle = document.getElementById('toggle-theme');

// Load saved note
note.value = localStorage.getItem('note') || '';

// Save note on input
note.addEventListener('input', () => {
  localStorage.setItem('note', note.value);
});

// Theme toggle
toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});
