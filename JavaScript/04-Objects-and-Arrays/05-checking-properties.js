
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Checking Object Properties
    Practice exercises
*/

// 01 - Checking student properties

{
    let student = {
        firstName: "Amir",
        lastName: "Hodzic",
        age: 22,
        city: "Sarajevo"
    };

    // Check if the object contains specific properties

    console.log(student.hasOwnProperty("firstName"));
    console.log(student.hasOwnProperty("age"));
    console.log(student.hasOwnProperty("email"));
    console.log(student.hasOwnProperty("city"));
}
