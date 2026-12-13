
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Variables
    Practice exercises
*/

// 01 - Declaring variables

{
    let firstName = "Amir";
    let age = 25;
    let city = "Bihac";

    console.log(firstName);
    console.log(age);
    console.log(city);
}

// 02 - Declaring a variable without a value

{
    let number;

    console.log(number); // undefined

    number = 10;

    console.log(number); // 10
}

// 03 - Reassigning variable values

{
    let score = 50;

    console.log(score);

    score = 75;

    console.log(score);

    score = 100;

    console.log(score);
}

// 04 - Assigning a variable to another variable

{
    let a = 10;
    let b = a;

    console.log(a);
    console.log(b);
}

// 05 - Using descriptive variable names

{
    let productName = "Laptop";
    let productPrice = 1200;
    let productQuantity = 2;

    console.log(productName);
    console.log(productPrice);
    console.log(productQuantity);
}
