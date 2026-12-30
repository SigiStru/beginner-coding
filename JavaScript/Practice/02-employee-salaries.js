// Employee salaries | 2026-12-15

const employees = [
    { name: "Amir", salary: 1500, experience: 2 },
    { name: "Adnan", salary: 2000, experience: 5 },
    { name: "Emir", salary: 1800, experience: 3 },
    { name: "Haris", salary: 2500, experience: 8 },
    { name: "Jasmin", salary: 1200, experience: 1 }
];

const calculateTotalSalary = (employees) => {
    const bonusPercentage = 10;
    let totalSalary = 0;
    for (let i = 0; i < employees.length; i++) {

        if (employees[i].experience >= 5) {
            const bonusAmount = employees[i].salary * (bonusPercentage / 100);
            totalSalary += employees[i].salary + bonusAmount;
        } else {
            totalSalary += employees[i].salary;
        }
    }

    return totalSalary;
};

console.log(calculateTotalSalary(employees));
console.log(calculateTotalSalary([]));
