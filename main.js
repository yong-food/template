document.addEventListener('DOMContentLoaded', ()=>{
const welcomeMsg = document.querySelector('.welcome');
welcomeMsg.classList.add('show');
});
const btn = document.querySelector('.btn');
setInterval(()=>{
btn.classList.toggle('dim');
}, 1000);

