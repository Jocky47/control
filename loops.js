//FOR LOOP - repeat a known number of times
// for (start; condition; step)

const { use } = require("react");

for (let i = 0; i < 5; i++) {
  console.log(i); // 0, 1, 2, 3, 4
}

// counting by 2

for (let i = 0; i < 10; i += 2) {
  console.log(i); // 0, 2, 4, 6, 8
}

// counting down 
for (let i = 5; i > 0; i--) {
  console.log(i); // 5, 4, 3, 2, 1
}


// WHILE LOOP - repeat while a condition is true
let count = 0;
while (count < 3) {
  console.log(count); // 0, 1, 2
  count++;
}


// DO-WHILE LOOP - runs at least once, then repeats while condition is true
let num = 0;

while (count < 3) {
    console.log(num); // 0, 1, 2
    count++;
}


// DO...WHILE LOOP - runs at least once, then checks condition
let num2 = 5;

do {
  console.log(num2); // 5 (runs once even though condition is false)
  num2++;
} while (num2 < 5);


// FOR...OF LOOP - loops through arrays values
let fruits = ["Apple", "Banana", "Mango"];

for (let fruit of fruits) {
  console.log(fruit); // Apple, Banana, Mango
}
// FOR...IN LOOP - loops through object keys
let person = { name: "Ali", age: 25, city: "Nairobi" };

for (let key in person) {
  console.log(key + ": " + person[key]); // name: Ali, age: 25, city: Nairobi
}


// CONTINUE - skips current iteration, go to next
for (let i = 0; i < 5; i++) {
  if (i === 2) continue; // skip 2
  console.log(i); // 0, 1, 3, 4
}


// NESTED LOOPS - loop inside a loop
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
      console.log(i + "x" + j + "=" + (i * j)); // 1x1=1 1x2=2 1x3=3 2x1=2 2x2=4 2x3=6 3x1=3 3x2=6 3x3=9
    }
    }


    // TRUTHY AND FALSY VALUES
// Falsy: false, 0, "", null, undefined, NaN (these act as false)
// Truthy: everything else (acts as true)

if ("hello" ) {
  console.log("strings are truthy"); // runs because non-empty string is truthy
}

if (0) {
    console.log("this won't run"); // 0 is falsy
}

// COmmon pattern: check if a variable has a value
let name = "";
if (!username) {
  console.log("No username provided"); // runs because "" is falsy
}


// OPTIONAL CHAINING (?.) - safely access nested properties
let user = { name: "Sara", address: { city: "Mombasa" } };

console.log(user.address?.city); // "Mombasa"
console.log(user.phone?.number); // undefined (no error)


// NULLISH COALESCING (??) - fallback for null or undefined
let input = null;
let value = input ?? "default value";
console.log(value); // "default "
 
let zero = 0;
console.log(zero ?? "default"); // 0 (not null or undefined)
console.log(zero || "default"); // (|| treats 0 as falsy)


// CHEAT SHEET
// if / else - conditional branching
// switch - match one value to many cases
// ternary (? :) - short if/else
// for  - loop known number of times
// while - loop while condition is true
// do-while - loop at least once, then while condition is true
// for...of - loop through array values
// for...in - loop through object keys
// break - exit loop early
// continue - skip current iteration
// && || ! - logical operators
// === !== - strict comparison (always use )
// ?. - optional chaining 
// ?? - nullish coalescing 

// EXERCISES

// 1. write an if/else that checks if a number is positive, negative, or zero
// Log the result

// your code here


// 2. use a switch statement to log the season based on a month number
// 12, 1, 2 = Winter | 3, 4, 5 = Spring | 6, 7, 8 = Summer | 9, 10, 11 = Autumn

// your code here:



// 3. use a for loop to log all even numbers from 0 to 20

// your code here:


// 4. use a while loop to find the first number greater than 1 that divides 5 
// Log it

// your code here:


// 5: Use a  ternary to check if a number is divisible by 3.
// Store "Fizz" or "Not Fizz" in a variable and log it

// your code here:



// 6. Loop through this array and log only numbers greater than 10
// let nums = [5, 12, 8, 20, 3, 15, 7];

// your code here:


// 7. FizzBuzz - loop from 1 to 30
// if divisible by 3 and 5, log "FizzBuzz"
// if divisible by 3 only, log "Fizz"
// if divisible by 5 only, log "Buzz"
// otherwise log the number

// your code here:



// 8: Nested loop - create a multiplication table from 1 to 5 
// output: "1x1=1 1x2=2 ... 5x5=25"

// your code here:



// 9: Loop through an array of objects and use optional chaining:
// let users = [
//   { name: "Ali", address: { city: "Nairobi" } },
//   { name: "Sara"},
//   { name: "John", address: { city: "Mombasa" } }
// ];

// Log each user's name and city (use ?. to avoid errors on missing address)

// your code here:



// 10: Password checker - use a while loop: 
// set correctPassword = "js123"
// keep asking (simulating with an array of attempts) until correct
// let attempts = ["hello", "pass", "js123"];
// Loop through attempts, if match found log "Access granted" and break
// If no match, log "wrong password"

// your code here:``