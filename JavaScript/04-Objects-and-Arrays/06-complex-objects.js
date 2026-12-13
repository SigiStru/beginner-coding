
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Manipulating Complex Objects
    Practice exercises
*/

// 01 - Student object with an array of subjects

{
    let student = {
        firstName: "Belmin",
        age: 25,
        subjects: ["JavaScript", "HTML", "CSS"]
    };

    // Accessing object properties and array elements

    console.log(student.firstName);
    console.log(student.subjects[0]);

    // Adding a new subject

    student.subjects.push("React");
    console.log(student);

    // Updating an existing subject

    student.subjects[1] = "Python";

    // Removing the last subject

    student.subjects.pop();

    console.log(student);
}
