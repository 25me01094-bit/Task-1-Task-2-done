const hamburger = document.querySelector('.hamburger');
const links = document.querySelectorAll('.links');


hamburger.addEventListener("click", () =>{
    links.forEach(links =>{
        links.classList.toggle("active");
    })})

