const myButton = document.getElementById("myButton");
const label1 = document.getElementById("label1");
const label2 = document.getElementById("label2");
const label3 = document.getElementById("label3");
const min = 1;
const max = 6;
let r1;
let r2;
let r3;
myButton.onclick = function(){
    r1 = Math.floor(Math.random() * max) + min;
    r2 = Math.floor(Math.random() * max) + min;
    r3 = Math.floor(Math.random() * max) + min;
    label1.textContent = r1;
    label2.textContent = r2;
    label3.textContent = r3;
}