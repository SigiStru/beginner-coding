// Employee performance | 2026-12-21

const employees = [
    { name: "Amir", salary: 1500, performance: 85 },
    { name: "Adnan", salary: 2000, performance: 95 },
    { name: "Emir", salary: 1800, performance: 60 },
    { name: "Haris", salary: 2500, performance: 92 },
    { name: "Jasmin", salary: 1200, performance: 45 }
];

const testEmployees = [
    { name: "Amir", salary: 1000, performance: 80 },
    { name: "Adnan", salary: 2000, performance: 90 },
    { name: "Emir", salary: 1500, performance: 50 },
    { name: "Haris", salary: 1000, performance: 49 }
];

const analyzeEmployees = (employees) => {
    const bonusRate = 10 / 100;
    let totalSalary = 0;
    let highEmployees = 0;
    let lowEmployees = 0;

    for (let i = 0; i < employees.length; i++) {
        if (employees[i].performance >= 80) {
            highEmployees++;
        }

        if (employees[i].performance < 50) {
            lowEmployees++;
        }

        if (employees[i].performance >= 90) {
            const bonusAmount = employees[i].salary * bonusRate;
            totalSalary += employees[i].salary + bonusAmount;
        } else {
            totalSalary += employees[i].salary;
        }
    }

    return {
        highPerformers: highEmployees,
        lowPerformers: lowEmployees,
        totalSalary: totalSalary
    };
};

console.log(JSON.stringify(analyzeEmployees(employees), null, 4));
console.log(analyzeEmployees([]));
console.log(analyzeEmployees(testEmployees));
analyzeEmployees(employees);
console.log(employees[1].salary);
