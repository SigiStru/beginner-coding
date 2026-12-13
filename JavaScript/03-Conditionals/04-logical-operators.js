
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Logical Operators
    Practice exercises

    && - Logical AND
    || - Logical OR
    !  - Logical NOT
*/

// 01 - Ticket and age validation

{
    const age = 20;
    const hasTicket = false;

    if (age >= 18 && hasTicket === true) {
        console.log("You can enter!");
    }

    if (age < 18 || hasTicket !== true) {
        console.log("Access denied!");
    }
}

// 02 - Membership and special offers

{
    const age = 16;
    const hasMembership = false;
    const isWeekend = true;

    if (age >= 18 && hasMembership === true) {
        console.log("Access granted!");
    }

    if (hasMembership === true || isWeekend === true) {
        console.log("Special offer available!");
    }
}
