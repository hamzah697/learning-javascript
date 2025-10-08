//  AND Operator (&&) — Exercises

// Exercise 1: Age & License Check
let age = 20;
let hasLicense = true;
console.log("Can drive:", age >= 18 && hasLicense); 

// Exercise 2: Both Conditions False
let isStudent = false;
let hasID = false;
console.log("Student with ID:", isStudent && hasID); 

// Exercise 3: One Condition False
let isAdult = true;
let hasTicket = false;
console.log("Can enter cinema:", isAdult && hasTicket); 

// Exercise 4: Combined Numbers
let num1 = 10;
let num2 = 20;
console.log("Both greater than 5:", num1 > 5 && num2 > 5); 

// Exercise 5: Nested with if
let loggedIn = true;
let isAdmin = false;
if (loggedIn && isAdmin) {
  console.log("Welcome Admin");
} else {
  console.log("Access Denied");
}




let isWeekend = true;
let isHoliday = false;
console.log("Day off:", isWeekend || isHoliday); 

let hasVoucher = true;
let hasCoupon = false;
console.log("Discount Available:", hasVoucher || hasCoupon); 


let isRainy = false;
let isSnowy = false;
console.log("Bad Weather:", isRainy || isSnowy);


let emailValid = false;
let phoneValid = true;
console.log("User valid:", emailValid || phoneValid); 

let lightOn = true;
console.log("Light Off:", !lightOn); 


let isLoggedIn = false;
if (!isLoggedIn) {
  console.log("Please log in first");
} else {
  console.log("Welcome back");
}