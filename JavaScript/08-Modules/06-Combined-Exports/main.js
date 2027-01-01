import CncMachine, { calculateMachineCost as machineCost } from "./Machine.js";
import * as production from "./production.js";

const machine1 = new CncMachine("HAAS", "UMC-750", 5, 4500, 100);
const machine2 = new CncMachine("HAAS", "VF-6", 3, 5200, 120);
const machine3 = new CncMachine("HAAS", "VM-3");

const generateProductionReport = (
    machine, 
    timePerPart, 
    quantity, 
    weightPerPart, 
    pricePerKg
) => {
    if (quantity <= 0) {
        return "Invalid quantity!";
    }
    const totalMinutes = production.calculateTime(timePerPart, quantity);
    const totalHours = totalMinutes / 60;
    const totalMachineCost = machineCost(totalHours, machine.hourlyRate);
    const totalWeight = production.calculateWeight(weightPerPart, quantity);
    const totalMaterialCost = production.calculateMaterialCost(totalWeight, pricePerKg);   
    const totalProductionCost = totalMachineCost + totalMaterialCost;
    const costPerPart = totalProductionCost / quantity;
    
    return `===== CNC PRODUCTION REPORT =====
Machine: ${machine.machineName}
Five-axis machine: ${machine.isFiveAxis ? "Yes" : "No"}
Quantity: ${quantity}
Total production time: ${totalHours} hours
Total material weight: ${totalWeight} kg
Machine cost: ${totalMachineCost} BAM
Material cost: ${totalMaterialCost} BAM
Total production cost: ${totalProductionCost} BAM
Cost per part: ${costPerPart} BAM
Service required: ${machine.needsService ? "Yes" : "No"}
=================================`;
};

console.log(generateProductionReport(machine1, 15, 40, 2, 5));
console.log(generateProductionReport(machine1, 15, 0, 2, 5));
console.log(generateProductionReport(machine1, 15, -10, 2, 5));

console.log(generateProductionReport(machine2, 30, 20, 3, 10));

console.log(generateProductionReport(machine3, 12, 50, 2));

console.log(generateProductionReport(machine2, 15, 10, 2, 0));