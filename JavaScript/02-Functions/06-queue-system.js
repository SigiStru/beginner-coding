
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Queue Management System
    Final Functions Exercise

    Concepts:
    - Functions
    - Parameters and arguments
    - Arrays and array methods
    - Return values
    - Global and local scope
*/

// 01 - Displaying removed people

{
    function showAllRemoved(removed1, removed2, removed3) {
        let removedPeople = [removed1, removed2, removed3];

        console.log("Uklonjene osobe su: " + removedPeople);
        console.log("Ukupno uklonjenih osoba je: " + removedPeople.length);
    }

    showAllRemoved("Belmin", "Jasminka", "Amir");
}

// 02 - Queue Management System

{
    let queue = ["Amir", "Jasmin", "Adnan", "Emir"];

    // Add a new person and remove the first person

    function nextInLine(arr, item) {
        arr.push(item);
        return arr.shift();
    }

    // Display the current queue and its length

    function showQueue(queue) {
        console.log(queue);
        console.log(queue.length);
    }

    // Display the initial queue

    showQueue(queue);

    // Update the queue and store removed people

    let removed1 = nextInLine(queue, "Belmin");
    let removed2 = nextInLine(queue, "Haris");
    let removed3 = nextInLine(queue, "Mirza");

    // Display the updated queue

    showQueue(queue);

    // Store removed people in a separate array

    let removedPeople = [removed1, removed2, removed3];

    // Display removed people and their total count

    function showAllRemoved(removedPeople) {
        console.log("Uklonjeni ljudi su: " + removedPeople);
        console.log("Uklonjeni ljudi ima: " + removedPeople.length);
    }

    showAllRemoved(removedPeople);

    // Global and local scope

    let name = "Belmin";

    function showName() {
        let name = "Amila";
        console.log(name);
    }

    showName();
    console.log(name);

    // Calculate and return the sum

    function calculateTotal(a, b) {
        return a + b;
    }

    let total = calculateTotal(15, 25);

    console.log(total);
}
