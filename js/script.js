// toogele-js
const closebtn =document.querySelector(".close-btn");
const navcollapes = document.querySelector(".navbar-collapse");

closebtn.addEventListener("click", ()=>{
    if(close == true){
        close=false;
        navcollapes.style.right = "-5%";
        closebtn.classList.add("open");
    }else{
        close = true;
        navcollapes.style.right = "-100%";
        closebtn.classList.remove("open");
    }
});

// swiper-js
const swiper = new Swiper('.swiper', {
  //   direction: "vertical",
  loop: true,
  pagination: {
    el: ".swiper-pagination",
  },
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
     pauseOnMouseEnter: true,
  },
   speed: 800,
});

// aos-js

AOS.init({
  duration: 1000,
  once: true,
  easing: "ease-in-out",
});