// CONTROL FLOW - how to make decisions and repeat actions in code


// IF STATEMENT - runs code only if a condition is true
let age = 18;

if (age >= 18) {
  console.log("You are an adult.");
}


// IF...ELSE - two paths
let score = 40;

if (score >= 50) {
  console.log("You passed!");
} else {
  console.log("You failed.");
}


// IF...ELSE IF...ELSE - multiple conditions
let grade = 75;

if (grade >= 90) {
  console.log("A");
} else if (grade >= 80) {
  console.log("B");
} else if (grade >= 70) {
  console.log("C");
} else if (grade >= 60) {
  console.log("D");
} else {
  console.log("F");
}


// COMPARISON OPERATORS
// == equal to (loose, ignores type) 5 == "5" -> true
// === equal to (strict, checks type) 5 === "5" -> false
// != not equal to (loose) 5 != "5" -> false
// !== not equal to (strict) 5 !== "5" -> true
// > greater than
// < less than
// >= greater than or equal to
// <= less than or equal to

console.log(5 != "5"); // true
console.log(5 !== "5"); // false (strict) - always use one


// LOGICAL OPERATORS
// && AND - both must be true
// || OR - at least one must be true
// ! NOT - flips true to false and vice versa

let userAge = 25;
let hasID = true;

if (userAge >= 18 && hasID) {
  console.log("Access granted.");// both true
}

if (userAge < 18 || !hasID) {
  console.log("Access denied.");// at least one false
}


// TERNARY OPERATOR - short if/else in one line
// condition ? valueIfTrue : valueIfFalse

let num = 7;
let type = (num % 2 === 0) ? "even" : "odd";
console.log(type); // "odd"

let canDrive = (age >= 18) ? "Yes" : "No";
console.log(canDrive); // "Yes"


// SWITCH STATEMENT - checks one value against many cases
let day = "Monday";

switch (day) {
  case "Monday":
    console.log("Start of the week.");
    break;
    case "Friday":
    console.log("Almost weekend!");
    break;
    case "Saturday":
    console.log("Weekend starts!");
    break;
  default:
    console.log("Not a weekend day.");
}
// break stops it from running the next cases.
// default runs if no cases matches



// FOR LOOP - repeat a known number of times
// for (start; condition; step)

