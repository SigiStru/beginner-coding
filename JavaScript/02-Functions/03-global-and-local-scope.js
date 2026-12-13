
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Global and Local Scope
    Practice exercises
*/

// 01 - Accessing a global variable

{
    let name = "Belmin";

    function showName() {
        console.log(name);
    }

    showName();
    console.log(name);
}

// 02 - Modifying a global variable

{
    let number = 20;

    function doubleNumber() {
        number = number * 2;
    }

    console.log(number); // 20
    doubleNumber();
    console.log(number); // 40
}

// 03 - Modifying a global array

{
    let cars = ["BMW", "Audi", "Mercedes"];

    function addCar() {
        cars.push("Toyota");
    }

    console.log(cars);
    addCar();
    console.log(cars);
    console.log(cars.length);
}

// 04 - Local scope

{
    function showCars() {
        let car = "BMW";
        console.log(car);
    }

    showCars();

    // console.log(car);
    // ReferenceError: car is not defined.
    // The variable is only accessible inside the function.
}

// 05 - Global vs local scope

{
    let city = "Bihać";

    function showCity() {
        let city = "Sarajevo";
        console.log(city);
    }

    showCity();        // Sarajevo
    console.log(city); // Bihać
}

// 06 - Variable shadowing with numbers

{
    let number = 100;

    function showNumber() {
        let number = 500;
        console.log(number);
    }

    showNumber();        // 500
    console.log(number); // 100
}

// 07 - Variable shadowing with strings

{
    let name = "Belmin";

    function greet() {
        let name = "Amila";
        console.log("Hello" + name);
    }

    greet();
    console.log("Hello" + name);
}
