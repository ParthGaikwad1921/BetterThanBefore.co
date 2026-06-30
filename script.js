const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
  multiplier: 1, // scroll speed control
  lerp: 0.08, // smoothness (lower = smoother but slower)
  smartphone: {
    smooth: true,
  },
  tablet: {
    smooth: true,
  },
});

// video animation

(function videoAnimation() {
  const videoCont = document.querySelector("#video-container");
  const videobtn = document.querySelector(".play");

  videoCont.addEventListener("mouseenter", () => {
    gsap.to(videobtn, {
      scale: 1,
      opacity: 1,
    });
  });

  videoCont.addEventListener("mouseleave", () => {
    gsap.to(videobtn, {
      scale: 0,
      opacity: 0,
    });
  });

  videoCont.addEventListener("mousemove", (dets) => {
    gsap.to(videobtn, {
      left: dets.x,
      top: dets.y + 31,
      duration: 0.3,
    });
  });
})();

// text animation

(function textAnimationPage1() {
  const page1h1 = document.querySelector(".page1h1");
  const span1 = document.querySelector(".span1");
  const span2 = document.querySelector(".span2");

  const t1 = gsap.timeline();

  t1.from(page1h1, {
    y: 100,
    opacity: 0,
    duration: 0.3,
  });

  t1.from(span1, {
    y: 50,
    opacity: 0,
    duration: 0.3,
  });

  t1.from(span2, {
    y: 50,
    opacity: 0,
    duration: 0.3,
  });

  t1.from("#video-container", {
    y: 50,
    opacity: 0,
    duration: 0.5,
  });
})();

// cursor animation

(function imageHoverAnimation() {
  const cursor = document.querySelector("#cursor");
  const page3 = document.querySelector("#page3");

  page3.addEventListener("mouseenter", () => {
    gsap.to(cursor, {
      scale: 3,
    });
  });

  page3.addEventListener("mousemove", (dets) => {
    gsap.to(cursor, {
      x: dets.x,
      y: dets.y,
      backgroundColor: "white",
    });
  });

  page3.addEventListener("mouseleave", () => {
    gsap.to(cursor, {
      scale: 0,
    });
  });
})();

// support animation

(function supportusAnimation() {
  const h3 = document.querySelector("h3");

  h3.addEventListener("mouseenter", () => {
    gsap.to(h3, {
      borderBottomColor: "black",
      duration: 0.5,
    });
  });

  h3.addEventListener("mouseleave", () => {
    gsap.to(h3, {
      borderBottomColor: "transparent",
      duration: 0.5,
    });
  });
})();

// cards animation


(function imageHoverAniation(){
const columns = document.querySelectorAll(".columns");


columns.forEach((col)=>{


  
  col.addEventListener("click",()=>{

    col.classList.toggle("active");

  });


});


if(window.matchMedia("(hover:hover)").matches){


  columns.forEach((col)=>{


    col.addEventListener("mouseenter",()=>{

      gsap.to(col,{
        height:"140px",
        duration:0.5,
        ease:"power3.out"
      });


      gsap.to(col.querySelector("p"),{
        opacity:1,
        duration:0.3
      });


    });



    col.addEventListener("mouseleave",()=>{


      gsap.to(col,{
        height:"30px",
        duration:0.5,
        ease:"power3.in"
      });


      gsap.to(col.querySelector("p"),{
        opacity:0,
        duration:0.3
      });


    });



  });


}
})();
(function blackMenuAnimation(){
const menu = document.querySelector("#blackmenu");
const menuIcon = document.querySelector(".ri-menu-line");

let isopen = false;

menuIcon.addEventListener("click", () => {
  if (!isopen) {
    gsap.to(menu, {
       y:"0%",
      duration: 0.5,
    });
    menuIcon.classList.remove("ri-menu-line");
    menuIcon.classList.add("ri-close-line");
    gsap.to(".svgnav",{
        color:"white"
    })
    gsap.to(".part2nav", {
      backgroundColor: "black",
    });
    gsap.to(".part2nav i", {
      color: "white",
    });
    gsap.from(".blackMenu-part1 h4, .blackMenu-part1 a,.blackMenu-part2-subpart1 h4,.blackMenu-part2-subpart1 a,.blackMenu-part2-subpart2 h4,.blackMenu-part2-subpart2 a,.blackMenu-part3 h1",{
        y:"80%",
        opacity:0,
        duration:0.3,
        stagger:0.1
    })
    gsap.to("#nav",{
        backgroundColor:"black",
    })

    isopen = true;
  } else {
    gsap.to(menu, {
      y:"-100%",
      duration: 0.5,
    });
    menuIcon.classList.remove("ri-close-line");
    menuIcon.classList.add("ri-menu-line");
    gsap.to(".svgnav",{
        color:"black"
    })
    gsap.to(".part2nav", {
      backgroundColor: "",
    });
    gsap.to(".part2nav i", {
      color: "black",
    });
    isopen = false;
    gsap.from(".blackMenu-part1 h4, .blackMenu-part1 a,.blackMenu-part2-subpart1 h4,.blackMenu-part2-subpart1 a,.blackMenu-part2-subpart2 h4,.blackMenu-part2-subpart2 a,.blackMenu-part3 h1",{
        y:"-100%",
        opacity:1,
        duration:0.1,

    })
    gsap.to("#nav",{
        backgroundColor:"",
    })
  }
})
})();
