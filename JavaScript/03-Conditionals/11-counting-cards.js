
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Counting Cards
    Combined practice exercises

    Concepts:
    - Functions
    - Global and local scope
    - Logical operators
    - Conditional statements
    - Switch statements
    - Increment and decrement
    - Return values
*/

// 01 - Counting cards using if / else if

{
    let count = 0;

    function countingCards(card) {
        if (card >= 2 && card <= 6) {
            count++;
        }
        else if (card >= 10) {
            count--;
        }

        return count;
    }

    console.log(countingCards(5));  // 1
    console.log(countingCards(10)); // 0
    console.log(countingCards(3));  // 1
    console.log(countingCards(9));  // 1
    console.log(countingCards(2));  // 2
    console.log(countingCards(11)); // 1
    console.log(countingCards(6));  // 2
    console.log(countingCards(8));  // 2
}

// 02 - Counting cards using switch

{
    let count = 0;

    function countingCards(card) {
        switch (card) {
            case 2:
            case 3:
            case 4:
            case 5:
            case 6:
                count++;
                break;

            case 7:
            case 8:
            case 9:
                break;

            case 10:
            case 11:
            case 12:
            case 13:
            case 14:
                count--;
                break;
        }

        return count;
    }

    console.log(countingCards(7));  // 0
    console.log(countingCards(9));  // 0
    console.log(countingCards(12)); // -1
}
