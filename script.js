// menu
const menuItems = [
    {name:"LASAL CHEESE", price:"$18.00", img:"image/food1.png", desc:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio, adipisci!"},
    {name:"JUMPO CRAP SHRIMP", price:"$24.00", img:"image/food2.png", desc:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio, adipisci!"},
    {name:"KOKTAIL JUICE", price:"$12.00", img:"image/food3.png", desc:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio, adipisci!"},
    {name:"CAPO STEAK", price:"$60.00", img:"image/food4.png", desc:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio, adipisci!"},
    {name:"ORANGE FRUIT SALAD", price:"$8.00", img:"image/food5.png", desc:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio, adipisci!"},
    {name:"CHEES PIZZA", price:"$18.00", img:"image/food6.png", desc:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio, adipisci!"},
    {name:"KOFTA MEAT", price:"$40.00", img:"image/food7.jpeg.jpg", desc:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio, adipisci!"},
    {name:"SPANISH PIES", price:"$14.00", img:"image/food8.jpeg.jpg", desc:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio, adipisci!"},
    {name:"CHEESE TOST", price:"$6.00", img:"image/food9.jpeg.jpg", desc:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio, adipisci!"},
    {name:"FRUIT SALAD", price:"$14.00", img:"image/food10.jpeg.jpg", desc:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio, adipisci!"},
    {name:"CHICKEN SHAWRMA", price:"$20.00", img:"image/food11.jpeg.jpg", desc:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio, adipisci!"},
    {name:"MEGA CHEESE PIZZA", price:"$30.00", img:"image/food12.jpeg.jpg", desc:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio, adipisci!"}
];

const cardsContainer = document.querySelector('.cards');

menuItems.forEach(item => {
    const card = document.createElement('div');
    card.classList.add('card');

    const img = document.createElement('img');
    img.src = item.img;
    img.alt = item.name;

    const subject = document.createElement('div');
    subject.classList.add('subject');

    const title = document.createElement('div');
    title.classList.add('title');

    const h3 = document.createElement('h3');
    h3.textContent = item.name;

    const span = document.createElement('span');
    span.textContent = item.price;

    title.appendChild(h3);
    title.appendChild(span);

    const desc = document.createElement('p');
    desc.innerHTML = item.desc;

    subject.appendChild(title);
    subject.appendChild(desc);

    card.appendChild(img);
    card.appendChild(subject);

    cardsContainer.appendChild(card);
});

// slide show

    
    
    let plats = document.querySelectorAll("#menu .special .plats .plat");
    let prevBtn = document.getElementById("offer-prev");
    let nextBtn = document.getElementById("offer-next");

    let index = 0;

    // أول عنصر يظهر
    plats[index].classList.add("active");

    function showSlide(i) {
        plats.forEach(plat => plat.classList.remove("active"));
        plats[i].classList.add("active");
    }

    function nextSlide() {
        index++;
        if (index === plats.length) {
            index = 0;
        }
        showSlide(index);
    }

    function prevSlide() {
        index--;
        if (index < 0) {
            index = plats.length - 1;
        }
        showSlide(index);
    }

    // أوتو سلايد كل 5 ثواني
    let autoSlide = setInterval(nextSlide, 5000);

    // زرار اليمين
    nextBtn.addEventListener("click", () => {
        nextSlide();
        resetAutoSlide();
    });

    // زرار الشمال
    prevBtn.addEventListener("click", () => {
        prevSlide();
        resetAutoSlide();
    });

    function resetAutoSlide() {
        clearInterval(autoSlide);
        autoSlide = setInterval(nextSlide, 5000);
    }

let images = document.querySelectorAll(".gallery");  
let popup = document.querySelector(".popup");        
let popupImg = document.getElementById("pop-img");   
let closeBtn = document.getElementById("close");     
let leftBtn = document.getElementById("left");       
let rightBtn = document.getElementById("right");     
let headerNav = document.querySelector(".headerNav");
let currentIndex = 0;

images.forEach((img,index)=>
{
    img.addEventListener("click",()=>
    {
        popup.style.display="flex"
        headerNav.style.display="none"
        currentIndex=index
        popupImg.src=img.src
    })
})

closeBtn.addEventListener("click", () => 
{
    popup.style.display = "none";
    headerNav.style.display="flex"
})

rightBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    popupImg.src = images[currentIndex].src;
})

leftBtn.addEventListener("click", () => {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    popupImg.src = images[currentIndex].src;
})

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm'),
          inputName = document.getElementById('name'),
          inputEmail = document.getElementById('email'),
          inputSubject = document.getElementById('subject'),
          inputMessage = document.getElementById('message'),
          errorName = document.getElementById('nameError'),
          errorEmail = document.getElementById('emailError'),
          errorSubject = document.getElementById('subjectError'),
          errorMessage = document.getElementById('messageError');

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        let isValid = true;
        errorName.textContent = '';
        errorEmail.textContent = '';
        errorSubject.textContent = '';
        errorMessage.textContent = '';

        if(inputName.value.trim() === '') { errorName.textContent = 'Please enter your full name'; isValid = false; }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(inputEmail.value.trim() === '') { errorEmail.textContent = 'Please enter your email'; isValid = false; }
        else if(!emailPattern.test(inputEmail.value.trim())) { errorEmail.textContent = 'Please enter a valid email'; isValid = false; }
        if(inputSubject.value.trim() === '') { errorSubject.textContent = 'Please enter a subject'; isValid = false; }
        if(inputMessage.value.trim() === '') { errorMessage.textContent = 'Please enter your message'; isValid = false; }

        if(isValid) { alert('Form submitted successfully!'); form.reset(); }
    });
});