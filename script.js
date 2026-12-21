
/* ===== Edit these ===== */
const SITE={photoSrc:"images/image-1.webp",artSrc:"images/image-2.webp",resumeUrl:"https://nakulsingh139.github.io/portfolio/resume.pdf"};

// Add a URL to show its button. Empty = hidden.
const LINKS={
  github:"https://github.com/nakulsingh139",
  linkedin:"https://www.linkedin.com/in/nakulsingh7/",
  leetcode:"",
  medRepo:"https://github.com/nakulsingh139/MedVault",
  medDemo:"https://medvault-ashok.netlify.app",
  obysRepo:"https://github.com/nakulsingh139/obys-agency",
  obysDemo:"https://nakulsingh139.github.io/obys-agency/",
  winRepo:"https://github.com/nakulsingh139/WinLand",
  winDemo:""
};

const SHOTS={
  obys:"images/image-3.jpeg",
  medvault:"images/image-4.jpeg",
  winland:""
};
/* ====================== */

const $=(s,c=document)=>c.querySelector(s),
$$=(s,c=document)=>[...c.querySelectorAll(s)];

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,
fine=matchMedia('(hover: hover) and (pointer: fine)');

const sil='<svg viewBox="0 0 400 500" fill="currentColor" aria-hidden="true"><ellipse cx="200" cy="170" rx="78" ry="94"/><path d="M168 250h64v50c0 8 40 22 90 40 40 14 58 60 58 160H20c0-100 18-146 58-160 50-18 90-32 90-40z"/></svg>';

$$('[data-ph]').forEach((e,k)=>{
  const src=k?SITE.photoSrc:SITE.artSrc;
  if(src){
    const i=new Image();
    i.src=src;
    i.alt="";
    i.className="ph";
    i.decoding="async";
    e.appendChild(i);
  }else{
    e.innerHTML=sil;
  }
});

const toast=t=>{
  const e=$('#toast');
  e.textContent=t;
  e.classList.add('on');
  clearTimeout(e.t);
  e.t=setTimeout(()=>e.classList.remove('on'),3500);
};

/* ===== RESUME: OPEN PDF IN NEW TAB ===== */

const resumeBtn=$('#resume-btn');

if(resumeBtn){
  if(resumeBtn.tagName==='A'){
    resumeBtn.href=SITE.resumeUrl || '#';
    resumeBtn.target='_blank';
    resumeBtn.rel='noopener noreferrer';
  }else{
    resumeBtn.addEventListener('click',()=>{
      if(!SITE.resumeUrl){
        return toast('My resume is coming soon.');
      }
      window.open(SITE.resumeUrl,'_blank','noopener');
    });
  }

  if(SITE.resumeUrl){
    resumeBtn.innerHTML='<svg class="ui" aria-hidden="true"><use href="#i-dl"/></svg>Resume';
  }else{
    resumeBtn.textContent='Resume soon';
  }
}

/* ===== LEETCODE LINK ===== */

if(LINKS.leetcode){
  $('#lc').outerHTML='<a class="ib" target="_blank" rel="noopener" aria-label="LeetCode" title="LeetCode" href="'+LINKS.leetcode+'"><svg class="ui"><use href="#i-lc"/></svg></a>';
}

/* ===== CONTACT FORM ===== */

$('#cf').addEventListener('submit',e=>{
  e.preventDefault();
  const f=new FormData(e.target),l=document.createElement('a');

  l.href='mailto:nakulsingh2513@gmail.com?subject='+
    encodeURIComponent(f.get('t')+' from '+f.get('n'))+
    '&body='+
    encodeURIComponent(f.get('m')+'\n\n'+f.get('n')+'\n'+f.get('e'));

  l.click();
  toast('Opening your email app. If nothing opens, email me directly.');
});

/* ===== PROJECT IMAGES ===== */

[['obys','#art-obys'],['medvault','#art-med'],['winland','#art-win']].forEach(([k,s])=>{
  if(SHOTS[k])$(s).insertAdjacentHTML('afterbegin','<img class="shot" alt="" src="'+SHOTS[k]+'">');
});

/* ===== PROJECT LINKS ===== */

$$('[data-link]').forEach(a=>{
  const u=LINKS[a.dataset.link];
  if(u)a.href=u;
  else a.remove();
});

/* ===== HERO SECTION ===== */

const hero=$('.hero'),
pin=()=>hero.style.top=Math.min(0,innerHeight-hero.offsetHeight)+'px';

new ResizeObserver(pin).observe(hero);
addEventListener('resize',pin);

/* ===== QR CODE ===== */

