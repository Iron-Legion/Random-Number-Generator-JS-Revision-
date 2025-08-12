const myoutput = document.getElementById("output");
const mybutton = document.getElementById("myroll");
const min = 1;
const max = 6;
let randomNum;

mybutton.onclick = function(){
    randomNum = Math.trunc(Math.random()* max) + min;
    myoutput.textContent = randomNum;
}