var year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
(function(){
 const dateField=document.getElementById('preferredDate');
 if(dateField){
  const now=new Date();
  dateField.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
 }

 const form=document.getElementById('contactForm');
 if(!form)return;

 // İlgili hizmet sayfasından gelen ziyaretçilerin formda doğru alanı görmesini sağlar.
 const requested=new URLSearchParams(window.location.search).get('alan');
 const area={spor:'Spor Psikolojisi',kurumsal:'Kurumsal eğitim / danışmanlık',bireysel:'Bireysel Danışmanlık'}[requested];
 const topic=document.getElementById('topic');
 if(area&&topic&&Array.from(topic.options).some(option=>option.value===area))topic.value=area;

 // FormSubmit AJAX yanıtını kontrol ederek gerçek gönderim sonucunu kullanıcıya göster.
 form.addEventListener('submit',async function(event){
  event.preventDefault();
  if(!form.reportValidity())return;

  const status=form.querySelector('#formStatus');
  const submitButton=form.querySelector('button[type="submit"]');
  const originalButtonText=submitButton?submitButton.textContent:'';
  if(status)status.textContent='Talebiniz gönderiliyor…';
  if(submitButton){submitButton.disabled=true;submitButton.textContent='Gönderiliyor…';}

  try{
   const endpoint=form.action.replace('https://formsubmit.co/','https://formsubmit.co/ajax/');
   const response=await fetch(endpoint,{
    method:'POST',
    body:new FormData(form),
    headers:{Accept:'application/json'}
   });
   const result=await response.json();

   // FormSubmit bazı hataları HTTP 200 ile döndürür; success değerini açıkça kontrol et.
   if(String(result.success)!=='true'){
    throw new Error(result.message||'Form gönderilemedi. Lütfen tekrar deneyin veya WhatsApp üzerinden ulaşın.');
   }

   if(status)status.textContent='Başvurunuz başarıyla gönderildi. En kısa sürede sizinle iletişime geçeceğiz.';
   form.reset();
   if(dateField){
    const now=new Date();
    dateField.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
   }
  }catch(error){
   if(status)status.textContent=error.name==='AbortError'
    ?'Gönderim zaman aşımına uğradı. Lütfen tekrar deneyin veya WhatsApp üzerinden ulaşın.'
    :'Gönderim tamamlanamadı: '+(error.message||'Bağlantınızı kontrol edip tekrar deneyin.');
  }finally{
   if(submitButton){submitButton.disabled=false;submitButton.textContent=originalButtonText;}
  }
 });
})();
