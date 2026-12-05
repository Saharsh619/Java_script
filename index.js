//console.log(`Yo`);
/*window.alert(`Chala  ja`);*/

/*document.getElementById(`myH1`).textContent = `YO YO`;
document.getElementById(`myP`).textContent = `Chala ja`;
let age = 23;
console.log(`You are ${age}s old`);
let Name = "Tumhare papa"
console.log(Name)*/
let username;
document.getElementById("mySubmit").onclick = function(){
    username = document.getElementById("myText").value;
    document.getElementById("myH1").textContent = `Kya ho ${username} beta`
}