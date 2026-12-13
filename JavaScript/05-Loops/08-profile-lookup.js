
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Profile Lookup
    Combined practice exercise
*/

// 01 - User Profile Lookup System

{
    let users = [
        {
            firstName: "Amir",
            lastName: "Hodzic",
            age: 22,
            city: "Sarajevo"
        },
        {
            firstName: "Jasmin",
            lastName: "Kovac",
            age: 25,
            city: "Bihac"
        },
        {
            firstName: "Adnan",
            lastName: "Basic",
            age: 30,
            city: "Tuzla"
        }
    ];

    function lookUpProfile(name, prop) {

        // Iterate through all users

        for (let i = 0; i < users.length; i++) {

            // Find the user with the matching first name

            if (users[i].firstName === name) {

                // Check if the requested property exists

                if (users[i].hasOwnProperty(prop)) {

                    // Access the property dynamically

                    return users[i][prop];
                }
                else {
                    return "Property not found";
                }
            }
        }

        // Return this message only after checking all users

        return "User not found";
    }

    // Test 1 - Existing user and property

    console.log(lookUpProfile("Jasmin", "city"));

    // Test 2 - Existing user with a missing property

    console.log(lookUpProfile("Jasmin", "email"));

    // Test 3 - User does not exist

    console.log(lookUpProfile("Mirza", "city"));
}
