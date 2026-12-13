
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Ternary Operator
    Practice exercises
*/

// 01 - Checking positive, negative and zero values

{
    function checkNumber(number) {
        return number > 0 ? "Positive" :
               number < 0 ? "Negative" : "Zero";
    }

    console.log(checkNumber(10));
    console.log(checkNumber(-5));
    console.log(checkNumber(0));
}

// 02 - Checking even numbers

{
    function isEven(number) {
        return number % 2 === 0 ? true : false;
    }

    console.log(isEven(4));
    console.log(isEven(7));
    console.log(isEven(10));
    console.log(isEven(15));
}

// 03 - Multiple Ternary Operator - Grading System

{
    function getGrade(score) {
        return score >= 90 ? "A" :
               score >= 80 ? "B" :
               score >= 70 ? "C" :
               score >= 60 ? "D" : "F";
    }

    console.log(getGrade(95));
    console.log(getGrade(85));
    console.log(getGrade(75));
    console.log(getGrade(65));
    console.log(getGrade(40));
}
