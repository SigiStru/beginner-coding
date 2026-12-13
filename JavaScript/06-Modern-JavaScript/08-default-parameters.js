
// ========================================
// TOPIC: DEFAULT PARAMETERS
// DATE: 13.12.2026
// ========================================

// Exercise 01 - Basic Default Parameters

{
    const calculatePrice = (price, quantity = 1) => price * quantity;

    console.log(calculatePrice(20, 3));          // 60
    console.log(calculatePrice(50));             // 50
    console.log(calculatePrice(15, 4));          // 60
    console.log(calculatePrice(100, undefined)); // 100

    // Zero is a valid argument and does not trigger the default value.
    console.log(calculatePrice(20, 0));          // 0
}

// Exercise 02 - Multiple Default Parameters

{
    const calculateSalary = (
        hourlyRate = 15,
        hoursWorked = 160,
        bonus = 0
    ) => hourlyRate * hoursWorked + bonus;

    console.log(calculateSalary());                          // 2400
    console.log(calculateSalary(20));                        // 3200
    console.log(calculateSalary(20, 180));                   // 3600
    console.log(calculateSalary(20, 180, 200));              // 3800
    console.log(calculateSalary(undefined, 150, 100));       // 2350
    console.log(calculateSalary(undefined, undefined, 300)); // 2700
    console.log(calculateSalary(15, 0));                     // 0
}
