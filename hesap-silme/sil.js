const form=document.querySelector('#erase'),btn=document.querySelector('#submit'),msg=document.querySelector('#result'),field=document.querySelector('#code');
form.addEventListener('submit',e=>e.preventDefault());
btn.onclick=async()=>{
 if(!form.reportValidity())return;
 const code=field.value.trim();
 if(!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(code)){msg.textContent='Kod biçimi geçersiz. Son aldığınız kodu kontrol edin.';return;}
 if(!confirm('NEXIVO test hesabı kalıcı olarak silinecek. Onaylıyor musunuz?'))return;
 btn.disabled=true;
 msg.textContent='İstek işleniyor…';
 try{
 const r=await fetch('https://peivnbvsalpaikudoqnu.supabase.co/rest/v1/rpc/delete_by_code',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json',apikey:'sb_publishable_IInB4Sir5obecMdOLV61VQ_Ir2stI-I'},body:JSON.stringify({code})});
 if(!r.ok){msg.textContent=r.status===400?'Kod geçersiz veya süresi dolmuş. Son aldığınız kodu kontrol edin.':'İşlem doğrulanamadı. Destekle iletişim kurun.';btn.disabled=false;return;}
 form.reset();msg.textContent='NEXIVO test hesabınız silindi.';
 }catch{msg.textContent='Bağlantı kesildi. Silme sonucu doğrulanamadı.';btn.disabled=false;}
};
