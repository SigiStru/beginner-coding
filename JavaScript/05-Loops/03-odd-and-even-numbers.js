
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Odd and Even Numbers
    Practice exercises
*/

// 01 - Odd Counter

{
    let oddCount = 0;

    for (let i = 1; i <= 30; i += 2) {
        console.log(i);
        oddCount++;
    }

    console.log("Counter is: " + oddCount);
}

// 02 - Even Counter Backwards

{
    let evenCount = 0;

    for (let i = 20; i >= 1; i--) {
        if (i % 2 === 0) {
            console.log(i);
            evenCount++;
        }
    }

    console.log("Counter is: " + evenCount);
}
