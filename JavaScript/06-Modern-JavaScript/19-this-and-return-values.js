// This and return values | 2026-12-29

{
    const employee = {
        name: "Belmin",
        salary: 2000,

        increaseSalary(amount) {
            this.salary += amount;
        },

        showSalary() {
            return this.salary;
        }
    };

    console.log(employee.showSalary());

    employee.increaseSalary(300);

    console.log(employee.showSalary());

    employee.increaseSalary(200);

    console.log(employee.salary);

    console.log(employee.increaseSalary(500));

    console.log(employee.salary);
}

{
    const machine = {
        workingHours: 4000,

        addHours(hours) {
            this.workingHours += hours;
        },

        removeHours(hours) {
            this.workingHours -= hours;
            return this.workingHours;
        }
    };

    const result1 = machine.addHours(1000);
    const result2 = machine.removeHours(500);

    console.log(result1);
    console.log(result2);
    console.log(machine.workingHours);
}

{
    const machine = {
        brand: "HAAS",
        model: "UMC-750",
        workingHours: 4500,
        isActive: false,

        startMachine() {
            this.isActive = true;
            return "Machine started!";
        },

        stopMachine() {
            this.isActive = false;
            return "Machine stopped!";
        },

        addWorkingHours(hours) {
            this.workingHours += hours;
            return this.workingHours;
        },

        needsService() {
            return this.workingHours >= 5000;
        },

        showMachineInfo() {
            return `Machine: ${this.brand} ${this.model}
Working hours: ${this.workingHours}
Status: ${this.isActive ? "Active" : "Inactive"}
Service required: ${this.needsService() ? "Yes" : "No"}`;
        }
    };

    console.log(machine.showMachineInfo());
    console.log(machine.needsService());

    console.log(machine.startMachine());
    console.log(machine.addWorkingHours(700));

    console.log(machine.needsService());
    console.log(machine.showMachineInfo());

    console.log(machine.stopMachine());
    console.log(machine.showMachineInfo());
}
