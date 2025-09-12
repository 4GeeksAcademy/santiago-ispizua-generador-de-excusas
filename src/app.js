import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
 
};
  let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
  let action = ['ate', 'peed', 'crushed', 'broke'];
  let what = ['my homework', 'my phone', 'the car'];
  let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];
  

  function randIndex(arr){
    return Math.floor(Math.random() * arr.length);
  }
funtion generar
const whoPick = who[randIndex(who)];
const acctionpick = action[randIndex(action)];
const whatPick = what[randIndex(what)];
const whenPick = when[randIndex(when)];

console.log(whoPick, acctionpick, whatPick, whenPick);




  console.log(randIndex(who));