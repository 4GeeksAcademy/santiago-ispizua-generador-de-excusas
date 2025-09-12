import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

//arrays con las variables de excusas
  let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
  let action = ['ate', 'peed', 'crushed', 'broke'];
  let what = ['my homework', 'my phone', 'the car'];
  let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];
  
//logica para generar la excusa aleatoria
  function randIndex(arr){
    return Math.floor(Math.random() * arr.length);
  }

  //funcion para generar las excusas
  function generadorExcusas(){

    const whoPick = who[randIndex(who)];
    const actionPick = action[randIndex(action)];
    const whatPick = what[randIndex(what)];
    const whenPick = when[randIndex(when)];

      return `${whoPick} ${actionPick} ${whatPick} ${whenPick}.`;

  }

 window.onload = function() {
  //write your code here
 const node = document.getElementById("excuse");
 node.textContent = generadorExcusas(); 
};