
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Random Numbers
    Practice exercises
*/

// 01 - Generating a random decimal number

{
    console.log(Math.random());
}

// 02 - Generating a random whole number from 0 to 9

{
    console.log(Math.floor(Math.random() * 10));
}

// 03 - Generating random numbers within a specific range

{
    function randomRange(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    console.log(randomRange(1, 10));
    console.log(randomRange(20, 30));
    console.log(randomRange(50, 60));
}
