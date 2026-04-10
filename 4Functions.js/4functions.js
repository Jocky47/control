//WHAT IS A FUNCTION? - A reusable block of code that performs a task.

//FUNCTION DECLARATION
function greet() {
    console.log("Hello!");
}

greet(); // calling the function




//FUNCTION WITH PARAMETERS - placeholders for values
function greetPerson(name){
    console.log("Hello," + name + "!");
}

greetPerson("Ali");
greetPerson("sara");



//multiple parameters
function add(a, b ){
    console.log(a+b);
}

add(5 , 3); // 8
add(10,20);// 30


//RETURN VALUES - sends a value back from the function
function multiply(a,b){
    return a * b;
}

let result = multiply(4 , 5);
console.log(result); // 20



//without return, function gives undefined
function noReturn(){
    let x = 10;
}
console.log(noReturn()) // undefined



//DEFAULT PARAMETERS - set a fallback value
function greetUser(name = "Guest"){
    console.log("welcome," + name);
}

greetUser("John");//"welcome, John"
greetUser();//"welcome, Guest"



//FUNCTION EXPRESSION  - storing a function in a variable
let subtract = function(a, b) {
    return a - b;
};
console.log(subtract(10 , 4));// 6


// declarations are hoisted (can call before defined), expressions are Not
sayHi();// works (hoisted)

function sayHi(){
    console.log("Hi");
}


//sayBye(); // ERROR(not hoisted)
let sayBye = function(){
    console.log("Bye!");
};
sayBye();// works here



//ARROW FUNCTIONS (ES6) - shorter syntax

// arrrow
let addArrow = (a,b ) => {
    return a + b;

};


// short arrow - one line, skip {} and return
let addShortArrow = (a,b) => a + b;
console.log(addReegular(3,7)); // 10


// one parameter, can skip ()/
let double = n => n * 2;
console.log(double(5));//10

// no parameters - need empty ()
let sayHello = () => console.log("Hello");
console.log(sayHello());



//CALLBACK FUNCTIONS -passing a function as argument
function processNumber(num, callback){
    let result = callback(num);
    console.log("Result:" + result);
}

processNumber(5, function(n){
    return n*n;
}); //"Result: 25"

processNumber(5, n => n * 3); // "Result: 15"

// real example: forEach users a callback
let numbers = [1,2,3,4,5];
numbers.forEach(num => console.log(num *2));




//SCOPE - where variables can be accessed

// globle scope - accessible everywhere
let globleVar = "I am globle";

function testScope(){
    // local scope - only inside this function
    let localVar = "I am local";
    console.log(globleVar);// works
    console.log(localVar);// works
}

testScope();
console.log(globleVar);//works
console.log(localVar);//ERROR - not accessible outside


// block scope - let and const inside {}
if (true) {
    let blockVar = "I am block scoped";

}

// console.log(blockVar);//ERROR - not accessible outside


//CLOSURE - function that remembers outer variables
function counter(){
    let count = 0;
    return function(){
        count++;
        return count;

    }
}

let myCounter = counter();
console.log(myCounter());//1
console.log(myCounter());//2
console.log(myCounter());//3


//REST PARAMETERS (...) - accept any number of arguments
function sum(...nums){
    let total = 0;
    for (let n of nums){
        total += n;
    }
    return total;
} 

console.log(sum(1,2));  //3
console.log(sum(1,2,3,4,5));  //15


//HIGHER ORDER FUNCTIONS - take or return other functions

//map  - transfers each item , returns new array
let nums = [1,2,3];
let doubled = nums2.map(n => n* 2);
console.log(doubled);//[2,4,6,8]


// filter - keeps items that pass a test
let ages = [15, 22,13,30,18];
let adults = ages.filter(age => age>= 18);
console.log(adults);//[22,30,18]


//reduce - reduces array to a single value
let prices = [100,200,300];
let totalprice  = prices.reduce((total,price) => total + price,0);
console.log(totalprice);//600



//LIFE - immediantely invoked , runs when difined
(function(){
    console.log("I run immediantely! ");
})();

(()=> {
    console.log("Array LIFE !");
});




//RECURSION - a function that calls itself
function factorial(n) {
    if ( n <=1)return 1; //base case (stop condition)
    return n * factorial(n-1);

}
console.log(factorial(5));//120(5*4*3*2*1)

function countdown(n){
    if(n <= 0){
        console.log("Done!");
        return;

    }
    console.log(n);
    countdown(n-1);
}

countdown(3);//3,2,1  Done!




//CHEAT SHEET
//function name(){}
//let f = () =>{}
//return
//defaultParams
//rest Params
//callback
//closure
//.map()
//.filter()
//.reduce()
//LIFE
//recursion


//Exercises


// 1: Create a function "square" that takes a number and returns  its square
// log square(4) and square(7)

// your code here:


// 2: Create a function "fullName" that takes firstName and lastName
// Returns them joined with a space. log fullName("John", "Deo")

// your code here:


// 3:  Create a function "power" params: base and exponent(default 2)
// Returns base raised to the exponent. log power(3) and power(3,3)

// your code here:



// 4: Rewrite as arrow functions  (shortest form):
// a) function triple(n){return n * 3;}
// b) function isEven(n){return n % 2 ===0;}
// c) function hello(){ return "Hello World";}

// your code here:



// 5:  Create a function "operate" that takes two numbers and a callback
// Returns the result of the callback with the two numbers
// Test with add, subtract, and multiply callbacks

// your code here:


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

// your code here:


// 7: create a function "makeGreeter" that takes a greeting (like "Hello")
   // Return a functionthat takes a name and logs: greeting + name 
   // Example: let hiGreeter = makeGreeter("Hi"); hiGreeter("Ali"); // "Hi , Ali"


    // your code here:




   // 8: create a recurive function "sumTo" that takes a number n
    // Returns the sum of all numbers form 1 to n. sumTo(5)=15
     
      // your code here:



     // 9: create a function "average" that takes any number of arguments
     // Return their average. log average(10,20, 30) and average(5, 15)


      // your code here:


    
     // 10: create a mini calculator object with:
     // - history array that stores past calculations 
     // - operate method that takes num1, num2, and a callback
     // - runs the callback, pushes results to history array
     // Test with add, subtract, multiply and log the history

      // your code here: