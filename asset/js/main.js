var header=document.querySelector(".header");
window.onscroll=function(e){
    console.log("h");
}


const scrollBtn = document.querySelector('.scroll-top');

// إظهار الزر عند التمرير أكثر من 300px
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollBtn.style.display = 'block';
  } else {
    scrollBtn.style.display = 'none';
  }
});

// عند الضغط على الزر، اعادة التمرير للأعلى
scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.addEventListener("scroll", () => {
  const nav = document.getElementById("mainNav");
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

  const  custommodal= ()=>{
  const myModal =document.querySelector(".my-modal");
  const images = Array.from(document.querySelectorAll(".product-img"));
  const closeBtn = document.querySelector(".close-btn");
  const leftBtn = document.querySelector(".left-btn");
  const rightBtn = document.querySelector(".right-btn");
  const modalImg =document.querySelector(".modal-img");
  let currentIndex =0;
  let modalFlag=false;


   const hideModal=()=>{
    myModal.classList.add('d-none');
    modalFlag=false;
   }
   const showModal =()=>{
    myModal.classList.remove('d-none');
    modalFlag=true;
   }

   images.forEach((img)=>{
   img.addEventListener("click",(e)=>{
    currentIndex=images.indexOf(e.target);
    showModal();
    modalImg.setAttribute("src",e.target.getAttribute("src"));
   })
   })
  
  const nextImage=()=>{
    currentIndex++;
    if(currentIndex >= images.length){
      currentIndex=0;
    }
    modalImg.setAttribute("src",images[currentIndex].getAttribute("src"));
  }
  const prevImg=()=>{
    currentIndex--;
    if(currentIndex<0){
      currentIndex=images.length -1;
    }
     modalImg.setAttribute("src",images[currentIndex].getAttribute("src"));
  }
  
  closeBtn.addEventListener("click",hideModal);
  rightBtn.addEventListener("click",nextImage);
  leftBtn.addEventListener("click",prevImg);

  document.addEventListener("keydown",({code})=>{
  if(code =='ArrowRight'){
  nextImage();
  }
  else if(code == 'ArrowLeft'){
  prevImg();
  }
  else if(code == 'Escape'){
  hideModal();
  }
  })

  document.addEventListener("click",function(e){
    if(modalFlag && e.target.classList.contains('my-modal')){
    hideModal();
    }
  })
}


  
  // Scroll Navbar & Scroll-top Button
const scrollBtn = document.querySelector('.scroll-top');
const nav = document.getElementById("mainNav");

window.addEventListener('scroll', () => {
  // Navbar background
  if (window.scrollY > 50) nav.classList.add("scrolled");
  else nav.classList.remove("scrolled");

  // Scroll-top button
  if (window.scrollY > 300) scrollBtn.style.display = 'block';
  else scrollBtn.style.display = 'none';
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Modal
const customModal = () => {
  const myModal = document.querySelector(".my-modal");
  const overlay = document.getElementById("overlay");
  const images = Array.from(document.querySelectorAll(".product-img"));
  const closeBtn = document.querySelector(".close-btn");
  const leftBtn = document.querySelector(".left-btn");
  const rightBtn = document.querySelector(".right-btn");
  const modalImg = document.querySelector(".modal-img");
  let currentIndex = 0;
  let modalFlag = false;

  const showModal = () => {
    myModal.classList.add('active');
    overlay.classList.add('active');
    modalFlag = true;
  };

  const hideModal = () => {
    myModal.classList.remove('active');
    overlay.classList.remove('active');
    modalFlag = false;
  };

  images.forEach(img => {
    img.addEventListener("click", (e) => {
      currentIndex = images.indexOf(e.target);
      showModal();
      modalImg.setAttribute("src", e.target.getAttribute("src"));
    });
  });

  const nextImage = () => {
    currentIndex = (currentIndex + 1) % images.length;
    modalImg.setAttribute("src", images[currentIndex].getAttribute("src"));
  };

  const prevImage = () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    modalImg.setAttribute("src", images[currentIndex].getAttribute("src"));
  };

  closeBtn.addEventListener("click", hideModal);
  rightBtn.addEventListener("click", nextImage);
  leftBtn.addEventListener("click", prevImage);

  document.addEventListener("keydown", ({ code }) => {
    if (code === 'ArrowRight') nextImage();
    else if (code === 'ArrowLeft') prevImage();
    else if (code === 'Escape') hideModal();
  });

  overlay.addEventListener("click", hideModal);
};

customModal();
