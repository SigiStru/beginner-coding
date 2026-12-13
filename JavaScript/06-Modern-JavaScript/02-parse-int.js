
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: parseInt()
    Practice exercises
*/

// 01 - Converting strings into integers

{
    console.log(parseInt("-45.8"));
    console.log(parseInt("  32abc"));
    console.log(parseInt("3.14"));
}

// 02 - Parsing decimal numbers and strings containing letters

{
    console.log(parseInt("25.89"));
    console.log(parseInt("123abc"));
    console.log(parseInt("abc123"));
}

// 03 - Parsing negative numbers with leading whitespace

{
    console.log(parseInt("  -45abc"));
}
