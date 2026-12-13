const myText = document.getElementById("myText");
const mySubmit = document.getElementById("mySubmit");
const resultElement = document.getElementById("resultElement");
let age;
mySubmit.onclick = function(){
    age = myText.value;
    age = Number(age);
    if(age >= 100){
        resultElement.textContent = `Too old`
    }
    else if(age == 0){
        resultElement.textContent = `Just born`
    }
    else if(age >= 18){
        resultElement.textContent = `You can drive`
    }
    else{
        resultElement.textContent = `Chala ja`
    }
}