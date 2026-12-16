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

 form.addEventListener('submit',function(event){
  event.preventDefault();
  if(submitting)return;
  if(!form.reportValidity())return;
  submitting=true;

  // Immediate, calm confirmation in the interface; delivery is still checked below.
  if(status){
   status.textContent='Talebiniz gönderildi. En kısa sürede sizinle iletişime geçeceğiz. Bu mesaj randevunun kesinleştiği anlamına gelmez.';
   status.setAttribute('aria-live','polite');
  }
  if(button){
   button.disabled=true;
   button.textContent='Talebiniz Gönderildi ✓';
   button.removeAttribute('aria-busy');
  }

  const payload=new FormData(form);
  fetch('https://formsubmit.co/ajax/ihorasan@swisspsikoloji.com',{
   method:'POST',
   body:payload,
   headers:{'Accept':'application/json'}
  }).then(async function(response){
   let result={};
   try{result=await response.json();}catch(e){}
   if(!response.ok||String(result.success).toLowerCase()!=='true'){
    throw new Error(result.message||'Gönderim hizmeti talebi onaylamadı.');
   }
   form.reset();
  }).catch(function(error){
   submitting=false;
   if(status)status.textContent='Gönderim tamamlanamadı. Lütfen yeniden deneyin veya WhatsApp üzerinden bize ulaşın.';
   if(button){
    button.disabled=false;
    button.innerHTML=originalButtonText;
   }
  });
 });
})();