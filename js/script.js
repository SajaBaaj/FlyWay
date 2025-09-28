const scrollbtn = document.getElementById("scrolltop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 100 ) {
        scrollbtn.style.display = "flex";
    } else {
        scrollbtn.style.display = "none";
        scrollbtn.style.visibility="hidden";
    }
});

scrollbtn.onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
}