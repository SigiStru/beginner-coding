
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Strings
    Practice exercises
*/

// 01 - Escape sequences and quotation marks

{
    var myStr = "I am a \"double quoted\"string inside a \"double quoted\"string";
    console.log(myStr);

    var myStr = ` I am a single quoted string ALTGR + 7`;
    console.log(myStr);

    var myStr = `"I am a double quoted string inside signle quoted string without backslah"`;
    console.log(myStr);
}

// 02 - String length

{
    let city = "Sarajevo";
    console.log(city.length);
}

{
    let message = "Hello world";
    console.log(message.length);
}

// 03 - String concatenation

{
    let myFirstName = "Belmin ";
    let myLastName = "Hrnjić";
    let fullName = myFirstName + myLastName;

    console.log(fullName.length);
}

// 04 - Password length validation

{
    let password = "javascript123";
    let myStr1 = "Password is too short";
    let myStr2 = "Password is long enough";

    if (password.length >= 8) {
        console.log(myStr2);
    }
    else {
        console.log(myStr1);
    }
}

// 05 - Checking word length

{
    let word = "Programming";
    console.log(word.length);

    if (word.length > 10) {
        console.log("This is a long word");
    }
    else {
        console.log("This is a short word");
    }
}

// 06 - Bracket notation

{
    let word = "Computer";

    console.log(word[0]); // C
    console.log(word[2]); // m
    console.log(word[word.length - 1]); // r
}

// 07 - First and last characters

{
    let name = "JavaScript";

    console.log(name[name.length - 1]); // t
    console.log(name[name.length - 2]); // p
    console.log(name[0]); // J
}

// 08 - Checking the first character

{
    let word1 = "Developer";

    console.log(word1[0]); // D
    console.log(word1[word1.length - 1]); // r
    console.log(word1.length); // 9

    // Use === for comparison, not =.

    if (word1[0] === "D") {
        console.log("The word starts with D");
    }
    else {
        console.log("This word does not starts with D");
    }
}

// 09 - Username validation

{
    let username = "Belmin";

    console.log(username.length); // 6
    console.log(username[0]); // B
    console.log(username[username.length - 1]); // n

    if (username.length >= 6) {
        console.log("Username is long enough");
    }
    else {
        console.log("Username is too short");
    }
}

// 10 - Checking the last character

{
    let word = "JavaScript";

    console.log(word.length);
    console.log(word[0]);
    console.log(word[word.length - 1]);

    if (word[word.length - 1] === "t") {
        console.log("The word ends with t");
    }
    else {
        console.log("The word does not end with t");
    }
}

// 11 - String length and conditional statements

{
    let name = "Programmer";

    console.log(name.length); // 10
    console.log(name[0]); // P
    console.log(name[name.length - 1]); // r

    if (name.length > 8) {
        console.log("Name is longer than 8 characters");
    }
    else {
        console.log("Name is 8 characters or lower");
    }
}

// 12 - Word Blanks exercise

{
    function wordBlanks(myNoun, myAdjective, myVerb, myAdverb) {
        var result = "";

        result += "The " + myAdjective + " " + myNoun + " " + myVerb + " to the store " + myAdverb + " .";

        return result;
    }

    console.log(wordBlanks("dog", "big", "ran", "quickly"));
    console.log(wordBlanks("plane", "white", "flew", "slowly"));
}
