const radius = "10px";

const header = document.getElementById("header");
header.style.borderRadius = radius;
header.style.textAlign = "center";

const tittle = document.getElementById("title");
tittle.textContent = "Привіт, DOM!";
tittle.style.color = "green";
header.addEventListener('mouseenter', ()=>{
    tittle.style.transition = 'font-size 0.5s'
    tittle.style.fontSize = '50px'
});
header.addEventListener('mouseleave', ()=>{
    tittle.style.transition = 'font-size 0.5s'
    tittle.style.fontSize = ''
})
tittle.addEventListener('mousemove', ()=>{
    tittle.textContent += '!'
})
tittle.addEventListener('mouseout', ()=>{
    tittle.textContent = 'Привіт, DOM!'
})

const slogan = document.getElementById("slogan");
slogan.textContent = "Я щойно змінив цей абзац за допомогою JavaScript.";

const main = document.getElementById("main");
main.style.borderRadius = radius;

const articleTittle = document.getElementById("article-title");
articleTittle.textContent = "Нова назва";
articleTittle.addEventListener("click", () => {
  articleTittle.textContent += "!";
});
articleTittle.addEventListener("mouseover", () => {
  articleTittle.style.textAlign = "right";
});
articleTittle.addEventListener("mouseout", () => {
  articleTittle.style.textAlign = "left";
});

const image = document.getElementById("image");
image.src = "./something.jpg";
image.style.width = "100%";
image.style.borderRadius = radius;
image.addEventListener("dblclick", () => {
    const pos = image.src.lastIndexOf('/') + 1
    const src = image.src.slice(pos)
  if (src === "something.jpg") {
    image.src = "./something-word.webp";
  } else {
    image.src = "./something.jpg";
  }
});

const footer = document.getElementById("footer");
footer.style.textAlign = "center";
footer.style.borderRadius = radius;

const year = document.getElementById("year");
year.textContent = "2025";

document.getEl