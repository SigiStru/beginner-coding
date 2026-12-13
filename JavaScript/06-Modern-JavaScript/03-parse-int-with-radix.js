
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: parseInt() with Radix
    Practice exercises
*/

// 01 - Different numeral systems

{
    console.log(parseInt("10", 2));     // 2
    console.log(parseInt("10", 10));    // 10
    console.log(parseInt("10", 8));     // 8
}

// 02 - Binary and hexadecimal conversion

{
    console.log(parseInt("11", 2));     // 3
    console.log(parseInt("101", 2));    // 5
    console.log(parseInt("1F", 16));    // 31
}

// 03 - Parsing invalid binary digits

{
    console.log(parseInt("1102", 2));   // 6
    console.log(parseInt("2011", 2));   // NaN
}
