// Lista cu numele fisierelor - VERIFICA SA AI POZELE ASTEA IN FOLDER!
var poze = [
    "img1.jpg", 
    "img2.jpg", 
    "img3.jpg"
];

var index = 0;
var timer = null;

// Aceasta functie se asigura ca elementele exista inainte sa rulam codul
window.onload = function() {
    console.log("Pagina s-a incarcat complet. Scriptul este gata.");
    
    // Gasim elementul pe care dam dublu click
    var zonaMonitorizare = document.getElementById("zona-monitorizare");
    
    // Ii atasam evenimentul de dublu click
    zonaMonitorizare.addEventListener("dblclick", pornesteSlideshow);
};

function pornesteSlideshow() {
    console.log("Ai dat dublu click! Pornim animatia...");

    // 1. Ascundem imaginile statice (cele 3 mici)
    var galerieStatica = document.getElementById("galerie-statica");
    galerieStatica.style.display = "none";

    // 2. Afisam zona de slideshow (cea mare)
    var zonaSlide = document.getElementById("zona-slideshow");
    zonaSlide.style.display = "block";

    // 3. Afisam prima imagine imediat
    schimbaPoza();

    // 4. Pornim timer-ul sa schimbe poza la fiecare 3 secunde (3000 ms)
    if (timer == null) {
        timer = setInterval(schimbaPoza, 3000);
    }
}

function schimbaPoza() {
    // Luam elementul img mare
    var imagineMare = document.getElementById("imagine-slide");
    
    // Setam sursa imaginii
    imagineMare.src = poze[index];
    console.log("Am schimbat poza cu: " + poze[index]);

    // Trecem la urmatoarea pozitie
    index = index + 1;

    // Daca am ajuns la finalul listei, o luam de la capat (0)
    if (index >= poze.length) {
        index = 0;
    }
}