// Methods and prototypes | 2026-12-29

class Machine {
    constructor(brand, model, workingHours = 0) {
        this.brand = brand;
        this.model = model;
        this.workingHours = workingHours;
    }

    addHours(hours) {
        this.workingHours += hours;
        return this.workingHours;
    }

    needsService() {
        return this.workingHours >= 5000;
    }
}

const machine1 = new Machine("HAAS", "UMC-750", 4500);
const machine2 = new Machine("HAAS", "VF-6", 2000);

console.log(machine1.needsService());

console.log(machine1.addHours(800));

console.log(machine1.needsService());

console.log(machine2.workingHours);

console.log(machine2.needsService());

console.log(machine1.addHours === machine2.addHours);

console.log(machine1 === machine2);

console.log(machine1.brand === machine2.brand);

console.log(machine1.workingHours === machine2.workingHours);

console.log(machine1.needsService === machine2.needsService);

console.log(machine1.needsService() === machine2.needsService());

console.log(machine1.hasOwnProperty("workingHours"));

console.log(machine2.hasOwnProperty("needsService"));
