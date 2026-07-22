/* =====================================
   FOREVER WITH BABE ❤️
   SCRIPT.JS
=====================================*/

// LOADER
window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loading");
        if (loader) {
            loader.style.opacity = "0";
            setTimeout(() => loader.remove(), 1000);
        }
    }, 2500);
});

// =====================================
// RELATIONSHIP TIMER
// =====================================

const relationshipDate = new Date("2024-07-23T00:00:00");

function relationshipTimer() {

    const now = new Date();

    let diff = now - relationshipDate;

    let seconds = Math.floor(diff / 1000);
    let minutes = Math.floor(seconds / 60);
    let hours = Math.floor(minutes / 60);
    let days = Math.floor(hours / 24);

    const years = Math.floor(days / 365);
    days %= 365;

    const months = Math.floor(days / 30);
    days %= 30;

    hours %= 24;
    minutes %= 60;
    seconds %= 60;

    document.getElementById("years").innerHTML = years;
    document.getElementById("months").innerHTML = months;
    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;
}

relationshipTimer();

setInterval(relationshipTimer,1000);

// =====================================
// BEGIN BUTTON
// =====================================

const beginBtn=document.getElementById("beginBtn");

if(beginBtn){

beginBtn.onclick=()=>{

document.getElementById("counter").scrollIntoView({

behavior:"smooth"

});

};

}

// =====================================
// OPEN LOVE LETTER
// =====================================

const openLetter=document.getElementById("openLetter");

if(openLetter){

openLetter.onclick=()=>{

const letter=document.getElementById("letterContent");

if(letter.style.display==="block"){

letter.style.display="none";

openLetter.innerHTML="Open My Letter ❤️";

}else{

letter.style.display="block";

openLetter.innerHTML="Close Letter ❤️";

letter.scrollIntoView({

behavior:"smooth"

});

}

};

}

// =====================================
// SCROLL REVEAL
// =====================================

const sections=document.querySelectorAll("section");

function revealSections(){

const trigger=window.innerHeight*0.85;

sections.forEach(section=>{

const top=section.getBoundingClientRect().top;

if(top<trigger){

section.classList.add("show");

}

});

}

window.addEventListener("scroll",revealSections);

revealSections();

// =====================================
// FLOATING HEARTS
// =====================================

function floatingHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML=["❤️","💕","💖","💗","💞"][Math.floor(Math.random()*5)];

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(18+Math.random()*22)+"px";

heart.style.animationDuration=(5+Math.random()*5)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(floatingHeart,700);

// =====================================
// SHOOTING STAR
// =====================================

function shootingStar(){

const star=document.createElement("div");

star.style.position="fixed";

star.style.width="3px";

star.style.height="3px";

star.style.background="white";

star.style.boxShadow="0 0 12px white";

star.style.left=Math.random()*window.innerWidth+"px";

star.style.top=Math.random()*250+"px";

star.style.transform="rotate(45deg)";

star.style.zIndex="2";

document.body.appendChild(star);

let x=0;

let y=0;

const move=setInterval(()=>{

x+=12;

y+=12;

star.style.transform=`translate(${x}px,${y}px)`;

if(x>900){

clearInterval(move);

star.remove();

}

},16);

}

setInterval(shootingStar,4000);

// =====================================
// FALLING ROSE PETALS
// =====================================

function createPetal() {

    const petal = document.createElement("div");

    petal.innerHTML = "🌹";

    petal.style.position = "fixed";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.top = "-50px";
    petal.style.fontSize = (20 + Math.random() * 20) + "px";
    petal.style.pointerEvents = "none";
    petal.style.zIndex = "999";
    petal.style.transition = "transform linear";

    document.body.appendChild(petal);

    let y = -50;
    let x = parseFloat(petal.style.left);

    const fall = setInterval(() => {

        y += 3;
        x += Math.sin(y / 30);

        petal.style.top = y + "px";
        petal.style.left = x + "px";
        petal.style.transform = `rotate(${y}deg)`;

        if (y > window.innerHeight + 100) {
            clearInterval(fall);
            petal.remove();
        }

    }, 20);

}

setInterval(createPetal, 1200);

// =====================================
// PHOTO LIGHTBOX
// =====================================

const images = document.querySelectorAll("#gallery img");

const lightbox = document.createElement("div");

lightbox.id = "lightbox";

lightbox.style.position = "fixed";
lightbox.style.top = "0";
lightbox.style.left = "0";
lightbox.style.width = "100%";
lightbox.style.height = "100%";
lightbox.style.background = "rgba(0,0,0,.95)";
lightbox.style.display = "none";
lightbox.style.justifyContent = "center";
lightbox.style.alignItems = "center";
lightbox.style.zIndex = "99999";

const lightImage = document.createElement("img");

lightImage.style.maxWidth = "90%";
lightImage.style.maxHeight = "90%";
lightImage.style.borderRadius = "20px";

lightbox.appendChild(lightImage);

document.body.appendChild(lightbox);

images.forEach(img => {

    img.onclick = () => {

        lightbox.style.display = "flex";

        lightImage.src = img.src;

    }

});

lightbox.onclick = () => {

    lightbox.style.display = "none";

};

// =====================================
// ESCAPING NO BUTTON
// =====================================

const noButton = document.getElementById("noBtn");

