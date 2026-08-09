document.addEventListener("DOMContentLoaded", () => {

    const loading = document.getElementById("loading");

    const letters = document.getElementById("letters");

    const nextBtn = document.getElementById("nextBtn");

    const apologyScreen =
        document.getElementById("apologyScreen");

    const apologyNextBtn =
        document.getElementById("apologyNextBtn");

    const finalScreen =
        document.getElementById("finalScreen");


    const leftLetter =
        document.querySelector(".letter.left");

    const rightLetter =
        document.querySelector(".letter.right");


    // =========================
    // ЗАГРУЗКА
    // =========================

    setTimeout(() => {

        if (loading) {
            loading.classList.add("hidden");
        }

        if (letters) {
            letters.classList.remove("hidden");
        }

    }, 1000);


    // =========================
    // ОКНО ПИСЬМА
    // =========================

    function openLetter(title, text) {

        const oldModal =
            document.querySelector(".letter-modal");

        if (oldModal) {
            oldModal.remove();
        }


        const modal =
            document.createElement("div");

        modal.className = "letter-modal";


        modal.innerHTML = `
            <div class="letter-window">

                <button class="letter-close">
                    ×
                </button>

                <h2>${title}</h2>

                <div class="letter-divider"></div>

                <p>${text}</p>

            </div>
        `;


        document.body.appendChild(modal);


        const closeBtn =
            modal.querySelector(".letter-close");


        closeBtn.addEventListener("click", () => {
            modal.remove();
        });


        modal.addEventListener("click", (event) => {

            if (event.target === modal) {
                modal.remove();
            }

        });

    }


    // =========================
    // ПЕРВОЕ ПИСЬМО
    // =========================

    if (leftLetter) {

        leftLetter.style.cursor = "pointer";

        leftLetter.addEventListener("click", () => {

            openLetter(
                "Письмо I",
                `
                Здесь будет настоящее первое письмо.

                Пока это тестовый текст.
                `
            );

        });

    }


    // =========================
    // ВТОРОЕ ПИСЬМО
    // =========================

    if (rightLetter) {

        rightLetter.style.cursor = "pointer";

        rightLetter.addEventListener("click", () => {

            openLetter(
                "Письмо II",
                `
                Здесь будет настоящее второе письмо.

                Пока это тестовый текст.
                `
            );

        });

    }


    // =========================
    // ПЕРЕХОД К ИЗВИНЕНИЮ
    // =========================

    if (nextBtn) {

        nextBtn.addEventListener("click", () => {

            letters.classList.add("hidden");

            apologyScreen.classList.remove("hidden");

        });

    }


    // =========================
    // ПЕРЕХОД К ФИНАЛУ
    // =========================

    if (apologyNextBtn) {

        apologyNextBtn.addEventListener("click", () => {

            apologyScreen.classList.add("hidden");

            finalScreen.classList.remove("hidden");

        });

    }

});