const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));

const filters=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('.project-card')];
filters.forEach(button=>button.addEventListener('click',()=>{
  filters.forEach(item=>item.classList.remove('active'));
  button.classList.add('active');
  const selected=button.dataset.filter;
  cards.forEach(card=>card.classList.toggle('hidden',selected!=='todos'&&card.dataset.category!==selected));
}));

const gallery={
  'Design de mobiliário':[
    ['assets/image-4-3.png','Estudo de mobiliário — composição principal'],
    ['assets/image-4-4.png','Variações de forma e cor'],
    ['assets/image-4-5.png','Vista vertical do produto'],
    ['assets/image-4-6.png','Detalhe do mobiliário']
  ],
  'Design de produto / Modelagem 3D':[
    ['assets/image-5-1.png','Embalagem — vista superior'],
    ['assets/image-5-2.png','Estudo de volume'],
    ['assets/image-5-3.png','Aplicação gráfica'],
    ['assets/image-5-8.png','Detalhe construtivo'],
    ['assets/image-6-1.png','Variação de cor'],
    ['assets/image-6-7.png','Detalhe da estrutura']
  ],
  'Design de embalagem':[
    ['assets/image-7-1.png','Identidade visual — Chá de Camomila'],
    ['assets/image-7-3.png','Embalagem em perspectiva'],
    ['assets/image-7-4.png','Vista posterior'],
    ['assets/image-7-5.png','Apresentação da embalagem']
  ],
  'Diagramação':[
    ['assets/image-9-1.png','Projeto editorial'],
    ['assets/image-9-2.png','Diagramação e infográfico'],
    ['assets/image-9-3.png','Apresentação digital']
  ]
};
const lightbox=document.querySelector('.lightbox');
const lightImg=lightbox.querySelector('img');
const caption=lightbox.querySelector('.lightbox-caption');
const counter=lightbox.querySelector('.lightbox-counter');
let activeGallery=[],activeIndex=0;
function renderGallery(){
  const item=activeGallery[activeIndex];
  lightImg.src=item[0];lightImg.alt=item[1];
  caption.querySelector('span').textContent=document.querySelector('.project-image[data-title="'+lightbox.dataset.title+'"]')?.dataset.title||lightbox.dataset.title;
  caption.querySelector('p').textContent=item[1];
  counter.textContent=String(activeIndex+1).padStart(2,'0')+' / '+String(activeGallery.length).padStart(2,'0');
}
function closeGallery(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.querySelectorAll('.project-image').forEach(button=>button.addEventListener('click',()=>{
  const title=button.dataset.title;activeGallery=gallery[title]||[[button.querySelector('img').src,button.querySelector('img').alt]];
  activeIndex=0;lightbox.dataset.title=title;renderGallery();lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}));
lightbox.querySelector('.lightbox-close').addEventListener('click',closeGallery);
lightbox.querySelector('.lightbox-prev').addEventListener('click',()=>{activeIndex=(activeIndex-1+activeGallery.length)%activeGallery.length;renderGallery();});
lightbox.querySelector('.lightbox-next').addEventListener('click',()=>{activeIndex=(activeIndex+1)%activeGallery.length;renderGallery();});
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeGallery();});
document.addEventListener('keydown',e=>{
  if(!lightbox.classList.contains('open'))return;
  if(e.key==='Escape')closeGallery();
  if(e.key==='ArrowLeft')lightbox.querySelector('.lightbox-prev').click();
  if(e.key==='ArrowRight')lightbox.querySelector('.lightbox-next').click();
});

const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}
}),{threshold:.12});
document.querySelectorAll('.section,.project-card,.skill').forEach(el=>{el.classList.add('reveal');revealObserver.observe(el);});


// Preferências: tema, cor de destaque e idioma.
const themeToggle=document.querySelector('#themeToggle');
themeToggle?.addEventListener('click',()=>{
  document.body.classList.toggle('dark-mode');
  themeToggle.textContent=document.body.classList.contains('dark-mode')?'☀':'◐';
});
const accents=['#e45c32','#7357a6','#247b78','#b58a32'];let accentIndex=0;
document.querySelector('#accentToggle')?.addEventListener('click',()=>{
  accentIndex=(accentIndex+1)%accents.length;
  document.documentElement.style.setProperty('--accent',accents[accentIndex]);
});
const translations={
  en:{navAbout:'About',navSkills:'Skills',navProjects:'Projects',navPortfolio:'Figma portfolio ↗',navContact:'Contact',
  heroEyebrow:'PORTFOLIO • DESIGN',heroTitle:'Ideas that<br>take <em>shape.</em>',heroDescription:'Kelly Choque — Design student focused on Product Design. I explore the relationship between objects, people and spaces.',viewProjects:'View projects',knowWork:'Discover my work',aboutTitle:'Hello! My name is Kelly, I am a Design student focused on <em>Product Design</em>.',
  skillsTitle:'Tools to<br><em>bring ideas to life.</em>',skillsText:'Resources that are part of my creative and development process.',projectsTitle:'A little of<br><em>what I do.</em>',projectsText:'Academic projects and experiments in different areas of Design.',contactTitle:'Let’s create<br>something <em>together.</em>',contactText:'Get in touch to exchange ideas, discuss projects or opportunities.',contactEyebrow:'LET’S TALK?'}
};
let currentLanguage='pt';
const originalTexts={};
document.querySelector('#languageToggle')?.addEventListener('click',()=>{
  currentLanguage=currentLanguage==='pt'?'en':'pt';
  const en=currentLanguage==='en';
  document.querySelector('#languageToggle').textContent=en?'PT':'EN';
  const set=(selector,value)=>{const el=document.querySelector(selector);if(el)el.innerHTML=value;};
  if(en){
    Object.entries(translations.en).forEach(([key,value])=>{const el=document.querySelector(`[data-i18n="${key}"]`);if(el)originalTexts[key]=el.innerHTML; if(el)el.innerHTML=value;});
    set('.eyebrow','<span class="eyebrow-line"></span> PORTFOLIO • DESIGN');
    set('.hero h1','Ideas that<br>take <em>shape.</em>');set('.hero-description',translations.en.heroDescription);
    set('.hero-actions .button','View projects <span>↘</span>');set('.hero-actions .text-link','Discover my work <span>↓</span>');
    set('.about-lead',translations.en.aboutTitle);set('.section-heading h2',translations.en.skillsTitle);set('.section-heading>p',translations.en.skillsText);
    set('.projects-heading h2',translations.en.projectsTitle);set('.projects-heading>p',translations.en.projectsText);
    set('.contact h2',translations.en.contactTitle);set('.contact-intro',translations.en.contactText);
  }else{
    location.reload();
  }
});
