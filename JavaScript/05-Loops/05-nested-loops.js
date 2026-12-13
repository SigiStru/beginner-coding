
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Nested Loops
    Practice exercises
*/

// 01 - Finding pairs with a sum greater than 5

{
    // Declare counters outside the loops to preserve their values

    let count = 0;
    let sum = 0;

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 5; j++) {

            sum = i + j;

            if (sum > 5) {
                console.log("i: " + i + ", j: " + j);
                console.log("Suma tih parova je: " + sum);
                count++;
            }
        }
    }

    console.log("Takvih parova ima: " + count);
}
