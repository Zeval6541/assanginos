/* main.js — interactions
 - theme toggle (persist)
 - hamburger menu
 - parallax effect on hero
 - reveal on scroll
 - gallery modal with keyboard nav
 - form validation (frontend)
*/

document.addEventListener('DOMContentLoaded', ()=> {

  /* THEME: load/save */
  const themeBtn = document.querySelector('.theme-toggle');
  const body = document.body;
  const saved = localStorage.getItem('site-theme');
  if(saved === 'dark') body.classList.add('dark');

  if(themeBtn){
    themeBtn.addEventListener('click', ()=>{
      body.classList.toggle('dark');
      localStorage.setItem('site-theme', body.classList.contains('dark') ? 'dark' : 'light');
      // small pulse
      themeBtn.animate([{transform:'scale(0.96)'},{transform:'scale(1)'}], {duration:180});
    });
  }

  /* HAMBURGER */
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if(hamburger && navLinks){
    hamburger.addEventListener('click', ()=>{
      const shown = navLinks.style.display === 'flex';
      navLinks.style.display = shown ? '' : 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.background = 'var(--glass)';
      navLinks.style.padding = '10px';
      navLinks.style.borderRadius = '12px';
    });
  }

  /* PARALLAX HERO */
  const heroBg = document.querySelector('.hero__bg');
  if(heroBg){
    window.addEventListener('scroll', ()=> {
      const sc = window.scrollY;
      // subtle translate for parallax
      heroBg.style.transform = `translateY(${Math.min(sc * 0.15, 120)}px) scale(${1 + Math.min(sc * 0.0006, 0.06)})`;
    });
  }

  /* REVEAL ON SCROLL */
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('active');
    });
  }, {threshold:0.12});
  reveals.forEach(r=> revealObserver.observe(r));

  /* GALLERY MODAL */
  const galleryImgs = Array.from(document.querySelectorAll('.gallery img'));
  const modal = document.querySelector('.modal');
  const modalImg = document.querySelector('.modal__img');
  const btnClose = document.querySelector('.modal__close');
  const btnPrev = document.querySelector('.modal__nav.prev');
  const btnNext = document.querySelector('.modal__nav.next');
  let currentIndex = 0;

  function openModal(index){
    currentIndex = index;
    const src = galleryImgs[index].dataset.full || galleryImgs[index].src;
    modal.classList.add('open');
    modalImg.src = src;
    modalImg.alt = galleryImgs[index].alt || 'immagine';
    document.body.style.overflow = 'hidden';
    modal.focus();
  }
  function closeModal(){
    modal.classList.remove('open');
    modalImg.src = '';
    document.body.style.overflow = '';
  }
  function prev(){
    currentIndex = (currentIndex - 1 + galleryImgs.length) % galleryImgs.length;
    openModal(currentIndex);
  }
  function next(){
    currentIndex = (currentIndex + 1) % galleryImgs.length;
    openModal(currentIndex);
  }

  galleryImgs.forEach((img, i)=>{
    img.addEventListener('click', ()=> openModal(i));
    // keyboard accessible
    img.setAttribute('tabindex', '0');
    img.addEventListener('keydown', (e)=> { if(e.key === 'Enter') openModal(i); });
  });

  if(btnClose) btnClose.addEventListener('click', closeModal);
  if(btnPrev) btnPrev.addEventListener('click', prev);
  if(btnNext) btnNext.addEventListener('click', next);
  modal.addEventListener('click', (e)=> { if(e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e)=> {
    if(!modal.classList.contains('open')) return;
    if(e.key === 'Escape') closeModal();
    if(e.key === 'ArrowLeft') prev();
    if(e.key === 'ArrowRight') next();
  });

  /* FORM: basic validation & simulated submit */
  document.querySelectorAll('form').forEach(form=>{
    form.addEventListener('submit', (e)=>{
      if(!form.checkValidity()){
        // let browser display default messages
        return;
      }
      e.preventDefault();
      // simulate submission
      const btn = form.querySelector('button[type="submit"], button.submit');
      if(btn){
        btn.disabled = true;
        btn.textContent = 'Invio...';
      }
      setTimeout(()=>{
        alert('Grazie — messaggio ricevuto (demo).');
        form.reset();
        if(btn){ btn.disabled = false; btn.textContent = 'Invia'; }
      }, 800);
    });
  });

  /* Lazy loading polyfill fallback - use loading="lazy" on images where possible */
});
