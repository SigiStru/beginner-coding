// Template literals | 2026-12-24

{
    const name = "Amir";
    const position = "CNC Programmer";
    const experience = 7;
    const salary = 2200;

    const showEmployee = (name, position, experience, salary) => {
        return `${name} works as ${position}, has ${experience} years of experience and earns ${salary} BAM per month`;
    };

    console.log(showEmployee(name, position, experience, salary));
}

{
    const employee = {
        name: "Amir",
        position: "CNC Programmer",
        salary: 2200,
        experience: 7,
        bonusRate: 10
    };

    const employee2 = {
        name: "Adnan",
        position: "CNC Operator",
        salary: 1800,
        experience: 3,
        bonusRate: 5
    };

    const generateSalaryReport = ({ name, position, salary, experience, bonusRate }) => {
        const bonusAmount = salary * (bonusRate / 100);
        const totalSalary = salary + bonusAmount;
        return `===== EMPLOYEE SALARY REPORT =====
Name: ${name}
Position: ${position}
Experience: ${experience} years
Level: ${experience >= 5 ? "Senior" : "Junior"}
Base salary: ${salary} BAM
Bonus: ${bonusAmount} BAM
Total salary: ${totalSalary} BAM
==================================`.trim();
    };

    console.log(generateSalaryReport(employee));
    console.log(generateSalaryReport(employee2));
}
