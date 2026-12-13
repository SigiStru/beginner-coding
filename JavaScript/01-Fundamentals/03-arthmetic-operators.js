
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Arithmetic Operators
    Practice exercises
*/

// 01 - Addition

{
    let a = 10;
    let b = 5;

    console.log(a + b); // 15
}

// 02 - Subtraction

{
    let a = 20;
    let b = 8;

    console.log(a - b); // 12
}

// 03 - Multiplication

{
    let a = 6;
    let b = 7;

    console.log(a * b); // 42
}

// 04 - Division

{
    let a = 100;
    let b = 4;

    console.log(a / b); // 25
}

// 05 - Remainder operator

{
    console.log(10 % 3); // 1
    console.log(15 % 5); // 0
    console.log(17 % 2); // 1
}

// 06 - Increment and decrement

{
    let number = 10;

    number++;
    console.log(number); // 11

    number--;
    console.log(number); // 10
}

// 07 - Compound assignment operators

{
    let number = 20;

    number += 10;
    console.log(number); // 30

    number -= 5;
    console.log(number); // 25

    number *= 2;
    console.log(number); // 50

    number /= 5;
    console.log(number); // 10
}

// 08 - Operator precedence

{
    console.log(5 + 3 * 2);   // 11
    console.log((5 + 3) * 2); // 16
}

// 09 - Calculating a product price and discount

{
    let price = 100;
    let quantity = 3;
    let total = price * quantity;
    let discount = total * 0.10;
    let finalPrice = total - discount;

    console.log("Total price: " + total);
    console.log("Discount: " + discount);
    console.log("Final price: " + finalPrice);
}
