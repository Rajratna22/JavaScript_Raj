// ** # Functions In JavaScript :

function sayMyName() {
  console.log("R");
  console.log("A");
  console.log("J");
  console.log("R");
  console.log("A");
  console.log("T");
  console.log("N");
  console.log("A");
}
// sayMyName();   

//** Adding two numbers **/

function addTwoNumb(numb1, numb2) {
  console.log(numb1 + numb2);
}
// addTwoNumb(4, 5);
// addTwoNumb(4, "5");
// addTwoNumb(4, null);

// ** it will show undefined beacuase we just console log that value in the function not returned it
// const result = addTwoNumb(4, 4);   
// console.log(result);   // ** it will show undefined 

//** **/
function addTwoNumb1(numb1, numb2) {

  return numb1 + numb2; //*return just returns a value not prints it
  console.console.log('Raj');  // ** it will not print beacuase after return keyword it simply returns 
  
}
const result2 = addTwoNumb1(2, 2);
// console.log(result2);

//** Another Example **/
function logInUserMsg(userName = "Tony") {
  if (userName === undefined) {
    console.log("Enter a Username");
  }
  return `${userName} just Logged in`;
}
const message = logInUserMsg("RAJ");
// console.log(message);
// console.log(logInUserMsg("rushi"));
// console.log(logInUserMsg());

//
// ****************************************************************************************************

// ** # Functions 2 In JavaScript

// *(...rest operator) : you can give multiple arguments
function calculateCartPrice(...num1) {
  return num1;
}
// console.log(calculateCartPrice(100, 300, 500));
// console.log(calculateCartPrice(100, 300, 500));

//** Using Object **/:
const user = {
  userName: "raj",
  age: 24,
};

function handleObject(anyObject) {
  console.log(`UserName is ${anyObject.userName} and Age is ${anyObject.age}`);
}
// handleObject(user);

// ** another Way : can pass the whole object :
// handleObject({
//   userName: "tony",
//   age: 53,
// });

//** Using Array **/:
const myArray = [200, 400, 600, 800];

function returnSecondValue(getArray) {
  return (getArray[1]);
}
//  console.log(returnSecondValue(myArray));
//  console.log(returnSecondValue([100.300,500]));

//
// ****************************************************************************************************
// ** # 03_scopes In JavaScript

var c = 300;
let a = 100;
const b = 200;

if (true) {
  let a = 10; // * it is in {scope}
  const b = 20; // * it is in block {scope}
  var c = 30; // * it is in block {scope}
  // console.log(`inner a = ${a}`);
  // console.log(`inner b = ${b}`);
  // console.log(`inner c = ${c}`);
}

// console.log(` a = ${a}`);
// console.log(` b = ${b}`); // => 30

// console.log(` c = ${c}`); // * it will get last value of variable.

function one() {
  const userName = "raj";

  function two() {
    const website = "You Tube";
    console.log(userName);
  }
  // console.log(website);  // * it cannot access child scope
  two();
}
// one();

// ** ##  Example  ##: closure

if (true) {
  const name0 = "raj";
  if (name0 === "raj") {
    const surname = "kamble";
    // console.log(name0 + surname);
  }
  // console.log(surname);  // * it will throw error
}
// console.log(name0); // * it will throw error

// ## ** another Example **  ## : Hoisting

// console.log(add1(5));
function add1(num) {
  return num + 1;
}

// console.log(add2(10));  //  it cannot access before declaration of function which is hold in variable
const add2 = function (num) {  // ** this function is declared with variable //it also called expression
  return num + 2;
};

//
// ****************************************************************************************************
// ** # 04  _arrow functions In JavaScript and (this)

const user1 = {
  userName: "raj",
  age: 19,
  welcome: function () {
    //** normal function */
    console.log(`Hello ${this.userName}`);
    console.log(this);
  },
};
// console.log(user1);
// user1.welcome();
// 
// console.log(this);     // ** (this) shows the current context.,  in node enviornment it gives you empty object

// user1.userName = "rushi";
// user1.welcome(); //** now context is changed here.

// function myFunc() {
//   let user10 = "raj";
//   console.log(this);   // ** this will show global object in browser
//   console.log(this.user10);  // ** this is only works in object
// }
// myFunc();

// ** it will show undefined
const user2 = function () {
  let user = "raj";
  console.log(this.user);
  // console.log(this);
};
// user2();

// **
const user3 = () => {  
  let userName1 = "raj";
  console.log(this.userName1);  // it will show undefined
  console.log(this);   // it will show {} empty object
};
//  user3();

//
// ** ## arrow functions:
const addTwo = (num1, num2) => {
  return num1 + num2;
};
// console.log(addTwo(10, 20));

// ** shorter way using implicit return [()..no need to write return, {}..need to write return]
const addThreeNumb = (num1, num2, num3) => num1 + num2 + num3;
// console.log(addThreeNumb(10, 20, 30));

// ** this is how you need to access object in arrow functions
const addTwo1 = () => ({ username: "raj" });
// console.log(addTwo1());

// **
const myArray1 = [2, 5, 7, 9, 1, 2];
myArray1.forEach((element) => {
  // console.log(element);
});

//
// ****************************************************************************************************
// ** # Immediately Invoked Function Expressions (IIFE) In JavaScript

// (function hello() {   // ** also called named iife
//   console.log("Hello!");
// })();  // ** semiColen(;) is important to end the iife function

// **
// (() => {
//   console.log("Good Morning!");
// })();

// ** Arguments and parameters in iife
// ((name) => {
//   console.log(`My Name is ${name}`);
// })("Raj");

// **
