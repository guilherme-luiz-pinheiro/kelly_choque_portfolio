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
  cards.forEach(card=>{const hide=selected!=='todos'&&card.dataset.category!==selected;card.classList.toggle('hidden',hide);if(!hide){card.classList.remove('pop');void card.offsetWidth;card.classList.add('pop');}});
}));

// Legendas: [imagem, pt, en]. Os títulos vêm das chaves title1..title4 do dicionário.
const gallery={
  mobiliario:{title:'title1',items:[
    ['assets/image-4-3.png','Estudo de mobiliário — composição principal','Furniture study — main composition'],
    ['assets/image-4-4.png','Variações de forma e cor','Shape and color variations'],
    ['assets/image-4-5.png','Vista vertical do produto','Vertical view of the product'],
    ['assets/image-4-6.png','Detalhe do mobiliário','Furniture detail']
  ]},
  modelagem:{title:'title2',items:[
    ['assets/image-5-1.png','Embalagem — vista superior','Packaging — top view'],
    ['assets/image-5-2.png','Estudo de volume','Volume study'],
    ['assets/image-5-3.png','Aplicação gráfica','Graphic application'],
    ['assets/image-5-8.png','Detalhe construtivo','Construction detail'],
    ['assets/image-6-1.png','Variação de cor','Color variation'],
    ['assets/image-6-7.png','Detalhe da estrutura','Structure detail']
  ]},
  embalagem:{title:'title3',items:[
    ['assets/image-7-1.png','Identidade visual — Chá de Camomila','Visual identity — Chamomile Tea'],
    ['assets/image-7-3.png','Embalagem em perspectiva','Packaging in perspective'],
    ['assets/image-7-4.png','Vista posterior','Back view'],
    ['assets/image-7-5.png','Apresentação da embalagem','Packaging presentation']
  ]},
  diagramacao:{title:'title4',items:[
    ['assets/image-9-1.png','Projeto editorial','Editorial project'],
    ['assets/image-9-2.png','Diagramação e infográfico','Layout and infographic'],
    ['assets/image-9-3.png','Apresentação digital','Digital presentation']
  ]}
};
let currentLanguage=localStorage.getItem('lang')==='en'?'en':'pt';
const lightbox=document.querySelector('.lightbox');
const lightImg=lightbox.querySelector('img');
const caption=lightbox.querySelector('.lightbox-caption');
const counter=lightbox.querySelector('.lightbox-counter');
let activeGallery=null,activeIndex=0,lastFocus=null;
function renderGallery(){
  if(!activeGallery)return;
  const item=activeGallery.items[activeIndex];
  const text=currentLanguage==='en'?item[2]:item[1];
  lightImg.src=item[0];lightImg.alt=text;
  caption.querySelector('span').textContent=translate(activeGallery.title);
  caption.querySelector('p').textContent=text;
  counter.textContent=String(activeIndex+1).padStart(2,'0')+' / '+String(activeGallery.items.length).padStart(2,'0');
}
function closeGallery(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';activeGallery=null;lastFocus?.focus();}
document.querySelectorAll('.project-image').forEach(button=>button.addEventListener('click',()=>{
  activeGallery=gallery[button.dataset.gallery];
  activeIndex=0;lastFocus=button;renderGallery();lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  lightbox.querySelector('.lightbox-close').focus();
}));
lightbox.querySelector('.lightbox-close').addEventListener('click',closeGallery);
lightbox.querySelector('.lightbox-prev').addEventListener('click',()=>{if(!activeGallery)return;activeIndex=(activeIndex-1+activeGallery.items.length)%activeGallery.items.length;renderGallery();});
lightbox.querySelector('.lightbox-next').addEventListener('click',()=>{if(!activeGallery)return;activeIndex=(activeIndex+1)%activeGallery.items.length;renderGallery();});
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
const accents=['#d6162b','#3d6bff','#e45c32','#18a999'];
let accentIndex=Math.max(0,accents.indexOf(localStorage.getItem('accent')));
function applyTheme(dark){
  document.body.classList.toggle('dark-mode',dark);
  themeToggle.textContent=dark?'☀':'◐';
  document.querySelector('meta[name="theme-color"]').content=dark?'#0a1033':'#f4f1eb';
}
function applyAccent(){document.documentElement.style.setProperty('--accent',accents[accentIndex]);}
applyTheme(localStorage.getItem('theme')!=='light');applyAccent();
themeToggle.addEventListener('click',()=>{const dark=!document.body.classList.contains('dark-mode');applyTheme(dark);localStorage.setItem('theme',dark?'dark':'light');});
document.querySelector('#accentToggle').addEventListener('click',()=>{
  accentIndex=(accentIndex+1)%accents.length;applyAccent();localStorage.setItem('accent',accents[accentIndex]);
});

const translations={
  pt:{brandLabel:'Kelly Choque, início',menuOpen:'Abrir menu',themeLabel:'Alternar tema claro/escuro',themeTitle:'Tema claro/escuro',accentLabel:'Alterar cor de destaque',accentTitle:'Alterar cor',langLabel:'Mudar idioma',
    heroAlt:'Kelly Choque sentada em um ambiente de trabalho',filtersLabel:'Filtrar projetos',
    zoom1:'Ampliar imagens do projeto Design de mobiliário',zoom2:'Ampliar imagens do projeto de modelagem 3D',zoom3:'Ampliar imagens do projeto de embalagem',zoom4:'Ampliar imagens do projeto de diagramação',
    alt1:'Estudo de mobiliário com formas circulares coloridas',alt2:'Renderização de embalagem de fruta em formato de maçã',alt3:'Embalagem de chá com identidade visual amarela e preta',alt4:'Projeto editorial diagramado com informações e elementos gráficos',
    lightboxLabel:'Galeria do projeto',close:'Fechar',prev:'Imagem anterior',next:'Próxima imagem',
    title1:'Design de mobiliário',title2:'Modelagem 3D',title3:'Design de embalagem',title4:'Diagramação'},
  en:{navAbout:'About',navSkills:'Skills',navProjects:'Projects',navPortfolio:'Figma portfolio ↗',navContact:'Contact',
    brandLabel:'Kelly Choque, home',menuOpen:'Open menu',themeLabel:'Toggle light/dark theme',themeTitle:'Light/dark theme',accentLabel:'Change accent color',accentTitle:'Change color',langLabel:'Change language',
    heroEyebrow:'PORTFOLIO • DESIGN',heroTitle:'Ideas that<br>take <em>shape.</em>',heroDescription:'Kelly Choque — Design student focused on Product Design. I explore the relationship between objects, people and spaces.',viewProjects:'View projects',knowWork:'Discover my work',
    heroAlt:'Kelly Choque sitting in a work environment',stampTop:'DESIGN',stampBottom:'PORTFOLIO 2026',heroB1:'PRODUCT DESIGN',heroB2:'CREATIVITY • PROCESS • PURPOSE',heroB3:'SCROLL TO EXPLORE ↓',
    aboutKicker:'ABOUT ME',aboutTitle:'Hello! My name is Kelly, I am a Design student focused on <em>Product Design</em>.',aboutNote:'Driven by curiosity to understand how objects relate to people and spaces.',
    foot1:'OBSERVE',foot2:'IMAGINE',foot3:'DEVELOP',foot4:'TRANSFORM',
    skillsTitle:'Tools to<br><em>bring ideas to life.</em>',skillsText:'Resources that are part of my creative and development process.',
    projKicker:'SELECTED PROJECTS',projectsTitle:'A little of<br><em>what I do.</em>',projectsText:'Academic projects and experiments in different areas of Design.',
    filtersLabel:'Filter projects',filterAll:'All',filterProduct:'Product',filterPackaging:'Packaging',filterGraphic:'Graphic design',
    zoom1:'Enlarge images of the Furniture design project',zoom2:'Enlarge images of the 3D modeling project',zoom3:'Enlarge images of the packaging project',zoom4:'Enlarge images of the layout project',
    alt1:'Furniture study with colorful circular shapes',alt2:'Render of fruit packaging shaped like an apple',alt3:'Tea packaging with yellow and black visual identity',alt4:'Editorial project laid out with information and graphic elements',
    catProduct:'PRODUCT DESIGN',catPackaging:'PACKAGING DESIGN',catGraphic:'GRAPHIC DESIGN',finalist:'FINALIST',
    title1:'Furniture design',title2:'3D modeling',title3:'Packaging design',title4:'Layout design',
    desc1:'Furniture study and exploration of shapes, colors and materials.',desc2:'Product development, volume and three-dimensional presentation.',desc3:'Visual identity and experience building through packaging.',desc4:'Editorial composition, visual hierarchy and information organization.',
    projectsNote:'Select an image to explore the visual details of each project.',
    contactKicker:'CONTACT',contactEyebrow:'LET’S TALK?',contactTitle:'Let’s create<br>something <em>together.</em>',contactText:'Get in touch to exchange ideas, discuss projects or opportunities.',labelEmail:'E-MAIL',footerTag:'DESIGN WITH INTENT.',
    lightboxLabel:'Project gallery',toolLink:'Search on Google',close:'Close',prev:'Previous image',next:'Next image'}
};
function translate(key){return translations[currentLanguage][key]??translations.pt[key]??key;}
// Guarda o texto original (PT) de cada elemento na primeira execução.
document.querySelectorAll('[data-i18n]').forEach(el=>{translations.pt[el.dataset.i18n]=el.innerHTML;});
document.querySelectorAll('[data-i18n-attr]').forEach(el=>el.dataset.i18nAttr.split(';').forEach(pair=>{
  const [attr,key]=pair.split(':');if(!(key in translations.pt))translations.pt[key]=el.getAttribute(attr);
}));
function applyLanguage(){
  const en=currentLanguage==='en';
  document.documentElement.lang=en?'en':'pt-BR';
  document.title=en?'Kelly Choque — Design Portfolio':'Kelly Choque — Portfólio de Design';
  document.querySelector('meta[name="description"]').content=en?'Portfolio of Kelly Choque — Design student focused on Product Design.':'Portfólio de Kelly Choque — estudante de Design com foco em Design de Produto.';
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.innerHTML=translate(el.dataset.i18n);});
  document.querySelectorAll('[data-i18n-attr]').forEach(el=>el.dataset.i18nAttr.split(';').forEach(pair=>{
    const [attr,key]=pair.split(':');el.setAttribute(attr,translate(key));
  }));
  document.querySelector('#languageToggle').textContent=en?'PT':'EN';
  renderGallery();refreshTool();
}
document.querySelector('#languageToggle').addEventListener('click',()=>{
  currentLanguage=currentLanguage==='pt'?'en':'pt';
  localStorage.setItem('lang',currentLanguage);
  applyLanguage();
});
if(currentLanguage==='en')applyLanguage();

