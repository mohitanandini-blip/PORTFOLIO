alert("JS connected");
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
menuIcon.onclick=() => {
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active')
}
let sections = document.querySelectorAll('section');
let navlinks=document.querySelectorAll('header nav a');
window.onscroll =() => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop-150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        if(top >= offset && top<offset+height){
            navlinks.forEach.apply(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });
    let header = document.querySelector('header');
    header.classList.toggle('sticky',window.scrollY>100);
    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};
ScrollReveal({ 
    reset: true,
    distance:'80px',
    duration:2000,
    delay:200, });
ScrollReveal().reveal('.home-content,.heading', { orgin: 'top' });
ScrollReveal().reveal('.home-img, .skills-container,.education-content,.contactme form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1',  { origin: 'left'});
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });
const typed = new Typed('.multiple-text',{
    strings:['Full stack web devlopment'],
typespeed:70,
backspeed:70,
backdelay:1000,
loop:true,
});
