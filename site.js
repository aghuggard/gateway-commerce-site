// Menu, old #hash redirects and contact-click tracking for every page.
(function(){
  var btn=document.getElementById('menuBtn'),nav=document.getElementById('siteNav');
  function set(open){nav.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);}
  if(btn&&nav){
    btn.addEventListener('click',function(){set(!nav.classList.contains('open'));});
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'&&nav.classList.contains('open')){set(false);btn.focus();}
    });
  }

  // Deep links from the old single-page site
  var old={'#about':'/about/','#services':'/services/','#case-studies':'/case-studies/','#endorsements':'/endorsements/','#blog':'/blog/','#ai':'/ai-assessment/','#contact':'/contact/'};
  if(location.pathname==='/'&&old[location.hash])location.replace(old[location.hash]);

  // One GA4 event per click. These are clicks, not leads. No names, emails or message text are sent.
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a||typeof window.gtag!=='function')return;
    var href=a.getAttribute('href'),name='';
    if(href.indexOf('mailto:')===0)name='email_click';
    else if(href.indexOf('tel:')===0)name='phone_click';
    else if(a.hasAttribute('data-booking'))name='booking_link_click';
    else if(a.hasAttribute('data-cta'))name='contact_cta_click';
    if(!name)return;
    var box=a.closest('[data-loc]');
    window.gtag('event',name,{page_path:location.pathname,cta_location:a.getAttribute('data-cta')||(box?box.getAttribute('data-loc'):'body')});
  });
})();