if (noButton) {

let count = 0;

noButton.addEventListener("mouseenter", () => {

count++;

const x = Math.random() * (window.innerWidth - 180);

const y = Math.random() * (window.innerHeight - 100);

noButton.style.position = "fixed";
noButton.style.left = x + "px";
noButton.style.top = y + "px";

if (count >= 12) {

noButton.style.display = "none";

}

});

}

// =====================================
// CURSOR SPARKLES
// =====================================

document.addEventListener("mousemove", e => {

const spark = document.createElement("div");

spark.innerHTML = "✨";

spark.style.position = "fixed";
spark.style.left = e.clientX + "px";
spark.style.top = e.clientY + "px";
spark.style.pointerEvents = "none";
spark.style.fontSize = "14px";
spark.style.zIndex = "9999";

document.body.appendChild(spark);

setTimeout(() => {

spark.style.transition = "all .8s";

spark.style.opacity = "0";

spark.style.transform = "translateY(-25px)";

}, 20);

setTimeout(() => {

spark.remove();

}, 800);

});

// =====================================
// VIDEO ENDED
// =====================================

const video = document.querySelector("video");

if (video) {

video.addEventListener("ended", () => {

document.getElementById("proposal").scrollIntoView({

behavior: "smooth"

});

});

}

// =====================================
// YES BUTTON CELEBRATION
// =====================================

const yesButton = document.getElementById("yesBtn");

if (yesButton) {

yesButton.addEventListener("click", () => {

    launchCelebration();

});

}

// =====================================
// CELEBRATION
// =====================================

function launchCelebration() {

    // Hearts Explosion
    for (let i = 0; i < 250; i++) {

        setTimeout(createCelebrationHeart, i * 15);

    }

    // Confetti
    for (let i = 0; i < 200; i++) {

        setTimeout(createConfetti, i * 8);

    }

    // Fireworks
    for (let i = 0; i < 12; i++) {

        setTimeout(createFirework, i * 500);

    }

    // Message
    setTimeout(() => {

        const msg = document.createElement("div");

        msg.innerHTML = `
        <div style="
        position:fixed;
        inset:0;
        display:flex;
        justify-content:center;
        align-items:center;
        background:rgba(0,0,0,.75);
        z-index:999999;
        flex-direction:column;
        color:white;
        text-align:center;
        padding:20px;
        ">

        <h1 style="
        font-size:70px;
        color:#ff77aa;
        margin-bottom:20px;
        ">
        ❤️ Forever Starts Today ❤️
        </h1>

        <h2>
        Happy Anniversary Babe
        </h2>

        <p style="
        max-width:700px;
        line-height:2;
        font-size:20px;
        margin-top:20px;
        ">

        Thank you for walking into my life.

        Thank you for staying beside me through everything.

        No matter what tomorrow brings,

        I promise I'll always stand beside you.

        I love you forever.

        ❤️

        </p>

        <h2 style="margin-top:40px;">
        Anmol ❤️ Babe
        </h2>

        </div>
        `;

        document.body.appendChild(msg);

    },2500);

}

// =====================================
// HEART EXPLOSION
// =====================================

function createCelebrationHeart(){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=(window.innerWidth/2)+"px";

heart.style.top=(window.innerHeight/2)+"px";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.pointerEvents="none";

heart.style.zIndex="999999";

document.body.appendChild(heart);

const angle=Math.random()*Math.PI*2;

const speed=4+Math.random()*8;

let x=0;

let y=0;

const fly=setInterval(()=>{

x+=Math.cos(angle)*speed;

y+=Math.sin(angle)*speed;

heart.style.transform=`translate(${x}px,${y}px)`;

heart.style.opacity=1-(Math.abs(x)+Math.abs(y))/700;

if(Math.abs(x)>500||Math.abs(y)>500){

clearInterval(fly);

heart.remove();

}

},16);

}

// =====================================
// CONFETTI
// =====================================

function createConfetti(){

const conf=document.createElement("div");

conf.style.position="fixed";

conf.style.width="8px";

conf.style.height="15px";

conf.style.background=`hsl(${Math.random()*360},100%,60%)`;

conf.style.left=Math.random()*100+"vw";

conf.style.top="-20px";

conf.style.zIndex="99999";

document.body.appendChild(conf);

let y=-20;

const fall=setInterval(()=>{

y+=5;

conf.style.top=y+"px";

conf.style.transform=`rotate(${y*4}deg)`;

if(y>window.innerHeight+30){

clearInterval(fall);

conf.remove();

}

},16);

}

// =====================================
// FIREWORK
// =====================================

function createFirework(){

const x=Math.random()*window.innerWidth;

const y=Math.random()*window.innerHeight*0.6;

for(let i=0;i<40;i++){

const p=document.createElement("div");

p.style.position="fixed";

p.style.width="5px";

p.style.height="5px";

p.style.borderRadius="50%";

p.style.background=`hsl(${Math.random()*360},100%,60%)`;

p.style.left=x+"px";

p.style.top=y+"px";

p.style.zIndex="99999";

document.body.appendChild(p);

const angle=Math.random()*Math.PI*2;

const speed=2+Math.random()*6;

let dx=0;

let dy=0;

const explode=setInterval(()=>{

dx+=Math.cos(angle)*speed;

dy+=Math.sin(angle)*speed;

p.style.transform=`translate(${dx}px,${dy}px)`;

p.style.opacity=1-(Math.abs(dx)+Math.abs(dy))/350;

if(Math.abs(dx)>180||Math.abs(dy)>180){

clearInterval(explode);

p.remove();

}

},16);

}

}

console.log("❤️ Forever With Babe Loaded Successfully ❤️");