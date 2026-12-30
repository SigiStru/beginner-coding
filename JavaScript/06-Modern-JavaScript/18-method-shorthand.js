// Method shorthand | 2026-12-29

{
    const machine = {
        brand: "HAAS",
        model: "UMC-750",
        axes: 5,

        startMachine() {
            return "Machine started!";
        },

        stopMachine() {
            return "Machine stopped!";
        }
    };

    console.log(machine.brand);
    console.log(machine.startMachine());
    console.log(machine.stopMachine());
    console.log(machine.startMachine);
}

{
    const cncCalculator = {
        calculateTotalTime(timePerPart, quantity) {
                return timePerPart * quantity;
        },

        convertToHours(minutes) {
            return minutes / 60;
        },

        calculateCost(hours, hourlyRate) {
            return hours * hourlyRate;
        },

        isLargeOrder(quantity) {
            return quantity >= 100;
        }
    };

    const calculate = cncCalculator.calculateTotalTime;

    console.log(cncCalculator.calculateTotalTime(15, 40));
    console.log(cncCalculator.convertToHours(600));
    console.log(cncCalculator.calculateCost(10, 80));
    console.log(cncCalculator.isLargeOrder(40));
    console.log(cncCalculator.isLargeOrder(100));
    console.log(calculate(12, 25));
}
