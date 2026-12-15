const chapters = [...document.querySelectorAll('.chapters a')];
function updateChapter() {
  const current = chapters.filter(a => document.querySelector(a.hash).getBoundingClientRect().top <= 145).pop() || chapters[0];
  for (const item of chapters) {
    if (item === current) item.setAttribute('aria-current','location');
    else item.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateChapter, {passive:true});
updateChapter();
