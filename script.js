document.addEventListener('DOMContentLoaded',()=>{
  // Filter products by category on Gallery page.
  const filters=document.querySelectorAll('[data-filter]');
  const items=document.querySelectorAll('.product-item');
  filters.forEach(btn=>btn.addEventListener('click',()=>{
    filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');
    const selected=btn.dataset.filter;
    items.forEach(item=>item.classList.toggle('d-none',selected!=='all'&&item.dataset.category!==selected));
  }));
  // Demo contact form validation. Connect EmailJS/backend to receive submissions.
  const form=document.getElementById('contactForm');
  if(form)form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!form.checkValidity()){form.classList.add('was-validated');return;}
    document.getElementById('formMessage').textContent='Thank you! Your message has been validated. Connect an email service to receive it.';
    form.reset();form.classList.remove('was-validated');
  });
  document.querySelectorAll('.current-year').forEach(el=>el.textContent=new Date().getFullYear());
});
