var year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
(function(){
 const dateField=document.getElementById('preferredDate');
 if(dateField){
  const now=new Date();
  dateField.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
 }
 const form=document.getElementById('contactForm');
 if(!form)return;
 const requested=new URLSearchParams(window.location.search).get('alan');
 const area={spor:'Spor Psikolojisi',kurumsal:'Kurumsal eğitim / danışmanlık',bireysel:'Bireysel Danışmanlık'}[requested];
 const topic=document.getElementById('topic');
 if(area&&topic&&Array.from(topic.options).some(option=>option.value===area))topic.value=area;

 const status=document.getElementById('formStatus');
 const button=form.querySelector('button[type="submit"]');
 let submitting=false;

 form.addEventListener('submit',function(event){
  if(submitting){event.preventDefault();return;}
  if(!form.reportValidity()){event.preventDefault();return;}
  submitting=true;
  if(status){
   status.textContent='Talebiniz gönderildi. En kısa sürede sizinle iletişime geçeceğiz. Bu mesaj randevunun kesinleştiği anlamına gelmez.';
   status.setAttribute('aria-live','polite');
  }
  if(button){
   button.textContent='Talebiniz Gönderildi ✓';
   button.disabled=true;
  }
  // Let the browser perform a standard HTML POST to FormSubmit in the hidden iframe.
  // This avoids cross-origin fetch/CORS issues and keeps the visitor on the page.
 });
})();