const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;
const totalSlides = images.length;

function updateSlider() {

    slides.style.transform =
        `translateX(-${currentSlide * 20}%)`;

    dots.forEach(dot => dot.classList.remove("active"));

    dots[currentSlide].classList.add("active");

}
setInterval(() => {

    currentSlide++;

    if(currentSlide >= totalSlides){

        currentSlide = 0;

    }

    updateSlider();

},4000);

// Click Dots

dots.forEach((dot,index)=>{

    dot.addEventListener("click",()=>{

        currentSlide=index;

        updateSlider();

    });

});

const sections = document.querySelectorAll(".section");

function revealSections(){

    sections.forEach(section=>{

        const top = section.getBoundingClientRect().top;

        if(top < window.innerHeight-120){

            section.classList.add("show");

        }

    });

}

window.addEventListener("scroll",revealSections);

revealSections();

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY>50){

        navbar.style.background="rgba(0,0,0,.92)";
        navbar.style.boxShadow="0 8px 25px rgba(0,0,0,.4)";

    }

    else{

        navbar.style.background="rgba(0,0,0,.65)";
        navbar.style.boxShadow="none";

    }

});

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

const cards=document.querySelectorAll(

".info-card,.family-card,.card,.contact-card"

);

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-10px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0px)";

    });

});

images.forEach(img=>{

    img.addEventListener("mouseenter",()=>{

        img.style.filter="brightness(1.08)";

    });

    img.addEventListener("mouseleave",()=>{

        img.style.filter="brightness(1)";

    });

});

window.addEventListener("load",()=>{

    document.body.style.opacity="1";

});


document.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowRight"){

        currentSlide++;

        if(currentSlide>=totalSlides){

            currentSlide=0;

        }

        updateSlider();

    }

    if(e.key==="ArrowLeft"){

        currentSlide--;

        if(currentSlide<0){

            currentSlide=totalSlides-1;

        }

        updateSlider();

    }

});


updateSlider();