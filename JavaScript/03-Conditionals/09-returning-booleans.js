
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Returning Boolean Values
    Practice exercises
*/

// 01 - Checking age eligibility

{
    function isEligible(age) {
        return age >= 18;
    }

    console.log(isEligible(16));
    console.log(isEligible(20));
}

// 02 - Checking if a number is even

{
    function isEven(number) {
        return number % 2 === 0;
    }

    console.log(isEven(4));
    console.log(isEven(7));
    console.log(isEven(10));
    console.log(isEven(15));
}

// 03 - Checking exam passing requirements

{
    function isPassing(score) {
        return score >= 60;
    }

    console.log(isPassing(45));
    console.log(isPassing(60));
    console.log(isPassing(85));
    console.log(isPassing(100));
}
