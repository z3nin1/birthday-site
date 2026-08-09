document.addEventListener("DOMContentLoaded", () => {

    const loading = document.getElementById("loading");
    const letters = document.getElementById("letters");
    const nextBtn = document.getElementById("nextBtn");

    const apologyScreen = document.getElementById("apologyScreen");
    const apologyNextBtn = document.getElementById("apologyNextBtn");
    const finalScreen = document.getElementById("finalScreen");

    const leftLetter = document.querySelector(".letter.left");
    const rightLetter = document.querySelector(".letter.right");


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

    function openLetter(text) {

        const oldModal = document.querySelector(".letter-modal");

        if (oldModal) {
            oldModal.remove();
        }

        const modal = document.createElement("div");

        modal.className = "letter-modal";

        modal.innerHTML = `
            <div class="letter-window">

                <button class="letter-close">×</button>

                <div class="letter-text">
                    ${text}
                </div>

            </div>
        `;

        document.body.appendChild(modal);


        // Закрытие по крестику
        const closeBtn = modal.querySelector(".letter-close");

        closeBtn.addEventListener("click", () => {
            modal.remove();
        });


        // Закрытие по клику вне письма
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

            openLetter(`
                <p>
                    Поздравляю тебя с днём рождения ❤️
                </p>

                <p>
                    Желаю тебе много счастливых моментов,
                    исполнения желаний и людей рядом,
                    с которыми тебе действительно хорошо.
                </p>

                <p>
                    Пусть впереди будет много всего хорошего,
                    нового и запоминающегося.
                </p>
            `);

        });

    }


    // =========================
    // ВТОРОЕ ПИСЬМО
    // =========================

    if (rightLetter) {

        rightLetter.style.cursor = "pointer";

        rightLetter.addEventListener("click", () => {

            openLetter(`
                <p>
                    И ещё кое-что...
                </p>

                <p>
                    Спасибо тебе за всё хорошее,
                    что было между нами.
                </p>

                <p>
                    Несмотря ни на что, я правда ценю
                    те моменты, которые мы когда-то пережили.
                </p>

                <p>
                    ❤️
                </p>
            `);

        });

    }


    // =========================
    // КНОПКА «ПРОДОЛЖИТЬ»
    // =========================

    if (nextBtn) {

        nextBtn.addEventListener("click", () => {

            if (letters) {
                letters.classList.add("hidden");
            }

            if (apologyScreen) {
                apologyScreen.classList.remove("hidden");
            }

        });

    }


    // =========================
    // ПЕРЕХОД К ФИНАЛУ
    // =========================

    if (apologyNextBtn) {

        apologyNextBtn.addEventListener("click", () => {

            if (apologyScreen) {
                apologyScreen.classList.add("hidden");
            }

            if (finalScreen) {
                finalScreen.classList.remove("hidden");
            }

        });

    }

});
