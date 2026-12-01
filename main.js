// CDVSI — mobile menu and footer year
(function(){
  // Clear display preferences saved by the previous version of the site
  try{localStorage.removeItem('cdvsi-size');localStorage.removeItem('cdvsi-contrast')}catch(e){}
  document.addEventListener('DOMContentLoaded',function(){
    var btn=document.querySelector('.menu-btn'), nav=document.getElementById('site-nav');
    if(btn&&nav){
      btn.addEventListener('click',function(){
        var open=nav.classList.toggle('open');
        btn.setAttribute('aria-expanded',open);
        btn.textContent=open?'Close':'Menu';
      });
    }
    var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
  });
})();
