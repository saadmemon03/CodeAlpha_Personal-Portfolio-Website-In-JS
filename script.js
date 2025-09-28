let menuBtn = document.querySelector(".menuBtn")
let menuItems = document.querySelector("ul")
let dark = document.querySelector("#dark")
let body = document.body
let socialIcons = document.querySelector(".socialIcon")
let aboutSection = document.querySelector(".aboutContent");


menuBtn.addEventListener("click",()=>{
    menuItems.classList.toggle("show")
})

dark.addEventListener("click",()=>{
body.classList.toggle("dark")
socialIcons.classList.toggle("sb")
})




window.addEventListener("scroll", () => {
  const sectionPos = aboutSection.getBoundingClientRect().top;
  const screenPos = window.innerHeight / 1.2; 

  if(sectionPos < screenPos){
    aboutSection.classList.add("show");
  }
});
