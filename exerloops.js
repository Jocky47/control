// 1. write an if/else that checks if a number is positive, negative, or zero
// Log the result
let number =10;
if (number > 0){
    console.log("The number is positive");
}else if (number < 0){
    console.log("The numder is negative");
}else {
    console.log("The number is zero");
}


// 2. use a switch statement to log the season based on a month number
// 12, 1, 2 = Winter | 3, 4, 5 = Spring | 6, 7, 8 = Summer | 9, 10, 11 = Autumn


let month = 4; // change this number (1–12)

switch (month) {
  case 12:
  case 1:
  case 2:
    console.log("Winter");
    break;

  case 3:
  case 4:
  case 5:
    console.log("Spring");
    break;

  case 6:
  case 7:
  case 8:
    console.log("Summer");
    break;

  case 9:
  case 10:
  case 11:
    console.log("Autumn");
    break;

  default:
    console.log("Invalid month number");
}


// 3. use a for loop to log all even numbers from 0 to 20
for (let i = 0; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}


// 4. use a while loop to find the first number greater than 1 that divides 5 
// Log it
let num = 2;

while (num <= 5) {
  if (5 % num === 0) {
    console.log(num);
    break;
  }
  num++;
}



// 5: Use a  ternary to check if a number is divisible by 3.
// Store "Fizz" or "Not Fizz" in a variable and log it
let numba = 9;

let result = (numba % 3 === 0) ? "Fizz" : "Not Fizz";

console.log(result);


// 6. Loop through this array and log only numbers greater than 10
// let nums = [5, 12, 8, 20, 3, 15, 7];
let nums = [5, 12, 8, 20, 3, 15, 7];

for (let i = 0; i < nums.length; i++) {
  if (nums[i] > 10) {
    console.log(nums[i]);
  }
}

// 7. FizzBuzz - loop from 1 to 30
// if divisible by 3 and 5, log "FizzBuzz"
// if divisible by 3 only, log "Fizz"
// if divisible by 5 only, log "Buzz"
// otherwise log the number
for (let i = 1; i <= 30; i++) {

  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");

  } else if (i % 3 === 0) {
    console.log("Fizz");

  } else if (i % 5 === 0) {
    console.log("Buzz");

  } else {
    console.log(i);
  }

}


// 8: Nested loop - create a multiplication table from 1 to 5 
// output: "1x1=1 1x2=2 ... 5x5=25"
for (let i = 1; i <= 5; i++) {
  for (let j = 1; j <= 5; j++) {
    console.log(i + "x" + j + "=" + (i * j));
  }
}


// 9: Loop through an array of objects and use optional chaining:
// let users = [
//   { name: "Ali", address: { city: "Nairobi" } },
//   { name: "Sara"},
//   { name: "John", address: { city: "Mombasa" } }
// ];

// Log each user's name and city (use ?. to avoid errors on missing address)
let users = [
  { name: "Ali", address: { city: "Nairobi" } },
  { name: "Sara" },
  { name: "John", address: { city: "Mombasa" } }
];

for (let user of users) {
  let city = user.address?.city || "City not available";
  console.log(`${user.name} - ${city}`);
}



// 10: Password checker - use a while loop: 
// set correctPassword = "js123"
// keep asking (simulating with an array of attempts) until correct
// let attempts = ["hello", "pass", "js123"];
// Loop through attempts, if match found log "Access granted" and break
// If no match, log "wrong password"
let correctPassword = "js123";
let attempts = ["hello", "pass", "js123"];

let i = 0;

while (i < attempts.length) {
  if (attempts[i] === correctPassword) {
    console.log("Access granted");
    break; // stop the loop when password is correct
  } else {
    console.log("Wrong password");
  }
  i++;
}