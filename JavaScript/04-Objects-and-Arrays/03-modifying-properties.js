
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Modifying Object Properties
    Practice exercises
*/

// 01 - Modifying car properties

{
    let car = {
        brand: "Audi",
        model: "A5",
        year: 2015,
        color: "Black"
    };

    // Updating existing properties

    car.color = "White";
    car.year = 2020;

    console.log(car);

    // Adding new properties

    car.mileage = 85000;
    car.transmission = "Automatic";

    console.log(car);

    // Deleting properties

    delete car.mileage;
    delete car["transmission"];

    console.log(car);

    // Accessing a deleted property

    console.log(car.mileage);
}

// 02 - Modifying laptop properties

{
    let laptop = {
        brand: "Lenovo",
        model: "ThinkPad",
        price: 1200,
        isAvailable: true
    };

    // Updating an existing property

    laptop.price = 1000;

    // Adding a new property

    laptop.color = "Black";

    // Deleting a property

    delete laptop.isAvailable;

    console.log(laptop);
}
