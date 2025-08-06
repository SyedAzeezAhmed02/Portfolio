function toggleMenu(){
  const nav = document.getElementById('navlinks');
  if (!nav) return;
  const isOpen = getComputedStyle(nav).display !== 'none';
  nav.style.display = isOpen ? 'none' : 'flex';
}

function toggleTheme(){
  const r = document.documentElement;
  const isLight = r.classList.contains('light');
  if(isLight){ r.classList.remove('light'); localStorage.setItem('theme','dark'); }
  else{ r.classList.add('light'); localStorage.setItem('theme','light'); }
}

// Persist theme across reloads
(function initTheme(){
  const saved = localStorage.getItem('theme');
  if(saved === 'light'){ document.documentElement.classList.add('light'); }
})();

// Footer year
(function setYear(){
  const el = document.getElementById('year');
  if(el) el.textContent = new Date().getFullYear();
})();

// Local-only avatar preview (teaches how File inputs work)
function previewAvatar(e){
  const file = e.target.files?.[0];
  if(!file) return;
  const url = URL.createObjectURL(file);
  const img = document.querySelector('.avatar');
  if(img){ img.src = url; }
}
