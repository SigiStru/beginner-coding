
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Nested Arrays in Objects
    Practice exercises
*/

// 01 - School object with nested student arrays

{
    let school = {
        name: "High School",
        students: [
            {
                name: "Amir",
                subjects: ["Math", "English"]
            },
            {
                name: "Belmin",
                subjects: ["JavaScript", "HTML"]
            }
        ]
    };

    // Accessing the school name

    console.log(school.name);

    // Accessing student names

    console.log(school.students[0].name);
    console.log(school.students[1].name);

    // Accessing subjects inside nested arrays

    console.log(school.students[0].subjects[1]);
    console.log(school.students[1].subjects[0]);
}
