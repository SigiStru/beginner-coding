
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Accessing Object Properties
    Practice exercises
*/

// 01 - Dot notation and dynamic property access

{
    let student = {
        firstName: "Amir",
        lastName: "Hodzic",
        age: 22,
        city: "Sarajevo",
        isStudent: true
    };

    // Dot notation

    console.log(student.firstName);
    console.log(student.lastName);
    console.log(student.city);
    console.log(student.isStudent);

    // Dynamic property access

    const property1 = "firstName";
    const property2 = "city";

    console.log(student[property1]);
    console.log(student[property2]);
}

// 02 - Accessing properties using variables

{
    let car = {
        brand: "Audi",
        model: "A5",
        year: 2015,
        color: "Black"
    };

    let selectedProperty = "brand";
    console.log(car[selectedProperty]);

    selectedProperty = "model";
    console.log(car[selectedProperty]);

    selectedProperty = "year";
    console.log(car[selectedProperty]);

    selectedProperty = "color";
    console.log(car[selectedProperty]);
}

// 03 - Combining different access methods

{
    let laptop = {
        brand: "Lenovo",
        model: "ThinkPad",
        price: 1200,
        isAvailable: true
    };

    // Dot notation

    console.log(laptop.brand);

    // Bracket notation

    console.log(laptop["model"]);

    // Dynamic property access

    const selectedProperty = "price";
    console.log(laptop[selectedProperty]);
}
