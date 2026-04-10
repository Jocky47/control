// 1: Create a function "square" that takes a number and returns  its square
// log square(4) and square(7)

// Create function square
function square(num) {
    return num * num;
}

// Log results
console.log(square(4));
console.log(square(7));




// 2: Create a function "fullName" that takes firstName and lastName
// Returns them joined with a space. log fullName("John", "Deo")

// Create function fullName
function fullName(firstName, lastName) {
    return firstName + " " + lastName;
}

// Log result
console.log(fullName("John", "Deo"));



// 3:  Create a function "power" params: base and exponent(default 2)
// Returns base raised to the exponent. log power(3) and power(3,3)

// Create function power with default exponent = 2
function power(base, exponent = 2) {
    return base ** exponent;
}

// Log results
console.log(power(3));
console.log(power(3, 3));



// 4: Rewrite as arrow functions  (shortest form):
// a) function triple(n){return n * 3;}
// b) function isEven(n){return n % 2 ===0;}
// c) function hello(){ return "Hello World";}

// a)
const triple = n => n * 3;

// b)
const isEven = n => n % 2 === 0;

// c)
const hello = () => "Hello World";




// 5:  Create a function "operate" that takes two numbers and a callback
// Returns the result of the callback with the two numbers
// Test with add, subtract, and multiply callbacks

// Callback functions
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;

// operate function
function operate(num1, num2, callback) {
    return callback(num1, num2);
}

// Tests
console.log(operate(5, 3, add));
console.log(operate(5, 3, subtract));
console.log(operate(5, 3, multiply));




// 6: Given this array:
let products = [
    {name: "Phone", price: 45000},
    {name: "Charger",price: 1500},
    {name: "Laptop",price: 85000},
    {name:"Mouse" , price: 2000},
    {name:"Monitor", price:35000},
];
// a)Use .map( )to get an array of just teh product names
// b)Use .filter() to get products with price > 10000
// c)Use .reduce( ) to get the total price of all products


// a) Get product names
let productNames = products.map(product => product.name);
console.log(productNames);

// b) Products with price > 10000
let expensiveProducts = products.filter(product => product.price > 10000);
console.log(expensiveProducts);

// c) Total price of all products
let totalPrice = products.reduce((total, product) => total + product.price, 0);
console.log(totalPrice);




// 7: create a function "makeGreeter" that takes a greeting (like "Hello")
   // Return a functionthat takes a name and logs: greeting + name 
   // Example: let hiGreeter = makeGreeter("Hi"); hiGreeter("Ali"); // "Hi , Ali"

   function makeGreeter(greeting) {
    return function(name) {
        console.log(greeting + ", " + name);
    };
}

// Example
let hiGreeter = makeGreeter("Hi");
hiGreeter("Ali");





   // 8: create a recurive function "sumTo" that takes a number n
    // Returns the sum of all numbers form 1 to n. sumTo(5)=15
     

    // Recursive function
function sumTo(n) {
    if (n === 1) {
        return 1;
    }
    return n + sumTo(n - 1);
}

// Test
console.log(sumTo(5));





     // 9: create a function "average" that takes any number of arguments
     // Return their average. log average(10,20, 30) and average(5, 15)


     // Function that takes any number of arguments
function average(...numbers) {
    let total = numbers.reduce((sum, num) => sum + num, 0);
    return total / numbers.length;
}

// Tests
console.log(average(10, 20, 30));
console.log(average(5, 15));





// 10: create a mini calculator object with:
     // - history array that stores past calculations 
     // - operate method that takes num1, num2, and a callback
     // - runs the callback, pushes results to history array
     // Test with add, subtract, multiply and log the history

     // Callback functions
const ad = (a, b) => a + b;
const subtrat = (a, b) => a - b;
const multply = (a, b) => a * b;

// Calculator object
const calculator = {
    history: [],

    operate(num1, num2, callback) {
        const result = callback(num1, num2);
        this.history.push(result);
        return result;
    }
};

// Tests
calculator.operate(10, 5, add);
calculator.operate(10, 5, subtract);
calculator.operate(10, 5, multiply);

// Log history
console.log(calculator.history);