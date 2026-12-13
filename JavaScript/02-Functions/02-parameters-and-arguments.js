
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Parameters and Arguments
    Practice exercises
*/

// 01 - Function with a name parameter

{
    function greet(name) {
        console.log("Hello " + name);
    }

    greet("Belmin");
    greet("Amila");
    greet("Zineta");
}

// 02 - Function with an age parameter

{
    function showAge(age) {
        console.log("I am " + age + " years old");
    }

    showAge(24);
    showAge(32);
    showAge(18);
}

// 03 - Function with two parameters

{
    function addNumbers(a, b) {
        console.log(a + b);
    }

    addNumbers(5, 8);
    addNumbers(2, 10);
    addNumbers(15, 13);
}

// 04 - Favorite car

{
    function showCar(car) {
        console.log("My favorite car is " + car);
    }

    showCar("Audi");
    showCar("Mercedes");
    showCar("Aston Martin");
}

// 05 - Calculating the total price

{
    function calculatePrice(price, quantity) {
        console.log("Ukupna cijena je: " + (price * quantity));
    }

    calculatePrice(5, 3);
    calculatePrice(12, 4);
    calculatePrice(7, 6);
}
