
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Arrays and Nested Arrays
    Practice exercises
*/

// 01 - Accessing array elements

{
    let cars = ["BMW", "Audi", "Mercedes", "Volkswagen"];

    console.log(cars[0]);
    console.log(cars[1]);
    console.log(cars[3]);
}

// 02 - Array length and last element

{
    let fruits = ["Apple", "Banana", "Orange", "Kiwi", "Mango"];

    console.log(fruits.length);
    console.log(fruits[fruits.length - 1]);
    console.log(fruits[0]);
}

// 03 - Arrays and conditional statements

{
    let cars = ["BMW", "Audi", "Mercedes", "Volkswagen"];

    console.log(cars.length);
    console.log(cars[0]);
    console.log(cars[cars.length - 1]);

    if (cars[1] === "Audi") {
        console.log("Audi is in the array");
    }
    else {
        console.log("Audi is not in the array at position 2");
    }
}

// 04 - Checking the last element

{
    let fruits = ["Apple", "Banana", "Orange", "Kiwi"];

    console.log(fruits.length);
    console.log(fruits[1]);
    console.log(fruits[fruits.length - 2]);

    if (fruits[fruits.length - 1] === "Kiwi") {
        console.log("Kiwi is the last fruit");
    }
    else {
        console.log("Kiwi is not the last fruit");
    }
}

// 05 - Nested arrays

{
    let cars = [
        ["BMW", "Audi"],
        ["Mercedes", "Volkswagen"],
        ["Toyota", "Honda"]
    ];

    console.log(cars[0][0]);
    console.log(cars[0][1]);
    console.log(cars[1][0]);
    console.log(cars[2][1]);
    console.log(cars[1][1]);
}

// 06 - Nested array length

{
    let students = [
        ["Amar", "Sara", "Kenan"],
        ["Lejla", "Haris"],
        ["Dino", "Amina", "Ena", "Tarik"]
    ];

    console.log(students.length);
    console.log(students[0].length);
    console.log(students[2].length);
    console.log(students[0][1]);
    console.log(students[1][1]);
    console.log(students[2][3]);
}

// 07 - Employee information

{
    let employees = [
        ["Amir", "Programmer"],
        ["Jasmin", "Designer"],
        ["Adnan", "Manager"]
    ];

    console.log(employees.length);
    console.log(employees[0][0]);
    console.log(employees[1][1]);
    console.log(employees[2][0]);

    if (employees[0][1] === "Programmer") {
        console.log("Amir is a Programmer.");
    }
    else {
        console.log("Amir is not a Programmer.");
    }
}

// 08 - Product information

{
    let product = [
        ["Laptop", 1200],
        ["Mouse", 25],
        ["Keyboard", 75],
        ["Monitor", 300]
    ];

    console.log(product.length);
    console.log(product[0][0]);
    console.log(product[2][1]);
    console.log(product[product.length - 1][0]);

    if (product[0][1] > 1000) {
        console.log("Laptop is expensive");
    }
    else {
        console.log("Laptop is not expensive");
    }
}

// 09 - Product price validation

{
    let products = [
        ["Phone", 700],
        ["Laptop", 1500],
        ["Tablet", 450],
        ["Monitor", 350],
        ["Keyboard", 80]
    ];

    console.log(products.length);
    console.log(products[1][0]);
    console.log(products[3][1]);
    console.log(products[products.length - 1][0]);

    if (products[1][1] > 1000) {
        console.log("Laptop is expensive");
    }
    else {
        console.log("Laptop is not expensive");
    }

    if (products[products.length - 1][1] < 100) {
        console.log("Keyboard is cheap");
    }
    else {
        console.log("Keyboard is not cheap");
    }
}

// 10 - Student grading system

{
    let students = [
        ["Amar", 8],
        ["Sara", 10],
        ["Kenan", 6],
        ["Lejla", 9],
        ["Dino", 5]
    ];

    console.log(students[2][0]);
    console.log(students[1][1]);
    console.log(students[students.length - 1]);

    if (students[0][1] >= 6) {
        console.log("Amar passed");
    }
    else {
        console.log("Amar failed");
    }

    if (students[2][1] > 6) {
        console.log("Kenan has a good grade");
    }
    else {
        console.log("Kenan needs to study");
    }

    if (students[students.length - 1][1] < 6) {
        console.log("Dino failed");
    }
    else {
        console.log("Dino passed");
    }
}

// 11 - Combining strings and arrays

{
    let user = "Belmin";

    let colors = ["Red", "Blue", "Green", "Black", "White"];

    console.log(user.length);
    console.log(user[0]);
    console.log(user[user.length - 1]);
    console.log(colors.length);
    console.log(colors[2]);
    console.log(colors[colors.length - 1]);

    if (user.length >= 6) {
        console.log("Username is long");
    }
    else {
        console.log("User name is short");
    }

    if (colors[0] === "Red") {
        console.log("First color is Red");
    }
    else {
        console.log("First color is not Red");
    }
}

// 12 - Combined array exercise

{
    let user = "JavaScript";

    let cars = ["BMW", "Audi", "Mercedes", "Toyota", "Volkswagen"];

    let employees = [
        ["Amir", "Programmer", 1500],
        ["Sara", "Designer", 1200],
        ["Kenan", "Manager", 2000],
        ["Lejla", "Tester", 1300]
    ];

    console.log(user.length);
    console.log(user[user.length - 1]);
    console.log(cars[3]);
    console.log(cars[cars.length - 1]);
    console.log(employees[1][0]);
    console.log(employees[2][1]);
    console.log(employees[0][2]);

    if (employees[2][2] > 1500) {
        console.log("Kenan has a high salary ");
    }
    else {
        console.log("Kenan has a normal salary");
    }

    if (cars[cars.length - 1] === "Volkswagen") {
        console.log("Last car is Volkswagen");
    }
    else {
        console.log("Last car is not Volkswagen");
    }
}

// 13 - Modifying array elements

{
    var ourArray = [12, 24, 36];

    ourArray[0] = 5;

    console.log(ourArray);
}

{
    var ourCars = ["BMW", "Audi", "Toyota", "Cadillac"];

    ourCars[2] = "Mercedes";

    console.log(ourCars);
}

// 14 - Modifying nested array elements

{
    var fruits = [
        ["Orange", "Kiwi"],
        ["Apple", "Mango"],
        ["Bannana", "Pear"],
        ["Tomato", "Mellon"]
    ];

    fruits[3][0] = "Peach";

    console.log(fruits);
}
