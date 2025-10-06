
// Simple hero slider
const heroImgs = Array.from(document.querySelectorAll('.hero img'));
let idx = 0;
setInterval(()=>{
  heroImgs.forEach((im,i)=> im.style.opacity = i===idx ? .35 : 0);
  idx = (idx + 1) % heroImgs.length;
}, 4000);

// Smooth nav close on click (mobile friendly)
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    // If target exists, smooth scroll
    const id = a.getAttribute('href').slice(1);
    const node = document.getElementById(id);
    if(node){
      e.preventDefault();
      node.scrollIntoView({behavior:"smooth"});
    }
  })
});
