
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: If Statements
    Practice exercises
*/

// 01 - Checking exam results

{
    const score = 85;

    if (score >= 70) {
        console.log("You passed the exam!");
    }

    if (score > 90) {
        console.log("Excellent result!");
    }
}

// 02 - Checking access using a Boolean variable

{
    const age = 17;
    let isAdult = age >= 18;

    if (isAdult === true) {
        console.log("Access granted!");
    }

    // Alternative condition: if (isAdult)
}
