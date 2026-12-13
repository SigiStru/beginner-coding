
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Nested Objects
    Practice exercises
*/

// 01 - Car object with nested owner object

{
    let car = {
        brand: "Audi",
        model: "A5",
        year: 2015,
        owner: {
            firstName: "Belmin",
            city: "Sarajevo",
            age: 25
        }
    };

    // Accessing object properties

    console.log(car.brand);

    // Accessing nested object properties

    console.log(car.owner.firstName);
    console.log(car.owner.city);

    // Updating a nested property

    car.owner.city = "Bihać";

    // Adding a new nested property

    car.owner.country = "Bosnia and Herzegovina";

    // Displaying the updated object

    console.log(car);
}