// Ferramentas: modal com resumo e link de busca no Google.
const tools={
  illustrator:{name:'Adobe Illustrator',pt:'Software de ilustração vetorial usado para criar logotipos, ícones e ilustrações escaláveis sem perda de qualidade.',en:'Vector illustration software used to create logos, icons and scalable artwork without quality loss.'},
  indesign:{name:'Adobe InDesign',pt:'Ferramenta de diagramação para criar publicações editoriais como revistas, livros, portfólios e apresentações.',en:'Layout tool for editorial publications such as magazines, books, portfolios and presentations.'},
  photoshop:{name:'Adobe Photoshop',pt:'Editor de imagens para tratamento de fotos, composições visuais e preparação de mockups.',en:'Image editor for photo retouching, visual compositions and mockup preparation.'},
  autocad:{name:'AutoCAD',pt:'Software de desenho técnico 2D e 3D, usado para criar plantas, vistas e detalhamentos precisos de produtos e espaços.',en:'2D and 3D technical drawing software used for precise plans, views and detailing of products and spaces.'},
  solidworks:{name:'SolidWorks',pt:'Programa de modelagem 3D paramétrica para desenvolver produtos, montagens, simulações e desenhos técnicos.',en:'Parametric 3D modeling program to develop products, assemblies, simulations and technical drawings.'},
  canva:{name:'Canva',pt:'Plataforma online de design para criar rapidamente apresentações, peças gráficas e conteúdo para redes sociais.',en:'Online design platform to quickly create presentations, graphic pieces and social media content.'},
  coreldraw:{name:'CorelDRAW',pt:'Suíte de design gráfico vetorial para ilustração, identidade visual e layouts para impressão.',en:'Vector graphic design suite for illustration, visual identity and print layouts.'},
  sketchup:{name:'SketchUp',pt:'Software de modelagem 3D intuitivo, ideal para estudos de volume, mobiliário e ambientes.',en:'Intuitive 3D modeling software, ideal for volume studies, furniture and environments.'}
};
const toolBox=document.querySelector('.tool-lightbox');
let toolFocus=null;
function closeTool(){toolBox.classList.remove('open');toolBox.setAttribute('aria-hidden','true');document.body.style.overflow='';toolFocus?.focus();}
document.querySelectorAll('.skill[data-tool]').forEach(btn=>btn.addEventListener('click',()=>{
  const tool=tools[btn.dataset.tool];
  toolFocus=btn;
  toolBox.querySelector('img').src=btn.querySelector('img').src;
  toolBox.querySelector('#toolName').textContent=tool.name;
  toolBox.querySelector('.tool-summary').textContent=currentLanguage==='en'?tool.en:tool.pt;
  toolBox.querySelector('.tool-link').href='https://www.google.com/search?q='+encodeURIComponent(tool.name);
  btn.dataset.open='1';toolBox.dataset.tool=btn.dataset.tool;
  toolBox.classList.add('open');toolBox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  toolBox.querySelector('.lightbox-close').focus();
}));
toolBox.querySelector('.lightbox-close').addEventListener('click',closeTool);
toolBox.addEventListener('click',e=>{if(e.target===toolBox)closeTool();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toolBox.classList.contains('open'))closeTool();});
function refreshTool(){if(toolBox.classList.contains('open')){const t=tools[toolBox.dataset.tool];toolBox.querySelector('.tool-summary').textContent=currentLanguage==='en'?t.en:t.pt;}}

