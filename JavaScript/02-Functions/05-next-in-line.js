
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Next in Line
    Practice exercises
*/

// 01 - Basic queue operations

{
    function nextInLine(arr, item) {
        arr.push(item);
        return arr.shift();
    }

    var testArr = [1, 2, 3, 4, 5];

    console.log("Before: " + JSON.stringify(testArr));
    console.log(nextInLine(testArr, 6));
    console.log("After: " + JSON.stringify(testArr));
}

// 02 - Adding and removing a number

{
    function nextInLine(arr, item) {
        arr.push(item);
        return arr.shift();
    }

    let queue = [5, 10, 15, 20];

    console.log("Niz prije promjene: " + JSON.stringify(queue));
    console.log(nextInLine(queue, 25));
    console.log("Niz nakon promjene: " + JSON.stringify(queue));
}

// 03 - Storing removed elements

{
    function nextInLine(arr, item) {
        arr.push(item);
        return arr.shift();
    }

    let queue = [100, 200, 300, 400];

    console.log("Početni niz je: " + JSON.stringify(queue));

    let removed1 = nextInLine(queue, 500);
    let removed2 = nextInLine(queue, 600);

    console.log("Prvi uklonjeni broj je: " + JSON.stringify(removed1));
    console.log("Drugi uklonjeni broj je: " + JSON.stringify(removed2));
    console.log("Konačni niz je: " + JSON.stringify(queue));
}

// 04 - Managing a queue of people

{
    function nextInLine(arr, item) {
        arr.push(item);
        return arr.shift();
    }

    function showAllRemoved(removed1, removed2, removed3) {
        console.log("Uklonjene osobe su: " + removed1 + " " + removed2 + " " + removed3);
    }

    function showRemovedCount(removed1, removed2, removed3) {
        console.log("Ukupno uklonjenih ljudi: " + 3);
    }

    let queue = ["Amir", "Jasmin", "Adnan", "Emir"];

    console.log("Početni red je: " + JSON.stringify(queue));

    let removed1 = nextInLine(queue, "Belmin");
    let removed2 = nextInLine(queue, "Haris");
    let removed3 = nextInLine(queue, "Mirza");

    showAllRemoved(removed1, removed2, removed3);
    showRemovedCount(removed1, removed2, removed3);

    console.log("Konačni niz je: " + JSON.stringify(queue));
}
