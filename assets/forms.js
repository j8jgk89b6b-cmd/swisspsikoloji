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
 // Form gönderimini tarayıcının standart POST mekanizmasına bırak.
 // Safari fetch/CORS hatası önlenir; FormSubmit _next ile teşekkür sayfasına yönlendirir.
})();
