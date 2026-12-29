const butn = document.getElementById("butn");

butn.addEventListener("click", function() {
butn.classList.add("shake");
});
butn.addEventListener("animationend", function() {
    butn.classList.remove("shake");
});