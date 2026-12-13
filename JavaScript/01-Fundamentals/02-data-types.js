
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Data Types
    Practice exercises
*/

// 01 - String

{
    let firstName = "Amir";

    console.log(firstName);
    console.log(typeof firstName);
}

// 02 - Number

{
    let age = 25;
    let price = 19.99;

    console.log(age);
    console.log(typeof age);

    console.log(price);
    console.log(typeof price);
}

// 03 - Boolean

{
    let isStudent = true;
    let isEmployed = false;

    console.log(isStudent);
    console.log(isEmployed);
    console.log(typeof isStudent);
}

// 04 - Undefined

{
    let username;

    console.log(username);
    console.log(typeof username);
}

// 05 - Null

{
    let selectedProduct = null;

    console.log(selectedProduct);
    console.log(typeof selectedProduct);
}

// 06 - Array

{
    let cars = ["Audi", "BMW", "Mercedes"];

    console.log(cars);
    console.log(typeof cars);
    console.log(Array.isArray(cars));
}

// 07 - Object

{
    let student = {
        firstName: "Amir",
        age: 25,
        isStudent: true
    };

    console.log(student);
    console.log(typeof student);
}

// 08 - Dynamic typing

{
    let value = 100;

    console.log(value);
    console.log(typeof value);

    value = "JavaScript";

    console.log(value);
    console.log(typeof value);

    value = true;

    console.log(value);
    console.log(typeof value);
}
