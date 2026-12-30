// Getters | 2026-12-30

class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    get bonus() {
        return this.salary * 0.10;
    }

    get totalSalary() {
        return this.salary + this.bonus;
    }
}

const employee = new Employee("Belmin", 2000);

console.log(employee.bonus);
console.log(employee.totalSalary);

employee.salary = 3000;

console.log(employee.bonus);
console.log(employee.totalSalary);
