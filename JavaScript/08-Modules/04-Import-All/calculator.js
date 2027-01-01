const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => b === 0 ? "Cannot divide by zero!" : a / b;
const square = number => number * number;

export { add, subtract, multiply, divide, square };