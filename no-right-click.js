// Turns off the mouse right-click menu. It stays on in text boxes (so people can paste), for touch and for the keyboard.
document.addEventListener('contextmenu', function (e) {
  if (e.button !== 2 || e.pointerType === 'touch') return;
  if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;
  e.preventDefault();
});
