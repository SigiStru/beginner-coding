
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Const Keyword
    Practice exercises
*/

// 01 - Declaring a constant

{
    const number = 10;

    console.log(number); // 10
}

// 02 - Constants must be initialized

{
    // const number; // SyntaxError

    const number = 20;

    console.log(number); // 20
}

// 03 - Reassignment is not allowed

{
    const age = 25;

    // age = 30; // TypeError

    console.log(age); // 25
}

// 04 - Modifying array elements

{
    const cars = ["Audi", "BMW", "Mercedes"];

    cars[0] = "Toyota";

    console.log(cars);
}

// 05 - Using array methods with const

{
    const cars = ["Audi", "BMW", "Mercedes"];

    cars.push("Toyota");
    console.log(cars);

    cars.pop();
    console.log(cars);

    cars.shift();
    console.log(cars);

    cars.unshift("Volkswagen");
    console.log(cars);
}

// 06 - Reassigning an entire array is not allowed

{
    const cars = ["Audi", "BMW", "Mercedes"];

    // cars = ["Toyota", "Volkswagen"]; // TypeError

    console.log(cars);
}

// 07 - Modifying object properties

{
    const car = {
        brand: "Audi",
        model: "A5",
        year: 2015
    };

    car.year = 2020;
    car.color = "Black";

    console.log(car);
}

// 08 - Block scope with const

{
    const number = 10;

    {
        const number = 20;

        console.log(number); // 20
    }

    console.log(number); // 10
}
