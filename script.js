const canvas=document.getElementById("stars");
const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let stars=[];

function getThemePalette(){

if(document.body.classList.contains("dark")){
return { background:"#f5f7fb", star:"#334155" };
}

return { background:"black", star:"white" };

}

for(let i=0;i<150;i++){

stars.push({

x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
radius:Math.random()*1.5,
dx:(Math.random()-0.5)*0.5,
dy:(Math.random()-0.5)*0.5

});

}

function animate(){

const palette=getThemePalette();

ctx.fillStyle=palette.background;
ctx.fillRect(0,0,canvas.width,canvas.height);

ctx.fillStyle=palette.star;

stars.forEach(star=>{

ctx.beginPath();
ctx.arc(star.x,star.y,star.radius,0,Math.PI*2);
ctx.fill();

star.x+=star.dx;
star.y+=star.dy;

if(star.x<0||star.x>canvas.width) star.dx*=-1;
if(star.y<0||star.y>canvas.height) star.dy*=-1;

});

requestAnimationFrame(animate);

}

animate();



window.addEventListener("resize",()=>{

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

});



const hamburger=document.getElementById("hamburger");
const navLinks=document.getElementById("nav-links");

hamburger.onclick=function(){

navLinks.classList.toggle("show");

}



const themeToggle=document.getElementById("theme-toggle");
const themeIcon=document.getElementById("theme-icon");

themeToggle.onclick=function(){

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
themeIcon.textContent="☀";
}else{
themeIcon.textContent="🌙";
}

ctx.clearRect(0,0,canvas.width,canvas.height);

}