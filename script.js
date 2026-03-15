// CONTADOR EVENTO

const eventoFecha = new Date("April 18, 2026 19:00:00").getTime();

setInterval(function(){

const ahora = new Date().getTime();
const diferencia = eventoFecha - ahora;

const dias = Math.floor(diferencia/(1000*60*60*24));
const horas = Math.floor((diferencia%(1000*60*60*24))/(1000*60*60));
const minutos = Math.floor((diferencia%(1000*60*60))/(1000*60));
const segundos = Math.floor((diferencia%(1000*60))/1000);

document.getElementById("dias").innerText=dias;
document.getElementById("horas").innerText=horas;
document.getElementById("minutos").innerText=minutos;
document.getElementById("segundos").innerText=segundos;

},1000);


// CONFETTI FIESTA

const form = document.querySelector("form");
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];
let animationRunning = false;

function createConfetti(){

confetti = [];

for(let i=0;i<200;i++){

confetti.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height - canvas.height,
size:Math.random()*8+2,
speed:Math.random()*4+2,
color:`hsl(${Math.random()*360},100%,50%)`
});

}

}

function drawConfetti(){

ctx.clearRect(0,0,canvas.width,canvas.height);

confetti.forEach(c=>{

ctx.fillStyle=c.color;
ctx.fillRect(c.x,c.y,c.size,c.size);

});

}

function updateConfetti(){

confetti.forEach(c=>{

c.y += c.speed;

if(c.y > canvas.height){
c.y = -10;
}

});

}

function animateConfetti(){

if(!animationRunning) return;

drawConfetti();
updateConfetti();

requestAnimationFrame(animateConfetti);

}


// EVENTO FORMULARIO

form.addEventListener("submit", function(e){

e.preventDefault();

createConfetti();

animationRunning = true;
animateConfetti();

alert("🎉 ¡Reserva confirmada! Nos vemos en Bambú Summer Experience 🎉");

// detener animación después de 6 segundos
setTimeout(()=>{
animationRunning = false;
ctx.clearRect(0,0,canvas.width,canvas.height);
},6000);

});
