
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Iterating Through Arrays
    Practice exercises
*/

// 01 - Iterating through an entire array

{
    let cars = ["Audi", "BMW", "Mercedes", "Toyota", "Volkswagen"];

    for (let i = 0; i < cars.length; i++) {
        console.log(cars[i]);
    }
}

// 02 - Iterating from a specific index

{
    let cars = ["Audi", "BMW", "Mercedes", "Toyota", "Volkswagen"];

    for (let i = 2; i < cars.length; i++) {
        console.log(cars[i]);
    }
}

// 03 - Calculating the sum and counting elements

{
    let number = [5, 10, 15, 20, 25, 30, 35, 40];
    let totalSum = 0;
    let count = 0;

    for (let i = 0; i < number.length; i++) {
        console.log(number[i]);
        totalSum += number[i];
        count++;
    }

    console.log("Ukupna suma je: " + totalSum);
    console.log("Niz ima: " + count + " elemenata");
}

// 04 - Filtering numbers greater than 20

{
    let number = [5, 10, 15, 20, 25, 30, 35, 40];
    let totalSum = 0;
    let count = 0;

    for (let i = 0; i < number.length; i++) {
        if (number[i] > 20) {
            console.log(number[i]);
            totalSum += number[i];
            count++;
        }
    }

    console.log(totalSum);
    console.log(count);
}

// 05 - Calculating the sum and count of even numbers

{
    let number = [5, 10, 15, 20, 25, 30, 35, 40];
    let evenSum = 0;
    let evenCounter = 0;

    for (let i = 0; i < number.length; i++) {
        if (number[i] % 2 === 0) {
            console.log(number[i]);
            evenSum += number[i];
            evenCounter++;
        }
    }

    console.log(evenCounter);
    console.log(evenSum);
}
