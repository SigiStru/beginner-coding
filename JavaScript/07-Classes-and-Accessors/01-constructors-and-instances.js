// Constructors and instances | 2026-12-29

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
        this.isSenior = experience >= 5;
    }
}

const employee1 = new Employee("Belmin", "CNC Programmer", 2200, 7);
const employee2 = new Employee("Amir", "CNC Operator");
const employee3 = new Employee("Adnan", "Team Leader", 2800, 10, false);
const employee4 = new Employee("Haris", "Quality Controller", undefined, 5);

employee1.bonus = 300;
employee2.salary += 200;
employee3.isActive = true;
employee4.bonus = 250;

console.log(employee1);
console.log(employee2);
console.log(employee3);
console.log(employee4);

const employee5 = employee1;
employee5.salary = 3000;
console.log(employee1.salary);
console.log(employee1 === employee5);
