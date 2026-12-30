// Machine report | 2026-12-30

class Machine {
    constructor(
        brand,
        model,
        axes = 3,
        workingHours = 0,
        hourlyRate = 80
    ) {
        this.brand = brand;
        this.model = model;
        this.axes = axes;
        this.workingHours = workingHours;
        this.hourlyRate = hourlyRate;
    }

    get machineName() {
        return `${this.brand} ${this.model}`;
    }

    get isFiveAxis() {
        return this.axes === 5;
    }

    get needsService() {
        return this.workingHours >= 5000;
    }

    get totalCost() {
        return this.workingHours * this.hourlyRate;
    }

    get serviceStatus() {
        return this.needsService ? "Service required" : "No service required";
    }

    get machineReport() {
        return `===== MACHINE REPORT =====
Machine: ${this.machineName}
Axes: ${this.axes}
Working hours: ${this.workingHours}
Hourly rate: ${this.hourlyRate} BAM
Total cost: ${this.totalCost} BAM
Status: ${this.serviceStatus}
==========================`;
    }
}

const machine1 = new Machine("HAAS", "UMC-750", 5, 4500, 100);
const machine2 = new Machine("HAAS", "VF-6", 3, 6200);

machine1.workingHours += 1000;
console.log(machine1.machineReport);

machine2.workingHours += 800;

console.log(machine2.machineReport);
