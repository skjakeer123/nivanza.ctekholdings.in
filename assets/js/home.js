(function(){
  const root  = document.querySelector('[data-js="slider"]');
  if (!root) return;

  const slides = Array.from(root.querySelectorAll('.slide'));
  const prevBtn = root.querySelector('[data-js="prev"]');
  const nextBtn = root.querySelector('[data-js="next"]');
  const dotsBox = root.querySelector('[data-js="dots"]');

  let i = 0, timer = null, delay = 6000, hover = false;

  // Build dots
  slides.forEach((_, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', `Go to slide ${idx+1}`);
    b.addEventListener('click', () => goto(idx));
    dotsBox.appendChild(b);
  });
  const dots = Array.from(dotsBox.children);

  function setActive(index){
    slides.forEach((s, k) => s.classList.toggle('is-active', k === index));
    dots.forEach((d, k) => d.setAttribute('aria-selected', k === index ? 'true':'false'));
  }

  function goto(n){
    i = (n + slides.length) % slides.length;
    setActive(i);
    restart();
  }

  function next(){ goto(i+1); }
  function prev(){ goto(i-1); }

  function start(){
    if (timer) return;
    timer = setInterval(() => { if (!hover) next(); }, delay);
  }
  function stop(){ clearInterval(timer); timer = null; }
  function restart(){ stop(); start(); }

  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  root.addEventListener('mouseenter', () => { hover = true; });
  root.addEventListener('mouseleave', () => { hover = false; });

  // Init
  setActive(0); start();
})();

(function(){
  const MOBILE_BP = 900;                     // loop only at/below this width
  const slider = document.getElementById('circleSlider');
  if (!slider) return;

  const track = slider.querySelector('.circle-track');
  const originalHTML = track.innerHTML;      // authoritative set (single)
  let setWidth = 0;
  let ticking = false;
  let loopingEnabled = false;

  // ---------- helpers used in loop mode ----------
  function buildTriplicate(){
    track.innerHTML = originalHTML + originalHTML + originalHTML; // A|B|C
  }

  function gapSize(){
    const cs = getComputedStyle(track);
    const gap = parseFloat(cs.columnGap || cs.gap || 0);
    return isNaN(gap) ? 0 : gap;
  }

  function measureSetWidth(){
    const children = Array.from(track.children);
    const count = children.length / 3;       // one block length
    const firstOfB = children[count];
    const lastOfB  = children[count*2 - 1];
    const start = firstOfB.offsetLeft;
    const end   = lastOfB.offsetLeft + lastOfB.offsetWidth;
    return end - start + gapSize();
  }

  function jumpToMiddle(){
    slider.scrollLeft = setWidth + 1;        // sit inside middle block (B)
  }

  function loopOnScroll(){
    const maxLeft = setWidth * 2;            // end of C
    const minLeft = 0;                       // start of A

    if (slider.scrollLeft <= minLeft + 2){
      slider.scrollLeft += setWidth;         // jump right by one set
    } else if (slider.scrollLeft >= maxLeft - slider.clientWidth - 2){
      slider.scrollLeft -= setWidth;         // jump left by one set
    }
  }

  function onScroll(){
    if (!loopingEnabled) return;
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(()=>{
      loopOnScroll();
      ticking = false;
    });
  }

  // ---------- mode switches ----------
  function enableLoopMode(){
    if (loopingEnabled) return;
    loopingEnabled = true;

    buildTriplicate();
    requestAnimationFrame(()=>{
      setWidth = measureSetWidth();
      jumpToMiddle();
    });

    slider.addEventListener('scroll', onScroll, { passive: true });
  }

  function disableLoopMode(){
    if (!loopingEnabled) return;
    loopingEnabled = false;

    slider.removeEventListener('scroll', onScroll);
    track.innerHTML = originalHTML;          // restore single set
    slider.scrollLeft = 0;                   // reset position
  }

  function decideMode(){
    if (window.innerWidth <= MOBILE_BP){
      enableLoopMode();                     
    } else {
      disableLoopMode();                    
    }
  }

  // ---------- init ----------
  window.addEventListener('load', decideMode);
  decideMode();                              
  let resizeTimer;
  window.addEventListener('resize', ()=>{
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(decideMode, 180);
  });
})();