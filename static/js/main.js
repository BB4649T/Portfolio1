// ── Cursor
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
(function animCursor(){
  if(cursor) { cursor.style.left=mx+'px'; cursor.style.top=my+'px'; }
  rx+=(mx-rx)*0.14; ry+=(my-ry)*0.14;
  if(ring) { ring.style.left=rx+'px'; ring.style.top=ry+'px'; }
  requestAnimationFrame(animCursor);
})();

document.querySelectorAll('a,button,.skill-chip,.project-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>{
    if(cursor) { cursor.style.transform='translate(-50%,-50%) scale(2.5)'; cursor.style.background='var(--cyan2)'; }
    if(ring) { ring.style.width='60px'; ring.style.height='60px'; }
  });
  el.addEventListener('mouseleave',()=>{
    if(cursor) { cursor.style.transform='translate(-50%,-50%) scale(1)'; cursor.style.background='var(--cyan)'; }
    if(ring) { ring.style.width='40px'; ring.style.height='40px'; }
  });
});

// ── Particles
const particlesEl = document.getElementById('particles');
if(particlesEl) {
    for(let i=0;i<30;i++){
      const p=document.createElement('div');
      p.className='particle';
      p.style.left=Math.random()*100+'vw';
      p.style.animationDuration=(6+Math.random()*12)+'s';
      p.style.animationDelay=(Math.random()*10)+'s';
      p.style.width=p.style.height=(Math.random()>0.5?2:3)+'px';
      particlesEl.appendChild(p);
    }
}

// ── IntersectionObserver
const obs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
      e.target.querySelectorAll('.skill-bar-fill').forEach(b=>b.style.width=b.dataset.width+'%');
      // count-up
      e.target.querySelectorAll('.count-up').forEach(el=>{
        const target=+el.dataset.target; let cur=0;
        const step=target/40;
        const iv=setInterval(()=>{cur=Math.min(cur+step,target);el.textContent=Math.floor(cur);if(cur>=target)clearInterval(iv);},30);
      });
    }
  });
},{threshold:0.15});
document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el=>obs.observe(el));

// Skill bars separately
document.querySelectorAll('.skill-bar-fill').forEach(bar=>{
  const o=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)bar.style.width=bar.dataset.width+'%';});},{threshold:0.5});
  o.observe(bar.parentElement);
});

// ── Timeline
document.querySelectorAll('.timeline-item').forEach((item,i)=>{
  const o=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)setTimeout(()=>item.classList.add('visible'),i*250);});},{threshold:0.3});
  o.observe(item);
});

// ── Parallax hero glow on mousemove
document.addEventListener('mousemove',e=>{
  const g=document.querySelector('.hero-glow');
  const g2=document.querySelector('.hero-glow2');
  if(g){
      const x=(e.clientX/window.innerWidth-0.5)*50,y=(e.clientY/window.innerHeight-0.5)*50;
      g.style.transform=`translate(${x}px,${y}px)`;
      if(g2) g2.style.transform=`translate(${-x*.5}px,${-y*.5}px)`;
  }
});

// ── 3D Tilt cards
document.querySelectorAll('.tilt').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=((e.clientX-r.left)/r.width-0.5)*16;
    const y=-((e.clientY-r.top)/r.height-0.5)*16;
    card.style.transform=`perspective(600px) rotateY(${x}deg) rotateX(${y}deg) scale(1.02)`;
    card.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
    card.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');
  });
  card.addEventListener('mouseleave',()=>{card.style.transform='';});
});
