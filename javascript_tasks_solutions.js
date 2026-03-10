// ============================================================
// JavaScript Practice Tasks - Complete Solutions (40 Questions)
// ============================================================


// ============================================================
// SECTION 1 – Functions (Tasks 1–6)
// ============================================================

// 1. greetUser(name)
function greetUser(name) {
  console.log(`Welcome to Stackly, ${name}`);
}
greetUser("Alice"); // Welcome to Stackly, Alice

// 2. calculateSalary(basic, bonus)
function calculateSalary(basic, bonus) {
  return basic + bonus;
}
console.log("Total Salary:", calculateSalary(30000, 5000)); // 35000

// 3. checkEvenOdd(num)
function checkEvenOdd(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}
console.log(checkEvenOdd(4));  // Even
console.log(checkEvenOdd(7));  // Odd

// 4. findMax(a, b, c)
function findMax(a, b, c) {
  return Math.max(a, b, c);
}
console.log("Max:", findMax(10, 45, 30)); // 45

// 5. calculateGST(price)
function calculateGST(price) {
  return price + price * 0.18;
}
console.log("Price with GST:", calculateGST(1000)); // 1180

// 6. login(username, password)
function login(username, password) {
  if (username === "admin" && password === "1234") {
    return "Login successful";
  } else {
    return "Invalid credentials";
  }
}
console.log(login("admin", "1234"));  // Login successful
console.log(login("user", "0000"));   // Invalid credentials


// ============================================================
// SECTION 2 – Default Parameters (Tasks 7–9)
// ============================================================

// 7. createEmployee with default role
function createEmployee(name, role = "Trainee") {
  console.log(`Employee: ${name}, Role: ${role}`);
}
createEmployee("kumar");            // Role: Trainee
createEmployee("Saran", "Manager"); // Role: Manager

// 8. calculateDiscount with default discount
function calculateDiscount(price, discount = 10) {
  const discountAmount = (price * discount) / 100;
  return price - discountAmount;
}
console.log("After Discount:", calculateDiscount(500));      // 450 (10% off)
console.log("After Discount:", calculateDiscount(500, 20));  // 400 (20% off)

// 9. orderFood with default quantity
function orderFood(item, quantity = 1) {
  console.log(`Ordered ${quantity} x ${item}`);
}
orderFood("Pizza");       // Ordered 1 x Pizza
orderFood("Burger", 3);   // Ordered 3 x Burger


// ============================================================
// SECTION 3 – Scope (Tasks 10–12)
// ============================================================

// 10. Global variable accessed inside a function
let company = "Stackly";
function showCompany() {
  console.log("Company:", company); // Accesses global variable
}
showCompany(); // Stackly

// 11. var, let, const scope behavior inside a block
if (true) {
  var varVariable = "I am var";       // function/global scoped
  let letVariable = "I am let";       // block scoped
  const constVariable = "I am const"; // block scoped
  console.log(varVariable);    // accessible
  console.log(letVariable);    // accessible
  console.log(constVariable);  // accessible
}
console.log(varVariable);  // accessible outside block (var is not block-scoped)
// console.log(letVariable);    // ReferenceError: not accessible outside block
// console.log(constVariable);  // ReferenceError: not accessible outside block

// 12. Variable inside function not accessible outside
function secretFunction() {
  let secret = "hidden value";
  console.log("Inside function:", secret);
}
secretFunction();
// console.log(secret); // ReferenceError: secret is not defined


// ============================================================
// SECTION 4 – Hoisting (Tasks 13–15)
// ============================================================

// 13. var hoisting - prints undefined (not an error)
console.log(hoistedVar); // undefined (var is hoisted but not initialized)
var hoistedVar = "Hello";
console.log(hoistedVar); // Hello

// 14. let hoisting - results in ReferenceError
// console.log(hoistedLet); // ReferenceError: Cannot access 'hoistedLet' before initialization
let hoistedLet = "Hello Let";

// 15. Function declaration can be called before it is defined
sayHello(); // Works! → Hello from hoisted function
function sayHello() {
  console.log("Hello from hoisted function");
}


// ============================================================
// SECTION 5 – Function Types (Tasks 16–18)
// ============================================================

// 16. Named function
function namedFunction() {
  console.log("Named Function Example");
}
namedFunction();

// 17. Anonymous function stored in a variable
const multiply = function (a, b) {
  return a * b;
};
console.log("Multiply:", multiply(4, 5)); // 20

// 18. Arrow function
const squareArrow = (num) => num * num;
console.log("Square:", squareArrow(6)); // 36


// ============================================================
// SECTION 6 – Callback & Higher Order Functions (Tasks 19–22)
// ============================================================

// 19. processData with a callback
function processData(callback) {
  console.log("Processing data...");
  callback();
}
processData(() => console.log("Data processed!"));

// 20. calculate(a, b, operation) with callback
function calculate(a, b, operation) {
  return operation(a, b);
}
const addOp = (a, b) => a + b;
const subOp = (a, b) => a - b;
console.log("Add:", calculate(10, 5, addOp));  // 15
console.log("Sub:", calculate(10, 5, subOp));  // 5

