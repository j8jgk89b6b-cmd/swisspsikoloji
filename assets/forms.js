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

 // Native POST is intentional: FormSubmit's AJAX request previously failed in Safari.
 // Show immediate progress feedback, but only the server redirect confirms acceptance.
 let submitting=false;
 const status=document.getElementById('formStatus');
 const button=form.querySelector('button[type="submit"]');
 const originalButtonText=button?button.innerHTML:null;
 let slowTimer=null;
 form.addEventListener('submit',function(){
  if(submitting)return;
  submitting=true;
  if(status){
   status.textContent='Randevu talebiniz iletiliyor. Lütfen bu sayfayı kapatmayın.';
   status.setAttribute('aria-live','assertive');
  }
  if(button){
   button.disabled=true;
   button.setAttribute('aria-busy','true');
   button.textContent='Gönderiliyor…';
  }
  slowTimer=window.setTimeout(function(){
   if(status){
    status.textContent='Gönderim beklenenden uzun sürüyor. Lütfen beklemeye devam edin. Talebinizin alındığı, Swiss Psikoloji teşekkür sayfasına yönlendirildiğinizde teyit edilir.';
   }
  },12000);
 });
 window.addEventListener('pagehide',function(){
  if(slowTimer)window.clearTimeout(slowTimer);
 });
})();