(()=>{
  let s=7,c='';
  const n=21,
  f=(x,y)=>x==0||x==6||y==0||y==6||(x>1&&x<5&&y>1&&y<5);

  for(let y=0;y<n;y++){
    for(let x=0;x<n;x++){
      const o=[[0,0],[14,0],[0,14]].find(p=>x>=p[0]&&x<p[0]+7&&y>=p[1]&&y<p[1]+7);
      let on;

      if(o)on=f(x-o[0],y-o[1]);
      else{
        s=(s*1103515245+12345)&0x7fffffff;
        on=(s>>16)&1;
      }

      c+='<i class="'+(on?'o':'')+'" style="--d:'+(x+y)+'"></i>';
    }
  }

  $('.qr').innerHTML=c;

  const io=new IntersectionObserver(l=>
    l.forEach(e=>e.target.classList.toggle('go',e.isIntersecting)),
    {threshold:.4}
  );

  ['#art-med','#art-obys'].forEach(q=>io.observe($(q)));
})();

/* ===== YEAR ===== */

$('#yr').textContent=new Date().getFullYear();

/* ===== TEXT ANIMATION ===== */

['w1','w2'].forEach(id=>{
  const e=$('#'+id);
  e.innerHTML=[...e.textContent].map((c,i)=>'<span style="--i:'+i+'">'+c+'</span>').join('');
});

/* ===== SKILLS ===== */

const ICON={
  'C++':'cpp',
  'JavaScript':'js',
  'HTML5':'html',
  'CSS3':'css',
  'React.js':'react',
  'Tailwind CSS':'tw',
  'Node.js':'node',
  'Express.js':'ex',
  'PostgreSQL':'pg',
  'Python':'py',
  'SQL':'sql',
  'Git':'git',
  'GitHub':'gh',
  'VS Code':'vs',
  'Data Structures & Algorithms':'dsa'
};

const ico=k=>'<svg class="ic" aria-hidden="true"><use href="#i-'+k+'"/></svg>';

const SK=[
  ['Programming languages',['C++','Python','JavaScript'],'s3'],
  ['Frontend development',['HTML5','CSS3','React.js','Tailwind CSS'],'s3'],
  ['Backend development',['Node.js','Express.js'],''],
  ['Databases',['PostgreSQL','SQL'],''],
  ['Tools and technologies',['Git','GitHub','VS Code'],''],
  ['Computer science fundamentals',['Data Structures & Algorithms'],'s6']
];

$('#bento').innerHTML=SK.map(([h,l,c])=>
  '<div class="tile '+c+'"><h3 class="mono">'+h+'</h3><div class="chips">'+
  l.map(n=>'<span class="sk">'+ico(ICON[n])+n.replace('&','&amp;')+'</span>').join('')+
  '</div></div>'
).join('');

/* ===== STATEMENT ANIMATION ===== */

$('#stmt').innerHTML=$('#stmt').textContent.split(' ').map(w=>
  w[0]=='*'
    ?'<span class="w k">'+w.replace(/\*/g,'')+'</span>'
    :'<span class="w">'+w+'</span>'
).join(' ');

const words=$$('.w');
const stage=$('#stage');
let live=false;

const set=v=>stage.style.setProperty('--split',v+'%');

function intro(){
  document.body.classList.remove('loading');
  document.body.classList.add('in');

  if(reduce){
    live=true;
    document.body.classList.add('ready');
    return;
  }

  set(100);
  const t0=performance.now();

  (function f(t){
    const p=Math.min((t-t0)/1500,1);
    set(100-50*(1-Math.pow(1-p,3)));

    if(p<1)requestAnimationFrame(f);
    else{
      live=true;
      document.body.classList.add('ready');
      startDemo();
    }
  })(t0);
}

setTimeout(intro,60);

if(reduce)words.forEach(w=>w.classList.add('on'));

/* ===== SPLIT DEMO ===== */

let zone=null,dtm=[];
const tp=$('.tp');

$('.sw').insertAdjacentHTML(
  'beforeend',
  '<p class="hint mono" id="hint">'+
  (fine.matches?'Hover the left or right side':'Tap the top or bottom half')+
  '</p>'
);

function go(z){
  if(z===zone)return;
  zone=z;

  if(z){
    tp.dataset.z=z;
    $('#hint').classList.add('gone');
    set(z=='l'?70:30);
  }else{
    delete tp.dataset.z;
    set(50);
  }
}

function stopDemo(){
  dtm.forEach(clearTimeout);
  dtm=[];
}

function startDemo(){
  if(reduce)return;

  dtm=[
    setTimeout(()=>go('l'),900),
    setTimeout(()=>go('r'),3800),
    setTimeout(()=>go(null),6700)
  ];
}

