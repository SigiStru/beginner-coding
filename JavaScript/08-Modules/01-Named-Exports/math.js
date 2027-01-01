export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export const multiply = (a, b) => a * b;
/*export const divide = (a, b) => {
    if (b === 0) {
        return "Cannot divide by zero!";
    }

    return a / b;
};*/

export const divide = (a, b) => b === 0 ? "Cannot divide by zero" : a / b;