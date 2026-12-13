
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Golf Score System
    Combined practice exercises

    Concepts:
    - Functions
    - Parameters and arguments
    - Comparison operators
    - Conditional statements
    - Return values
    - Arrays
*/

// 01 - Basic golf scoring system

{
    const par = 4;
    const strokes = 3;

    function golfScore(par, strokes) {
        if (strokes <= par - 2) {
            return "Eagle";
        }
        else if (strokes === par - 1) {
            return "Birdie";
        }
        else if (strokes === par) {
            return "Par";
        }
        else if (strokes === par + 1) {
            return "Bogey";
        }
        else if (strokes === par + 2) {
            return "Double Bogey";
        }
        else {
            return "Go Home!";
        }
    }

    console.log(golfScore(par, strokes));
}

// 02 - Golf scoring system using an array

{
    var names = [
        "Hole-in-one",
        "Eagle",
        "Birdie",
        "Par",
        "Bogey",
        "Double Bogey",
        "Go Home!"
    ];

    function golfScore(par, strokes) {
        if (strokes === 1) {
            return names[0];
        }
        else if (strokes <= par - 2) {
            return names[1];
        }
        else if (strokes === par - 1) {
            return names[2];
        }
        else if (strokes === par) {
            return names[3];
        }
        else if (strokes === par + 1) {
            return names[4];
        }
        else if (strokes === par + 2) {
            return names[5];
        }
        else {
            return names[6];
        }
    }

    console.log(golfScore(5, 2));
}
