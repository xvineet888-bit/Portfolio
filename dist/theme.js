(()=>{
 const root=document.documentElement;
 try{if(localStorage.getItem('vineet-theme')==='light')root.dataset.theme='light'}catch{}
 document.addEventListener('DOMContentLoaded',()=>{
  const button=document.querySelector('.theme');
  function render(){
   const light=root.dataset.theme==='light';
   button.setAttribute('aria-label','Switch to '+(light?'dark':'light')+' mode');
   button.title=button.getAttribute('aria-label');
   button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(light?'<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/>')+'</svg>';
  }
  button.onclick=()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('vineet-theme',root.dataset.theme)}catch{}render()};
  render();
 })
})();
