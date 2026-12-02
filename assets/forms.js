/* Native website forms: standard POST into a hidden response iframe.
   Never declare success based on a request starting or an iframe load. */
document.querySelectorAll('.website-form').forEach(form=>{
 const button=form.querySelector('.website-submit'),message=form.querySelector('.website-form-status');
 const wrapper=form.closest('.form-entry');
 const configured=wrapper.dataset.formState==='configured';
 if(!configured)return;
 if(!window.crypto||typeof crypto.randomUUID!=='function'){message.textContent='Online submission is unavailable in this browser. Please email the foundation.';return;}
 const request=form.elements.request_id,origin=form.elements.reply_origin;
 let pending=false,timer=null;
 function status(text,error=false){message.textContent=text;message.dataset.state=error?'error':'info';}
 function stop(){clearTimeout(timer);pending=false;button.disabled=false;form.removeAttribute('aria-busy');}
 button.disabled=false;
 form.addEventListener('submit',event=>{
   if(!configured||pending){event.preventDefault();return;}
   if(form.querySelector('.website-days')&&!form.querySelector('[name="days"]:checked')){
     event.preventDefault();status('Please select at least one available day.',true);form.querySelector('[name="days"]').focus();return;
   }
   if(!request.value)request.value=crypto.randomUUID();
   origin.value=location.origin;
   pending=true;button.disabled=true;form.setAttribute('aria-busy','true');
   status('Sending your details…');
   timer=setTimeout(()=>{stop();status('We could not confirm receipt. Please retry with the same details, or email the foundation. Your entries have been kept.',true);},30000);
 });
 window.addEventListener('message',event=>{
   if(!pending||!request.value||!event.data||event.data.type!=='pratibha-form-result'||event.data.requestId!==request.value)return;
   if(event.origin!=='https://script.google.com'&&event.origin!=='https://script.googleusercontent.com'&&!/^https:\/\/[a-z0-9-]+-script\.googleusercontent\.com$/.test(event.origin))return;
   const result=event.data.status;stop();
   if(result==='accepted'){
     form.reset();request.value='';status('Thank you! Your details have been received by Pratibha Foundation.');
   }else if(result==='invalid'){
     request.value='';status('Please check your entries and try again.',true);
   }else if(result==='busy'||result==='unavailable'){
     status('Online submissions are temporarily unavailable. Please retry or contact the foundation by email.',true);
   }else status('Receipt could not be confirmed. Please retry with the same details.',true);
 });
});
