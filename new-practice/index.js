const btn1 = document.querySelector(".btn1");
const btn2 = document.querySelector(".btn2");
const reset = document.querySelector(".reset");
const count1 = document.querySelector(".count");

let count = Number(localStorage.getItem("count")) || 0;

function updateUi() {
    localStorage.setItem("count", count);
    count1.innerText = "Count: " + count;
    btn1.disabled = count === 0;
}
updateUi();

btn1.addEventListener("click", () => {
    count1.innerText = "Count: " + count;
    count--;
    updateUi();
});

btn2.addEventListener("click", () => {
    count1.innerText = "Count: " + count;
    count++;
    updateUi();
});

reset.addEventListener("click", () => {
    count1.innerText = "Count: " + count;
    count = 0;
    updateUi();
});


