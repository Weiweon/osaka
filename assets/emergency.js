(() => {
  if (typeof document === 'undefined') return;
  const dialog = document.querySelector('#trip-emergency-dialog');
  const trigger = document.querySelector('[data-trip-emergency]');
  const close = dialog?.querySelector('.trip-sos-close');
  const note = document.querySelector('#trip-rescue-note');
  if (!dialog || !trigger || !close || !note) return;
  const key = 'japan-drive-rescue-note';
  try { note.value = localStorage.getItem(key) || ''; } catch (_) {}
  note.addEventListener('input', () => { try { localStorage.setItem(key, note.value); } catch (_) {} });
  trigger.addEventListener('click', () => dialog.showModal());
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
})();
