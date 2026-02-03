const bgMusic = document.getElementById("bgMusic");
const voice = document.getElementById("voice");
const caption = document.getElementById("caption");
const p2btn = document.getElementById("p2btn");
const p3btn = document.getElementById("p3btn");

p2btn.style.display = "none";
p3btn.style.display = "none";

function go(n){
  document.getElementById("page"+n).classList.remove("active");
  document.getElementById("page"+(n+1)).classList.add("active");

  if(n === 1){
    setTimeout(() => caption.classList.add("show"), 2000);
    setTimeout(() => p2btn.style.display = "inline-block", 4000);
  }

  if(n === 3){
    fadeMusicDown(0.05);
    setTimeout(() => {
      const video = document.getElementById("finalVideo");
      video.classList.add("show");
      video.play();
    }, 1000);
  }
}

function startMusic(){
  bgMusic.volume = 1;
  bgMusic.play();
}

function playVoice(){
  fadeMusicDown(0.05);
  voice.volume = 1;
  voice.play();

  voice.onended = () => {
    fadeMusicUp();
    p3btn.style.display = "inline-block";
  };
}

function fadeMusicDown(target){
  let f = setInterval(() => {
    if(bgMusic.volume > target){
      bgMusic.volume -= 0.05;
    } else clearInterval(f);
  },100);
}

function fadeMusicUp(){
  let f = setInterval(() => {
    if(bgMusic.volume < 1){
      bgMusic.volume += 0.05;
    } else clearInterval(f);
  },100);
}

/* FLOATING HEARTS */
setInterval(() => {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤️";
  heart.style.left = Math.random()*100 + "vw";
  heart.style.fontSize = (14 + Math.random()*20) + "px";
  heart.style.animationDuration = (6 + Math.random()*4) + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 10000);
}, 600);