function zoneAt(e){
  const b=stage.getBoundingClientRect(),
  f=matchMedia('(max-width:800px)').matches
    ?(e.clientY-b.top)/b.height
    :(e.clientX-b.left)/b.width;

  return f<.5?'l':'r';
}

stage.addEventListener('pointermove',e=>{
  if(!live||e.pointerType!=='mouse')return;
  stopDemo();
  go(zoneAt(e));
});

stage.addEventListener('pointerdown',e=>{
  if(!live||e.pointerType==='mouse')return;
  stopDemo();
  go(zoneAt(e));
});

[['.sd-l','l'],['.sd-r','r']].forEach(([q,z])=>{
  const el=$(q);

  el.addEventListener('pointerenter',e=>{
    if(live&&e.pointerType==='mouse'){
      stopDemo();
      go(z);
    }
  });

  el.addEventListener('pointerleave',e=>{
    if(e.pointerType==='mouse')go(null);
  });
});

document.addEventListener('pointerdown',e=>{
  if(zone&&!stage.contains(e.target)&&!e.target.closest('.sd'))go(null);
});

stage.addEventListener('pointerleave',e=>{
  if(live&&e.pointerType==='mouse')go(null);
});

/* ===== REVEAL ANIMATIONS ===== */

const io=new IntersectionObserver(es=>
  es.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('on');
      io.unobserve(e.target);
    }
  }),
  {threshold:.12}
);

$$('.rv').forEach(e=>io.observe(e));

/* ===== SCROLL PROGRESS + NAV ===== */

const bar=$('#bar'),
nav=$('#nav');

let tick=false,ly=0;

function onScroll(){
  const h=document.documentElement,
  max=h.scrollHeight-innerHeight;

  bar.style.transform='scaleX('+(max>0?scrollY/max:0)+')';

  nav.classList.toggle('hide',scrollY>ly&&scrollY>200);
  ly=scrollY;

  if(!reduce){
    const r=$('#stmt').getBoundingClientRect(),
    p=Math.max(0,Math.min(1,(innerHeight*.85-r.top)/(r.height+innerHeight*.35))),
    k=Math.round(p*words.length);

    words.forEach((w,i)=>w.classList.toggle('on',i<k));
  }

  tick=false;
}

addEventListener('scroll',()=>{
  if(!tick){
    tick=true;
    requestAnimationFrame(onScroll);
  }
},{passive:true});

onScroll();

/* ===== CUSTOM CURSOR + HOVER EFFECTS ===== */

if(fine.matches&&!reduce){
  const cur=$('.cur'),
  root=document.body;

  let x=0,y=0,cx=0,cy=0;

  addEventListener('pointermove',e=>{
    x=e.clientX;
    y=e.clientY;
    cur.classList.add('on');
    root.style.setProperty('--cx',x+'px');
    root.style.setProperty('--cy',y+'px');
  });

  document.addEventListener('pointerleave',()=>cur.classList.remove('on'));

  (function f(){
    cx+=(x-cx)*.18;
    cy+=(y-cy)*.18;
    cur.style.transform='translate('+cx+'px,'+cy+'px)';
    requestAnimationFrame(f);
  })();

  $$('a,button').forEach(a=>{
    a.addEventListener('pointerenter',()=>cur.classList.add('big'));
    a.addEventListener('pointerleave',()=>cur.classList.remove('big'));
  });

  $$('.mag').forEach(m=>{
    m.addEventListener('pointermove',e=>{
      const b=m.getBoundingClientRect();

      m.style.transform='translate('+
        (e.clientX-b.left-b.width/2)*.25+'px,'+
        (e.clientY-b.top-b.height/2)*.35+'px)';
    });

    m.addEventListener('pointerleave',()=>m.style.transform='');
  });

  $$('.tile').forEach(t=>{
    t.addEventListener('pointermove',e=>{
      const b=t.getBoundingClientRect();

      t.style.setProperty('--mx',e.clientX-b.left+'px');
      t.style.setProperty('--my',e.clientY-b.top+'px');
    });
  });

  $$('.art').forEach(a=>{
    a.addEventListener('pointermove',e=>{
      const b=a.getBoundingClientRect(),
      px=e.clientX-b.left,
      py=e.clientY-b.top;

      a.style.setProperty('--x',(px-44)+'px');
      a.style.setProperty('--y',(py-44)+'px');

      a.style.transform='perspective(900px) rotateY('+
        (px/b.width-.5)*6+'deg) rotateX('+
        -(py/b.height-.5)*6+'deg)';
    });

    a.addEventListener('pointerleave',()=>a.style.transform='');
  });
}

/* ===== WAIT CLASS ===== */

{
  const w=()=>document.body.classList.toggle('wait',scrollY<20);

  addEventListener('scroll',w,{passive:true});
  w();
}