// Efeitos modernos
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const header=document.querySelector('.header');
const progress=document.querySelector('.scroll-progress');
function onScroll(){
  const max=document.documentElement.scrollHeight-innerHeight;
  progress.style.transform='scaleX('+(max>0?scrollY/max:0)+')';
  header.classList.toggle('scrolled',scrollY>40);
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

if(!reduceMotion&&matchMedia('(hover:hover)').matches){
  const glow=document.querySelector('.cursor-glow');
  addEventListener('pointermove',e=>{glow.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';glow.classList.add('on');},{passive:true});
  document.addEventListener('mouseleave',()=>glow.classList.remove('on'));
  // Inclinação 3D em cards e moldura do hero
  document.querySelectorAll('.project-image,.hero-frame').forEach(el=>{
    const strength=el.classList.contains('hero-frame')?10:6;
    el.addEventListener('pointermove',e=>{
      const r=el.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.setProperty('--rx',(-y*strength).toFixed(2)+'deg');el.style.setProperty('--ry',(x*strength).toFixed(2)+'deg');
    });
    el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg');});
  });
  // Botões magnéticos
  document.querySelectorAll('.button,.nav-contact').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.25)+'px)';});
    el.addEventListener('pointerleave',()=>{el.style.transform='';});
  });
  // Parallax suave no hero
  const heroVisual=document.querySelector('.hero-visual');
  addEventListener('scroll',()=>{if(scrollY<innerHeight)heroVisual.style.transform='translateY('+scrollY*.08+'px)';},{passive:true});
}
