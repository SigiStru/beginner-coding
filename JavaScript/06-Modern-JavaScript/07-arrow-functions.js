
// ========================================
// TOPIC: ARROW FUNCTIONS
// DATE: 13.12.2026
// ========================================

// Exercise 01 - Basic Arrow Function

{
    const showMessage = () => {
        return "I am learning Arrow Functions!";
    };

    console.log(showMessage());
}

// Exercise 02 - Arrow Functions with Parameters

{
    const multiplyNumbers = (a, b) => {
        return a * b;
    };

    console.log(multiplyNumbers(5, 4));  // 20
    console.log(multiplyNumbers(6, 7));  // 42
    console.log(multiplyNumbers(10, 8)); // 80
}

// Exercise 03 - Implicit Return

{
    const calculatePrice = (price, quantity) => price * quantity;

    console.log(calculatePrice(10, 3)); // 30
    console.log(calculatePrice(25, 4)); // 100
    console.log(calculatePrice(15, 6)); // 90
}

// Exercise 04 - Arrow Functions with One Parameter

{
    const calculateSquare = number => number * number;

    console.log(calculateSquare(4));  // 16
    console.log(calculateSquare(7));  // 49
    console.log(calculateSquare(10)); // 100
}

// Exercise 05 - Arrow Functions and Boolean Values

{
    const isEven = number => number % 2 === 0;

    console.log(isEven(4));  // true
    console.log(isEven(7));  // false
    console.log(isEven(12)); // true
    console.log(isEven(19)); // false
    console.log(isEven(0));  // true
}

// Exercise 06 - Arrow Functions and Ternary Operator

{
    const checkAge = age => age >= 18 ? "Adult" : "Minor";

    console.log(checkAge(15)); // Minor
    console.log(checkAge(17)); // Minor
    console.log(checkAge(18)); // Adult
    console.log(checkAge(25)); // Adult
    console.log(checkAge(60)); // Adult
}

// Exercise 07 - Arrow Functions Knowledge Check

{
    const functionA = () => 10;

    // A block body without return produces undefined.
    const functionB = number => {
        number * 3;
    };

    const functionC = (a, b) => a + b;

    // Explicit return:
    // const functionD = number => {
    //     return number >= 10;
    // };

    // Equivalent implicit return:
    const functionD = number => number >= 10;

    console.log(functionA());     // 10
    console.log(functionB(5));    // undefined
    console.log(functionC(4, 6)); // 10
    console.log(functionD(8));    // false
}
