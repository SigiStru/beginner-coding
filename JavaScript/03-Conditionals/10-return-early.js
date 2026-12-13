
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Return Early Pattern
    Practice exercises
*/

// 01 - Driving eligibility

{
    function canDrive(age) {
        if (age < 18) {
            return false;
        }

        return true;
    }

    console.log(canDrive(15));
    console.log(canDrive(18));
    console.log(canDrive(25));
    console.log(canDrive(40));
}

// 02 - Password validation

{
    function checkPassword(password) {
        if (password.length < 8) {
            return "Password too short.";
        }

        return "Password accepted";
    }

    console.log(checkPassword("abc123"));
    console.log(checkPassword("javascript"));
    console.log(checkPassword("hello123"));
}
