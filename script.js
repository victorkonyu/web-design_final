
const symbolLinks = document.querySelectorAll("nav a");


const instruction = document.querySelector("#audio-instruction");


symbolLinks.forEach(function(link, index) {

    link.addEventListener("mouseenter", function() {
        instruction.textContent = "Explore page " + (index + 1);
    });

   
    link.addEventListener("mouseleave", function() {
        instruction.textContent = "";
    });

});