// @ts-nocheck
const header = document.querySelector("[data-header]");
const navToggler = document.querySelectorAll("[data-nav-toggler]");
const navbar = document.querySelector("[data-navbar]");
const overlay = document.querySelector(".overlay");

function NavToggle() {
  navToggler.forEach((elm) => {
    elm.classList.toggle("active");
  })
  navbar.classList.toggle("active");
}


const addEventOnElments = function (eventType, eventFunc, elements) {
  elements.forEach(element => {
    element.addEventListener(eventType, eventFunc)
  });
}

addEventOnElments("click", NavToggle, navToggler);

window.addEventListener("scroll", () => {
  if (window.scrollY > 5) {
    header.classList.add("active");
  } else {
    header.classList.remove("active");
  }
})


// droDown

const selection = document.querySelector('.selection');
const menu = document.querySelector('.selection-menu');
const menuItems = document.querySelectorAll(".menu-item");

selection.addEventListener("click", () => {
  selection.classList.toggle("active");
  menu.classList.toggle("active");
  selection.querySelector(".down-arrow").classList.toggle("active");
})

document.addEventListener("click", (e) => {
  if (!e.target.closest(".dropdown")) {
    selection.classList.remove("active");
    menu.classList.remove("active");
    selection.querySelector(".down-arrow").classList.remove("active");
  }
})

menuItems.forEach((item) => {
  item.addEventListener("click", () => {
    menuItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");
    selection.querySelector(".selected").innerText = item.innerText;
  })
})


// reveal

const reavelElments = document.querySelectorAll("[data-reveal]");

function scrollRevel() {
  reavelElments.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight / 1.05) {
      el.classList.add("revealed");
    } else {
      el.classList.remove("revealed")
    }
  })
}

window.addEventListener("scroll", scrollRevel);
scrollRevel();


const cursor = document.querySelector(".cursor");
const buttons = document.querySelectorAll("button");
const anchortags = document.querySelectorAll("a");

document.body.addEventListener("mousemove", (e) => {
  setTimeout(() => {
    cursor.style.top = `${e.clientY}px`;
    cursor.style.left = `${e.clientX}px`;
  }, 100);
})

    
   function hoverActive(){
    cursor.classList.add("hovered");
   }
   function hoverDisabled(){
    cursor.classList.remove("hovered");
   }

   function cursurDisabled(){
    cursor.classList.add("disabled")
   }

   
   addEventOnElments("mouseover",hoverActive,buttons);
   addEventOnElments("mouseout",hoverDisabled,buttons);
   addEventOnElments("mouseover",hoverActive,anchortags);
   addEventOnElments("mouseout",hoverDisabled,anchortags);


   document.body.addEventListener("mouseout",()=>{
    cursor.classList.add("disabled")
   })
   document.body.addEventListener("mouseover",()=>{
    cursor.classList.remove("disabled")
   })