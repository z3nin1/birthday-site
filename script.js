const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {

    document.body.classList.add("fade");

    setTimeout(() => {
        window.location.href = "game.html";
    }, 800);

});