import * as calculator from "./calculator.js";

const calculate = (operation, a, b) => {
    const selectedFunction = calculator[operation];
    
    if(typeof selectedFunction !== "function") {
        return "Invalid operation!";
    }
    
    return selectedFunction(a, b);
};

console.log(calculate("add", 10, 5));       // 15
console.log(calculate("subtract", 20, 8));  // 12
console.log(calculate("multiply", 6, 7));   // 42
console.log(calculate("divide", 100, 5));   // 20
console.log(calculate("divide", 100, 0));   // Cannot divide by zero!
console.log(calculate("square", 8));        // 64

console.log(calculate("power", 5, 2));      // Invalid operation!

