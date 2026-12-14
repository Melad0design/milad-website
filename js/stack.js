(function(){
  var host=document.querySelector('#portfolio .wrap');
  var cards=Array.prototype.slice.call(document.querySelectorAll('.work-category'));
  if(!host||cards.length<2)return;
  var TOP=110,GAP=24;
  var wide=window.matchMedia('(min-width:901px)');
  var calm=window.matchMedia('(prefers-reduced-motion:reduce)');
  function on(){return wide.matches&&!calm.matches;}
  function place(){
    var o=on();host.classList.toggle('work-stack',o);
    cards.forEach(function(c){
      c.style.top=o?Math.min(TOP,innerHeight-c.offsetHeight-GAP)+'px':'';
      if(!o){c.style.transform='';c.style.removeProperty('--dim');}
    });
    tick();
  }
  var busy=false;
  function tick(){
    busy=false;if(!on())return;
    var cov=cards.map(function(){return 0;});
    for(var i=0;i<cards.length-1;i++){
      var t=cards[i+1].getBoundingClientRect().top;
      var c=Math.max(0,Math.min(1,(innerHeight-t)/(innerHeight*0.75)));
      for(var k=0;k<=i;k++)cov[k]+=c;
    }
    cards.forEach(function(el,i){
      var v=Math.min(cov[i],3);
      el.style.transform=v?'scale('+(1-0.022*v)+')':'';
      el.style.setProperty('--dim',(0.12*v).toFixed(3));
    });
  }
  function req(){if(!busy){busy=true;requestAnimationFrame(tick);}}
  addEventListener('scroll',req,{passive:true});
  addEventListener('resize',place);addEventListener('load',place);
  wide.addEventListener&&wide.addEventListener('change',place);
  calm.addEventListener&&calm.addEventListener('change',place);
  if(window.ResizeObserver){var ro=new ResizeObserver(place);cards.forEach(function(c){ro.observe(c)});}
  place();
})();
