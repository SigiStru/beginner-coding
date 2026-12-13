
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Do...While Loops
    Practice exercises
*/

// 01 - Counting even and odd numbers

{
    let number = 10;
    let evenCounter = 0;
    let oddCounter = 0;

    do {
        if (number % 2 === 0) {
            console.log("Paran broj je: " + number);
            evenCounter++;
        }
        else {
            console.log("Neparan broj je: " + number);
            oddCounter++;
        }

        number++;

    } while (number <= 20);

    console.log("Parnih brojeva ima: " + evenCounter + ", a neparnih ima: " + oddCounter);
    console.log(number);
}
