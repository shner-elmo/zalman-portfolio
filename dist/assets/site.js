const closeDialog = (event) => event.currentTarget.closest('dialog').close();
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', closeDialog));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
});
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const project = projects.find(item => item.id === button.dataset.project);
    const fields = {title:'name', cat:'category', summary:'summary', brief:'brief', detail:'detail', material:'material'};
    for (const [key, field] of Object.entries(fields)) document.getElementById('proj-'+key).textContent = project[field];
    const image = document.getElementById('proj-img');
    image.src = 'assets/'+project.id+'.webp';
    image.alt = project.alt;
    document.getElementById('project-dialog').showModal();
  });
});
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => document.getElementById(button.dataset.open).showModal()));
document.getElementById('print')?.addEventListener('click', () => window.print());
document.getElementById('brief')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const brief = ['Form & Field — Project brief', '', 'Name: '+data.get('name'), 'Email: '+data.get('email'), '', 'Project idea', data.get('idea')].join('\n');
  const file = URL.createObjectURL(new Blob([brief], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = file;
  link.download = 'Form-and-Field-project-brief.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(file), 1500);
  document.getElementById('brief-status').textContent = 'Your project brief is ready. Check your browser downloads.';
});
const saveButtons = Array.from(document.querySelectorAll('[data-save]'));
const filters = Array.from(document.querySelectorAll('[data-filter]'));
if (saveButtons.length) {
  const storageKey = 'form-field-favorite-designs-v1';
  let saved = new Set();
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(stored)) saved = new Set(stored.filter(value => saveButtons.some(button => button.dataset.save === value)));
  } catch {}
  let filter = 'all';
  function refresh() {
    saveButtons.forEach(button => {
      const selected = saved.has(button.dataset.save);
      button.setAttribute('aria-pressed', String(selected));
      button.textContent = selected ? 'Saved favorite' : 'Save favorite';
      button.closest('.tile').hidden = filter === 'saved' && !selected;
    });
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    document.getElementById('count').textContent = saved.size;
    document.getElementById('empty').hidden = filter !== 'saved' || saved.size > 0;
  }
  saveButtons.forEach(button => button.addEventListener('click', () => {
    const slug = button.dataset.save;
    const name = button.closest('article').dataset.name;
    if (saved.has(slug)) saved.delete(slug); else saved.add(slug);
    let message = name + (saved.has(slug) ? ' saved to favorites.' : ' removed from favorites.');
    try { localStorage.setItem(storageKey, JSON.stringify([...saved])); } catch {message += ' Favorites are available for this visit.';}
    refresh();
    document.getElementById('save-status').textContent = message;
    if (button.closest('.tile').hidden) document.querySelector('[data-filter="saved"]').focus();
  }));
  filters.forEach(button => button.addEventListener('click', () => {filter = button.dataset.filter;refresh();}));
  refresh();
}
