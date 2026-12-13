
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: While Loops
    Practice exercises
*/

// 01 - Checking even and odd numbers

{
    let number = 1;

    while (number <= 20) {
        if (number % 2 === 0) {
            console.log(number);
        }
        else {
            console.log("This number is not even number");
        }

        number++;
    }
}

// 02 - Divisibility analysis

{
    let number = 1;
    let divisibleCount = 0;
    let notDivisibleCount = 0;

    while (number <= 30) {
        if (number % 3 === 0) {
            console.log("Number is divisible by 3: " + number);
            divisibleCount++;
        }
        else {
            console.log("Number is not divisible by 3: " + number);
            notDivisibleCount++;
        }

        number++;
    }

    console.log(divisibleCount);
    console.log(notDivisibleCount);
}
