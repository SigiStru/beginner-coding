class Machine {
    constructor(brand, model, workingHours = 0, hourlyRate = 80) {
        this.brand = brand;
        this.model = model;
        this._workingHours = 0;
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
            console.log("Invalid working hours!");
            return;
        }

        if (hours < this._workingHours) {
            console.log("Working hours cannot decrease!");
            return;
        }

        this._workingHours = hours;
    }

    get totalCost() {
        return this.workingHours * this.hourlyRate;
    }

    get needsService() {
        return this.workingHours >= 5000;
    }
}

export default Machine; 