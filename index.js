"strict mode"

console.log("hello world");

const plusBtn = document.getElementById("plus-btn");
const minusBtn = document.getElementById("minus-btn");
const countDisplay = document.getElementById("count-display");

let count = 0;

plusBtn.addEventListener("click", function(){
    count++;
    countDisplay.textContent = count;
});

minusBtn.addEventListener("click", function(){
    count--;
    countDisplay.textContent = count;
});