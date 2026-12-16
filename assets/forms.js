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

  if(status){
   status.textContent='Gönderim başlatıldı. Talebiniz e-posta adresimize iletiliyor…';
   status.setAttribute('aria-live','polite');
  }
  if(button){
   button.disabled=true;
   button.setAttribute('aria-busy','true');
   button.textContent='Gönderiliyor…';
  }

  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),20000);
  try{
   const endpoint='https://formsubmit.co/ajax/ihorasan@swisspsikoloji.com';
   const response=await fetch(endpoint,{
    method:'POST',
    body:new FormData(form),
    headers:{'Accept':'application/json'},
    signal:controller.signal
   });
   let result;
   try{result=await response.json();}
   catch(parseError){throw new Error('E-posta hizmetinden geçerli bir yanıt alınamadı.');}

   // FormSubmit may return success as the string "true"/"false".
   const accepted=String(result.success).toLowerCase()==='true';
   if(!response.ok||!accepted){
    throw new Error(result.message||'FormSubmit talebi kabul etmedi.');
   }

   if(status)status.textContent='Talebiniz gönderildi. En kısa sürede sizinle iletişime geçeceğiz. Bu mesaj randevunun kesinleştiği anlamına gelmez.';
   if(button){
    button.textContent='Talebiniz Gönderildi ✓';
    button.removeAttribute('aria-busy');
   }
   form.reset();
  }catch(error){
   const timedOut=error&&error.name==='AbortError';
   if(status)status.textContent=timedOut
    ?'E-posta hizmetinden 20 saniye içinde yanıt alınamadı. Talebinizin ulaştığı doğrulanamadı. Lütfen tekrar göndermeden önce WhatsApp üzerinden bize ulaşın.'
    :'Gönderim başarısız: '+(error&&error.message?error.message:'Bağlantı hatası')+' Lütfen tekrar deneyin veya WhatsApp üzerinden bize ulaşın.';
   submitting=false;
   if(button){
    button.disabled=false;
    button.removeAttribute('aria-busy');
    button.innerHTML=originalButtonText;
   }
  }finally{
   clearTimeout(timeout);
  }
 });
})();