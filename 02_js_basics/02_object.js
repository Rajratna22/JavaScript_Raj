// **|| Objects in JavaScript || **: key:value ,pair
// ** singleton  : //Object.create

//
// ** Object literals:
const mySym = Symbol();

const jsUser = {
  name: "rajratna",
  fullName: "rajratna Kamble",
  [mySym]: "myKey1",
  age: 23,
  location: "Mumbai",
  email: "raj123@gmail.com",
  isLoggedIn: false,
  lastLoginDays: ["Monday", "Saturday"],
};
//  console.log(jsUser);

//** accessing js object values:
// console.log(jsUser.name);
// console.log(jsUser.age);
// console.log(jsUser.email);
// console.log(jsUser.isLoggedIn);
// console.log(jsUser.lastLoginDays);

// ** another way of accessing js objects
// console.log(jsUser["name"]);
// console.log(jsUser["age"]);
// console.log(jsUser["email"]);
// console.log(jsUser["isLoggedIn"]);
// console.log(jsUser["lastLoginDays"]);
// console.log(jsUser["fullName"]);
// console.log(jsUser[mySym]);  // **it is the correct syntax for symbol

// ** changing/updating js object values
// jsUser.location = "Pune";
// console.log(jsUser.location);

// ** freeze : you freeze the object now values can't be change:
// Object.freeze(jsUser);
// jsUser.location = "Nagpur";
// console.log(jsUser.location);

// ** Adding function to object:
jsUser.greetings = function () {
  console.log("Hello! User");
};
// jsUser.greetings();

// ** another example:
jsUser.greetings1 = function () {
  console.log(`hello! ${this.name}`);
};
// jsUser.greetings1();

//
// ** || js objects 02 || **
// ** singleton  : //Object.create // ** this is how you create singulten objects.

const tinderUser = new Object();
tinderUser.id = "123abc";
tinderUser.name = "Tony Stark";
tinderUser.isLoggedIn = false;

// console.log(tinderUser);

const user = {
  email: "some123@gmail.com",
  fullName: {
    userFullName: {
      firstName: "raj",
      lastName: "kamble",
    },
  },
};
// console.log(user);
// console.log(user.fullName);
// console.log(user.fullName.userFullName);
// console.log(user.fullName.userFullName.firstName);

// ** combining two objects and making one obj. (** using Object.assign())
const obj1 = { 1: "a", 2: "b" };
const obj2 = { 3: "c", 4: "d" };
const obj3 = { 5: "e", 6: "f" };

const obj4 = Object.assign({}, obj1, obj2, obj3); // => {} after that all is going in.
// console.log(obj4);

// ** better way using spread operator(...)
const obj5 = { ...obj1, ...obj2, ...obj3 };
// console.log(obj5);

// ** objects inside array :
const users = [
  {
    id: 1,
    email: "123@gmail.com",
  },
  {
    id: 2,
    email: "123@gmail.com",
  },
  {
    id: 3,
    email: "123@gmail.com",
  },
];
// console.log(users);
// console.log(users[0].id);
// console.log(users[0].email);

// ** Object.keys()/Object.values() : it gives keys and value in (array format).
//  console.log(tinderUser);
//  console.log(Object.keys(tinderUser));
//  console.log(Object.values(tinderUser));

// ** Object.entries() : it makes each key and value pair in an (array).
// console.log(Object.entries(tinderUser));

// ** hasOwnProperty() : checks if it has that property or not.
// console.log(tinderUser.hasOwnProperty("isLoggedIn"));

//
// ** || js objects 03 || ** destructing of (objects)

const course = {
  courseName: "javaScript",
  prise: 999,
  courseTech: "Suraj",
};
// console.log(course);

// ** destructing in object  : objects keys can become septate variables.
const { courseName, prise, courseTech } = course;
// console.log(courseName);
// console.log(prise);
// console.log(courseTech);

// ** also can change name of variable (keys).
const { courseTech: teacher } = course;
// console.log(teacher);
