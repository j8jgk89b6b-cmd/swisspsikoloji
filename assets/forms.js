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
 const originalButtonText=button?button.innerHTML:'Randevu Talebi Gönder';
 let submitting=false;

 form.addEventListener('submit',async function(event){
  event.preventDefault();
  if(submitting)return;
  if(!form.reportValidity())return;
  submitting=true;

  // Give immediate feedback while the email service processes the request.
  if(status){
   status.textContent='Talebiniz alındı. Gönderim işlemi arka planda devam ediyor; lütfen bekleyin.';
   status.setAttribute('aria-live','assertive');
  }
  if(button){
   button.disabled=true;
   button.setAttribute('aria-busy','true');
   button.textContent='Gönderim sürüyor…';
  }

  try{
   const endpoint=form.action.replace('https://formsubmit.co/','https://formsubmit.co/ajax/');
   const response=await fetch(endpoint,{
    method:'POST',
    body:new FormData(form),
    headers:{'Accept':'application/json'}
   });
   const result=await response.json();
   if(!response.ok||!result.success)throw new Error(result.message||'Gönderim doğrulanamadı.');

   if(status)status.textContent='Talebiniz başarıyla gönderildi. En kısa sürede sizinle iletişime geçeceğiz. Bu talep, randevunun kesinleştiği anlamına gelmez.';
   if(button){
    button.textContent='Talebiniz Gönderildi ✓';
    button.removeAttribute('aria-busy');
   }
   form.reset();
  }catch(error){
   submitting=false;
   if(status)status.textContent='Talebiniz şu anda gönderilemedi. Lütfen yeniden deneyin veya WhatsApp üzerinden bize ulaşın.';
   if(button){
    button.disabled=false;
    button.removeAttribute('aria-busy');
    button.innerHTML=originalButtonText;
   }
  }
 });
})();