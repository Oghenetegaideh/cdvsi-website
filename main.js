// CDVSI — menu toggle and accessibility preferences
(function(){
  var root=document.documentElement;
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var size=get('cdvsi-size'), contrast=get('cdvsi-contrast');
  if(size==='large') root.setAttribute('data-size','large');
  if(contrast==='high') root.setAttribute('data-contrast','high');
  document.addEventListener('DOMContentLoaded',function(){
    var sBtn=document.getElementById('btn-size'), cBtn=document.getElementById('btn-contrast');
    if(sBtn){
      sBtn.setAttribute('aria-pressed',root.getAttribute('data-size')==='large');
      sBtn.addEventListener('click',function(){
        var on=root.getAttribute('data-size')!=='large';
        on?root.setAttribute('data-size','large'):root.removeAttribute('data-size');
        sBtn.setAttribute('aria-pressed',on); set('cdvsi-size',on?'large':'');
      });
    }
    if(cBtn){
      cBtn.setAttribute('aria-pressed',root.getAttribute('data-contrast')==='high');
      cBtn.addEventListener('click',function(){
        var on=root.getAttribute('data-contrast')!=='high';
        on?root.setAttribute('data-contrast','high'):root.removeAttribute('data-contrast');
        cBtn.setAttribute('aria-pressed',on); set('cdvsi-contrast',on?'high':'');
      });
    }
    var mBtn=document.querySelector('.menu-btn'), nav=document.getElementById('site-nav');
    if(mBtn&&nav){
      mBtn.addEventListener('click',function(){
        var open=nav.classList.toggle('open');
        mBtn.setAttribute('aria-expanded',open);
        mBtn.textContent=open?'Close':'Menu';
      });
    }
    var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
  });
})();
