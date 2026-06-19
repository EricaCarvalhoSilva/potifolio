const btn =
document.getElementById("themeToggle");

const savedTheme =
localStorage.getItem("theme");

if(savedTheme === "light"){

    document.body.classList.add("light-mode");

    btn.innerHTML =
    '<i class="bi bi-sun-fill"></i>';

}

btn.addEventListener("click",()=>{

    document.body.classList.toggle(
        "light-mode"
    );

    if(
        document.body.classList.contains(
            "light-mode"
        )
    ){

        localStorage.setItem(
            "theme",
            "light"
        );

        btn.innerHTML =
        '<i class="bi bi-sun-fill"></i>';

    }
    else{

        localStorage.setItem(
            "theme",
            "dark"
        );

        btn.innerHTML =
        '<i class="bi bi-moon-fill"></i>';

    }

});

const heroImage = document.getElementById("heroImage");

const fotos = [
    "img/foto1.jpg",
    "img/foto2.jpg",
    "img/foto3.jpg"
];

let indice = 0;
setInterval(() => {
    indice++;
    if(indice >= fotos.length){
        indice = 0;
    }

    heroImage.src = fotos[indice];
}, 3000);