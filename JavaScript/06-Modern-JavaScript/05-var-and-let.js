
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Differences Between var and let
    Practice exercises
*/

// 01 - Redeclaring a variable with var

{
    var name = "Amir";
    var name = "Belmin";

    console.log(name); // Belmin
}

// 02 - Redeclaring a variable with let

{
    let name = "Amir";

    // let name = "Belmin"; // SyntaxError

    console.log(name); // Amir
}

// 03 - Reassigning a variable with let

{
    let age = 20;
    age = 25;

    console.log(age); // 25
}

// 04 - Multiple reassignments

{
    let number = 10;
    number = 20;
    number = 30;

    console.log(number); // 30
}

// 05 - Block scope

{
    {
        var name = "Amir";
        let age = 25;
    }

    console.log(name); // Amir

    // console.log(age); // ReferenceError
}

// 06 - Comparing var and let scope

{
    var x = 10;
    let y = 20;

    {
        var x = 30;
        let y = 40;
    }

    console.log(x); // 30
    console.log(y); // 20
}

// 07 - Block scope and variable shadowing

{
    let number = 5;

    {
        let number = 10;
        number = 15;

        console.log(number); // 15
    }

    console.log(number); // 5
}

// 08 - var is not block scoped

{
    var city = "Sarajevo";

    {
        var city = "Bihać";
    }

    console.log(city); // Bihać
}

// 09 - Function scope with var

{
    function testVar() {
        var number = 10;

        console.log(number);
    }

    testVar(); // 10

    // console.log(number); // ReferenceError
}
