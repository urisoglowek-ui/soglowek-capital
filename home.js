(function(){
  var T={
    he:{
      skip:'דלגו לתוכן',
      langGroup:'שפה',
      title:'Soglowek Capital משקיעה בנדל״ן',
      description:'Soglowek Capital משקיעה בנדל״ן. אנחנו עושים עסקאות עם הכסף שלנו. אנחנו בונים תיק של 500 מיליון דולר. אנחנו לא חברת השקעות. לפעמים אנחנו עובדים עם משקיעים שאנחנו בוחרים: אנשים מעולים שמבינים את הערך שאנחנו מביאים. המטרה שלנו היא לעזור לכמה שיותר אנשים להתחיל את הרפתקאות הנדל״ן שלהם.',
      s1:'Soglowek Capital משקיעה בנדל״ן.',
      s2:'אנחנו עושים עסקאות עם הכסף שלנו.',
      s3:'אנחנו בונים תיק של <span class="num">500</span> מיליון דולר.',
      s4:'אנחנו לא חברת השקעות. לפעמים אנחנו עובדים עם משקיעים שאנחנו בוחרים: אנשים מעולים שמבינים את הערך שאנחנו מביאים.',
      s5:'המטרה שלנו היא לעזור לכמה שיותר אנשים להתחיל את הרפתקאות הנדל״ן שלהם.',
      missingTitle:'הדף לא נמצא — Soglowek Capital',
      missing:'הדף לא נמצא.',
      back:'חזרה לדף הבית'
    },
    en:{
      skip:'Skip to content',
      langGroup:'Language',
      title:'Soglowek Capital invests in real estate',
      description:'Soglowek Capital invests in real estate. We do deals with our own money. We are building a $500 million portfolio. We are not an investment company. We sometimes work with investors we choose: excellent people who understand the value we bring. Our purpose is to help as many people as possible start their real estate adventures.',
      s1:'Soglowek Capital invests in real estate.',
      s2:'We do deals with our own money.',
      s3:'We are building a <span class="num">$500 million</span> portfolio.',
      s4:'We are not an investment company. We sometimes work with investors we choose: excellent people who understand the value we bring.',
      s5:'Our purpose is to help as many people as possible start their real estate adventures.',
      missingTitle:'Page not found — Soglowek Capital',
      missing:'This page was not found.',
      back:'Back to the home page'
    },
    es:{
      skip:'Saltar al contenido',
      langGroup:'Idioma',
      title:'Soglowek Capital invierte en bienes raíces',
      description:'Soglowek Capital invierte en bienes raíces. Hacemos operaciones con nuestro propio dinero. Estamos construyendo un portafolio de 500 millones de dólares. No somos una empresa de inversión. A veces trabajamos con inversores que nosotros elegimos: personas excelentes que entienden el valor que aportamos. Nuestro propósito es ayudar a tantas personas como sea posible a comenzar sus aventuras inmobiliarias.',
      s1:'Soglowek Capital invierte en bienes raíces.',
      s2:'Hacemos operaciones con nuestro propio dinero.',
      s3:'Estamos construyendo un portafolio de <span class="num">500 millones</span> de dólares.',
      s4:'No somos una empresa de inversión. A veces trabajamos con inversores que nosotros elegimos: personas excelentes que entienden el valor que aportamos.',
      s5:'Nuestro propósito es ayudar a tantas personas como sea posible a comenzar sus aventuras inmobiliarias.',
      missingTitle:'Página no encontrada — Soglowek Capital',
      missing:'Esta página no se encontró.',
      back:'Volver al inicio'
    }
  };

  function setMeta(selector, value){
    var el=document.querySelector(selector);
    if(el) el.setAttribute('content', value);
  }

  function apply(lang){
    if(!T[lang]) lang='he';
    var t=T[lang];
    var is404=document.body.classList.contains('page-404');
    document.documentElement.lang=lang;
    document.documentElement.dir=lang==='he'?'rtl':'ltr';
    document.title=is404?t.missingTitle:t.title;
    if(!is404){
      setMeta('meta[name="description"]', t.description);
      setMeta('meta[property="og:title"]', t.title);
      setMeta('meta[property="og:description"]', t.description);
      setMeta('meta[name="twitter:title"]', t.title);
      setMeta('meta[name="twitter:description"]', t.description);
      var org=document.getElementById('org-data');
      if(org){
        org.textContent=JSON.stringify({
          '@context':'https://schema.org',
          '@type':'Organization',
          name:'Soglowek Capital',
          url:'https://soglowekcapital.com/',
          logo:'https://soglowekcapital.com/logo.png',
          description:t.description
        });
      }
    }
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var key=el.getAttribute('data-i18n');
      if(t[key]!==undefined) el.innerHTML=t[key];
    });
    var group=document.querySelector('.langs');
    if(group) group.setAttribute('aria-label', t.langGroup);
    document.querySelectorAll('.lang').forEach(function(b){
      var on=b.dataset.lang===lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on?'true':'false');
    });
    try{localStorage.setItem('lang', lang)}catch(e){}
    window.__lang=lang;
  }

  document.querySelectorAll('.lang').forEach(function(b){
    b.addEventListener('click', function(){ apply(b.dataset.lang); });
  });

  var saved=null;
  try{saved=localStorage.getItem('lang')}catch(e){}
  apply(saved && T[saved] ? saved : 'he');

  var yr=document.getElementById('yr');
  if(yr) yr.textContent=new Date().getFullYear();
})();
