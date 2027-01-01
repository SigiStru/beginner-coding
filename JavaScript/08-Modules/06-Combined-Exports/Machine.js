class Machine {
    constructor(
        brand,
        model,
        axes = 3,
        workingHours = 0,
        hourlyRate = 80,
    ) {
        this.brand = brand;
        this.model = model;
        this.axes = axes;
        this._workingHours = 0;
        this._hourlyRate = 80;
        this.workingHours = workingHours;
        this.hourlyRate = hourlyRate;
    }

    get machineName() {
        return `${this.brand} ${this.model}`;
    }

    get workingHours() {
        return this._workingHours;
    }
    set workingHours(hours) {
        
        if (hours < 0) {
            console.log("Invalid hours!");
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

    get isFiveAxis() {
        return this.axes === 5;
    }

    get needsService() {
        return this.workingHours >= 5000;
    }
}

const calculateMachineCost = (hours, hourlyRate) => hours * hourlyRate;

export default Machine;
export { calculateMachineCost };