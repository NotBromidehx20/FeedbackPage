const ratingEl = document.querySelectorAll(".rating");
const sendBtn = document.querySelector("#submit");
const panel = document.querySelector("#panel");

ratingEl.forEach((el) => {
    el.addEventListener("click", () => {
        ratingEl.forEach((innerEl) => {
            innerEl.classList.remove("active");
        });

        e.classList.add("active");
    });
});

sendBtn.addEventListener("click", () => {
    panel.innerHTML = `<strong>Thank You, Aisha! 💞</strong>
                        <p>We'll use your feedback to improve our customer support performance.</p>
                        <button class="button">Done</button>`;    
});

