// Employee management | 2026-12-29

class Employee {
    constructor(
        name,
        position,
        salary = 1500,
        experience = 0,
        isActive = true
    ) {
        this.name = name;
        this.position = position;
        this.salary = salary;
        this.experience = experience;
        this.isActive = isActive;
        this.bonus = 0;
    }

    increaseSalary(amount) {
        if (amount <= 0) {
            return "Invalid amount!";
        }

        this.salary += amount;
        return this.salary;
    }

    addExperience(years) {
        this.experience += years;
        return this.experience;
    }

    isSenior() {
        return this.experience >= 5;
    }

    calculateBonus(percentage = 10) {
        this.bonus = this.salary * (percentage / 100);
        return this.bonus;
    }

    getTotalSalary() {
        return this.salary + this.bonus;
    }

    deactivateEmployee() {
        this.isActive = false;
        return "Employee deactivated!";
    }

    showEmployeeInfo() {
        return `===== EMPLOYEE REPORT =====
Name: ${this.name}
Position: ${this.position}
Salary: ${this.salary} BAM
Experience: ${this.experience} years
Level: ${this.isSenior() ? "Senior" : "Junior"}
Bonus: ${this.bonus} BAM
Total salary: ${this.getTotalSalary()} BAM
Status: ${this.isActive ? "Active" : "Inactive"}`;
    }
}

const employee1 = new Employee("Belmin", "CNC Programmer", 2200, 7);
const employee2 = new Employee("Amir", "CNC Operator", 1800, 3);
const employee3 = new Employee("Adnan", "Team Leader", 2800, 10);

employee1.calculateBonus();

employee2.increaseSalary(200);                      // 2000
employee2.addExperience(2);                         // 5
employee2.calculateBonus(15);                       // 300

employee3.calculateBonus(20);                       // 560
employee3.deactivateEmployee();

console.log(employee1.showEmployeeInfo());
console.log(employee2.showEmployeeInfo());
console.log(employee3.showEmployeeInfo());

console.log(employee1.increaseSalary(-500));
console.log(employee1.increaseSalary(0));
console.log(employee1.salary);

// A raise leaves the previously calculated bonus unchanged.
employee1.increaseSalary(800);

console.log(employee1.salary);
console.log(employee1.bonus);
console.log(employee1.getTotalSalary());