// 21. Callback that prints 'Task Completed' after a calculation
function doCalculation(a, b, callback) {
  let result = a * b;
  console.log("Result:", result);
  callback();
}
doCalculation(4, 5, () => console.log("Task Completed"));

// 22. Function that accepts a callback and prints user data
function getUserData(callback) {
  const user = { name: "pradeep", role: "Developer" };
  callback(user);
}
getUserData((user) => console.log(`User: ${user.name}, Role: ${user.role}`));


// ============================================================
// SECTION 7 – Currying (Tasks 23–24)
// ============================================================

// 23. Curried add(a)(b)(c)
function curriedAdd(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}
console.log("Curried Add:", curriedAdd(1)(2)(3)); // 6

// 24. Curried multiply(a)(b)(c)
function curriedMultiply(a) {
  return function (b) {
    return function (c) {
      return a * b * c;
    };
  };
}
console.log("Curried Multiply:", curriedMultiply(2)(3)(4)); // 24


// ============================================================
// SECTION 8 – IIFE (Tasks 25–26)
// ============================================================

// 25. IIFE that prints 'Website Loaded'
(function () {
  console.log("Website Loaded");
})();

// 26. IIFE that calculates discounted price
(function () {
  const price = 1000;
  const discount = 15; // 15%
  const discountedPrice = price - (price * discount) / 100;
  console.log("Discounted Price:", discountedPrice); // 850
})();


// ============================================================
// SECTION 9 – Generator Functions (Tasks 27–28)
// ============================================================

// 27. Generator that yields 3 random discount coupons
function* discountCoupons() {
  yield "SAVE10";
  yield "FLAT20OFF";
  yield "WELCOME30";
}
const coupons = discountCoupons();
console.log(coupons.next().value); // SAVE10
console.log(coupons.next().value); // FLAT20OFF
console.log(coupons.next().value); // WELCOME30

// 28. Generator that yields 3 motivational messages
function* motivationalMessages() {
  yield "Keep coding, keep growing!";
  yield "Every bug fixed makes you stronger.";
  yield "You are one commit away from greatness.";
}
const messages = motivationalMessages();
console.log(messages.next().value);
console.log(messages.next().value);
console.log(messages.next().value);


// ============================================================
// SECTION 10 – Spread Operator (Tasks 29–31)
// ============================================================

// 29. Merge two arrays using spread
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const merged = [...arr1, ...arr2];
console.log("Merged Array:", merged); // [1, 2, 3, 4, 5, 6]

// 30. Clone an array using spread
const original = [10, 20, 30];
const cloned = [...original];
console.log("Cloned Array:", cloned); // [10, 20, 30]

// 31. Merge two objects using spread
const obj1 = { name: "John" };
const obj2 = { role: "Developer" };
const mergedObj = { ...obj1, ...obj2 };
console.log("Merged Object:", mergedObj); // { name: 'John', role: 'Developer' }


// ============================================================
// SECTION 11 – Rest Operator (Tasks 32–34)
// ============================================================

// 32. sumAll(...numbers)
function sumAll(...numbers) {
  return numbers.reduce((acc, num) => acc + num, 0);
}
console.log("Sum:", sumAll(1, 2, 3, 4, 5)); // 15

// 33. Print first argument and rest separately
function firstAndRest(first, ...rest) {
  console.log("First:", first);
  console.log("Rest:", rest);
}
firstAndRest("Alice", "Bob", "Charlie", "Dave");

// 34. Total bill from multiple product prices
function totalBill(...prices) {
  return prices.reduce((acc, price) => acc + price, 0);
}
console.log("Total Bill:", totalBill(200, 450, 150, 300)); // 1100


// ============================================================
// SECTION 12 – Destructuring (Tasks 35–38)
// ============================================================

// 35. Destructure array
const [p, q, r, s] = [10, 20, 30, 40];
console.log(p, q, r, s); // 10 20 30 40

// 36. Destructure object
const { name, role, salary } = { name: "saran", role: "Developer", salary: 40000 };
console.log(name, role, salary); // Naveen Developer 40000

// 37. Extract first and last element from array
const arr = [1, 2, 3, 4, 5];
const [first, , , , last] = arr;
console.log("First:", first, "Last:", last); // First: 1 Last: 5

// 38. Destructure nested array
const [x, y, [z, w]] = [1, 2, [3, 4]];
console.log(x, y, z, w); // 1 2 3 4


// ============================================================
// SECTION 13 – Array Manipulation (Tasks 39–40)
// ============================================================

// 39. push, pop, shift, unshift
let myArray = [1, 2, 3, 4, 5];
myArray.push(6);              // Add to end → [1,2,3,4,5,6]
console.log("After push:", myArray);
myArray.pop();                // Remove from end → [1,2,3,4,5]
console.log("After pop:", myArray);
myArray.shift();              // Remove from start → [2,3,4,5]
console.log("After shift:", myArray);
myArray.unshift(0);           // Add to start → [0,2,3,4,5]
console.log("After unshift:", myArray);

// 40. splice() to replace 40,50 with 4,5
let spliceArray = [1, 2, 3, 40, 50, 6];
spliceArray.splice(3, 2, 4, 5); // At index 3, remove 2 items, insert 4 and 5
console.log("After splice:", spliceArray); // [1, 2, 3, 4, 5, 6]
