
// ========================================
// TOPIC: REST PARAMETER
// DATE: 13.12.2026
// ========================================

// Exercise 01 - Summing Multiple Arguments

{
    const sumNumbers = (...numbers) => {
        let totalSum = 0;

        for (let i = 0; i < numbers.length; i++) {
            totalSum += numbers[i];
        }

        return totalSum;
    };

    console.log(sumNumbers(5, 10));          // 15
    console.log(sumNumbers(10, 20, 30, 40)); // 100
    console.log(sumNumbers(100));            // 100
    console.log(sumNumbers());               // 0
    console.log(sumNumbers(10, -5, 20));      // 25

    // A for loop is a statement, not an expression.
    // Therefore, this function requires a block body
    // and an explicit return statement.

    // Placing return inside the loop would end the
    // function after the first iteration.
    // An empty array would then produce undefined.
}

// Exercise 02 - Combining Regular and Rest Parameters

{
    const showEmployees = (manager, teamLeader, ...employees) => {
        console.log(manager);
        console.log(teamLeader);
        console.log(employees);
    };

    showEmployees("Amir", "Adnan", "Emir", "Haris");
    // Amir, Adnan, ["Emir", "Haris"]

    showEmployees("Amir", "Adnan");
    // Amir, Adnan, []

    showEmployees("Amir");
    // Amir, undefined, []

    showEmployees();
    // undefined, undefined, []

    // A rest parameter must be the last parameter.
    // It collects the remaining arguments into an array.
}

// Exercise 03 - Combining Default and Rest Parameters

{
    const calculateOrder = (deliveryFee = 5, ...prices) => {
        let totalPrice = 0;

        for (let i = 0; i < prices.length; i++) {
            totalPrice += prices[i];
        }

        // Add the delivery fee only once, after the loop.
        return totalPrice + deliveryFee;
    };

    console.log(calculateOrder(5, 20, 30, 15));     // 70
    console.log(calculateOrder(10, 100, 50));        // 160
    console.log(calculateOrder(undefined, 20, 30)); // 55
    console.log(calculateOrder(0, 40, 60));          // 100
    console.log(calculateOrder());                   // 5
    console.log(calculateOrder(0));                  // 0
}
