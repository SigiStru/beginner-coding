
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Basic Functions
    Practice exercises
*/

// 01 - Creating and calling a function

{
    function showMessage() {
        console.log("JavaScript is fun!");
    }

    showMessage();
    showMessage();
    showMessage();
}

// 02 - Functions and arrays

{
    let fruits = ["Apple", "Banana", "Orange"];

    function showFruits() {
        console.log(fruits);
    }

    showFruits();

    fruits.push("Kiwi");

    showFruits();
}

// 03 - Accessing array elements inside a function

{
    let cars = ["BMW", "Audi", "Mercedes", "Toyota"];

    function showLastCar() {
        console.log(cars[cars.length - 1]);
    }

    showLastCar();
}
