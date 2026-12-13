
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Return Values
    Practice exercises
*/

// 01 - Returning the product of two numbers

{
    function multiplyNumbers(a, b) {
        return a * b;
    }

    console.log(multiplyNumbers(6, 7));
}

// 02 - Returning the sum of two numbers

{
    function addNumbers(a, b) {
        return a + b;
    }

    console.log(addNumbers(15, 25));
}

// 03 - Storing a returned value

{
    function calculateSquare(number) {
        return number * number;
    }

    let result = calculateSquare(5);

    console.log(result);
}

// 04 - Using a returned value in calculations

{
    function calculateTotal(price, quantity) {
        return price * quantity;
    }

    let total = calculateTotal(12, 4);

    console.log(total + 10);
}

// 05 - Performing operations on returned values

{
    function checkNumber(number) {
        return number * 3;
    }

    let result1 = checkNumber(8);

    console.log(result1);
    console.log(result1 - 5);
}

// 06 - Calculating a discount

{
    function calculateDiscount(price) {
        return price * 0.10;
    }

    let discount = calculateDiscount(200);

    console.log(discount);
    console.log("Nova cijena je: " + (200 - discount));
}

// 07 - Reusing a returned value

{
    function calculateResult(number) {
        return number * 4;
    }

    let result2 = calculateResult(6);

    console.log(result2);
    console.log(result2 + 10);
    console.log(result2 * 2);
}
