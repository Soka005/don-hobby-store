'use strict';
const form=document.querySelector('#loginForm');
if(DONAdmin.valid())location.replace('admin.html');
form.addEventListener('submit',e=>{e.preventDefault();try{if(DONAdmin.login(form.elements.username.value,form.elements.password.value)){location.replace('admin.html');return;}document.querySelector('#loginError').textContent='Sai tài khoản hoặc mật khẩu.';}catch{document.querySelector('#loginError').textContent='Không thể tạo phiên đăng nhập. Hãy cho phép lưu trữ trình duyệt.';}});
document.querySelector('#showPassword').onchange=e=>form.elements.password.type=e.target.checked?'text':'password';
