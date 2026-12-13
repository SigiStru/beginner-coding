
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: FizzBuzz
    Practice exercise

    Rules:
    - Numbers divisible by 3 and 5: FizzBuzz
    - Numbers divisible by 3: Fizz
    - Numbers divisible by 5: Buzz
    - Otherwise: Print the number
*/

// 01 - FizzBuzz Challenge

{
    for (let i = 1; i <= 20; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        }
        else if (i % 3 === 0) {
            console.log("Fizz");
        }
        else if (i % 5 === 0) {
            console.log("Buzz");
        }
        else {
            console.log(i);
        }
    }
}
