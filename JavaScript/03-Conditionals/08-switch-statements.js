
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Switch Statements
    Practice exercises
*/

// 01 - Days of the week

{
    const day = 5;

    switch (day) {
        case 1:
            console.log("Monday");
            break;

        case 2:
            console.log("Tuesday");
            break;

        case 3:
            console.log("Wednesday");
            break;

        case 4:
            console.log("Thursday");
            break;

        case 5:
            console.log("Friday");
            break;

        case 6:
            console.log("Saturday");
            break;

        case 7:
            console.log("Sunday");
            break;

        default:
            console.log("Invalid day");
            break;
    }
}

// 02 - Cinema Ticket System

{
    const age = 17;
    const hasTicket = true;
    const isWeekend = true;
    const movieType = "Action";

    // Check entry eligibility

    if (age >= 18 && hasTicket === true) {
        console.log("Entry approved!");
    }
    else if (age < 18 && hasTicket === true) {
        console.log("Entry approved with guardian!");
    }
    else {
        console.log("Entry denied!");
    }

    // Check selected movie type

    switch (movieType) {
        case "Action":
            console.log("Action movie selected");
            break;

        case "Comedy":
            console.log("Comedy movie selected");
            break;

        case "Horror":
            console.log("Horror movie selected");
            break;

        default:
            console.log("Unknown movie type");
            break;
    }

    // Check weekend discount availability

    if (isWeekend === true) {
        console.log("Weekend discount available!");
    }
}
