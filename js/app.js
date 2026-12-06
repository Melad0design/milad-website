const $=s=>document.querySelector(s);
$('.menu').addEventListener('click',()=>{const open=$('nav').classList.toggle('open');$('.menu').setAttribute('aria-expanded',String(open));$('.menu').setAttribute('aria-label',open?'إغلاق القائمة':'فتح القائمة')});document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{$('nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false')}));
document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>{const p=projectData[Number(b.dataset.project)];$('#dialog-title').textContent=p.title;$('#dialog-description').textContent=p.description;$('#dialog-category').textContent=categoryLabels[p.category];const gallery=$('#dialog-gallery');gallery.replaceChildren();[p.images[Number(b.dataset.image)]].forEach((image,index)=>{const figure=document.createElement('figure');const img=document.createElement('img');img.src=image.src;img.alt=image.alt;img.width=image.width;img.height=image.height;img.loading=index===0?'eager':'lazy';const link=document.createElement('a');link.href=image.src;link.target='_blank';link.rel='noopener';link.textContent='فتح الصورة بالحجم الكامل';figure.append(img,link);gallery.append(figure)});$('#project-dialog').showModal();$('#project-dialog').scrollTop=0}));$('.dialog-close').addEventListener('click',()=>$('#project-dialog').close());$('#dialog-contact').addEventListener('click',()=>$('#project-dialog').close());$('#project-dialog').addEventListener('click',e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.currentTarget.close()}});
$('#contact-form').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);$('#request-text').value=`مرحبًا ميلاد،\nأرغب بالتواصل حول مشروع ${data.get('service')}.\n\nالاسم: ${data.get('name')}\nالجهة: ${data.get('company')||'غير محدد'}\nالبريد: ${data.get('email')}\n\n${data.get('message')}`;$('#request-result').hidden=false;const mailto='mailto:melad.design92@gmail.com?subject='+encodeURIComponent('طلب مشروع — '+data.get('service'))+'&body='+encodeURIComponent($('#request-text').value); window.location.href=mailto;$('#form-status').textContent='طلبك جاهز في تطبيق البريد. أرسله من هناك، أو انسخ النص وأرسله إلى melad.design92@gmail.com.'});$('#copy-request').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#request-text').value);$('#form-status').textContent='تم نسخ الطلب. لم يُرسل بعد.'}catch{$('#request-text').select();$('#form-status').textContent='يمكنك نسخ النص المحدد يدويًا.'}});$('#year').textContent=new Date().getFullYear();
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), {threshold: .06});
  document.querySelectorAll('.section-heading,.category-heading,.category-grid .project,.about>div,.service-grid article,.contact-copy').forEach(el => {
    if (el.classList.contains('project')) {
      const index = Array.from(el.parentElement.children).indexOf(el);
      el.style.setProperty('--reveal-delay', `${(index % 5) * 65}ms`);
    }
    el.classList.add('reveal-ready');
    observer.observe(el);
  });
}
