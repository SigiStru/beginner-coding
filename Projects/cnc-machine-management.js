// CNC machine management | 2026-12-30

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
        this._workingHours = 0;
        this._hourlyRate = 80;
        this.workingHours = workingHours;
        this.hourlyRate = hourlyRate;
    }

    get workingHours() {
        return this._workingHours;
    }

    set workingHours(hours) {
        if (hours < 0) {
            console.log("Invalid working hours!");
            return;
        }

        if (hours < this._workingHours) {
            console.log("Working hours cannot decrease!");
            return;
        }

        this._workingHours = hours;
    }

    get hourlyRate() {
        return this._hourlyRate;
    }

    set hourlyRate(rate) {
        if (rate <= 0) {
            console.log("Invalid hourly rate!");
            return;
        }

        this._hourlyRate = rate;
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
const machine2 = new Machine("HAAS", "VF-6", 3, -500, 0);
const machine3 = new Machine("HAAS", "VR-11", 5);
const machine4 = new Machine("HAAS", "VF-2", 3, 2000, -50);

console.log(machine1.machineReport);
console.log(machine2.machineReport);
console.log(machine3.machineReport);
console.log(machine4.machineReport);

// Test rejected updates and an increase.
machine1.workingHours = -500;
machine1.hourlyRate = 0;

console.log(machine1.machineReport);

machine1.workingHours = 6000;
machine1.hourlyRate = 120;

console.log(machine1.machineReport);

machine1.workingHours = 3000;

machine1.workingHours = 0;
machine1.hourlyRate = -50;

console.log(machine1.machineReport);
