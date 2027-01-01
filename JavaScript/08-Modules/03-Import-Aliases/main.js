import {
    calculateCost as calculateMachineCost,
    calculateTime
} from "./machine.js";

import{
    calculateCost as calculateMaterialCost,
    calculateWeight
} from "./material.js";

const calculateProductionCost = (
    timePerPart, 
    quantity, 
    hourlyRate, 
    weightPerPart, 
    pricePerKg
) => {
    const totalMinutes = calculateTime(timePerPart, quantity);
    const totalHours = totalMinutes / 60;
    const machineCost = calculateMachineCost(totalHours, hourlyRate);
    const totalWeight = calculateWeight(weightPerPart, quantity);
    const materialCost = calculateMaterialCost(totalWeight, pricePerKg);
    return machineCost + materialCost;
};

/*console.log(calculateMachineCost(10, 100)); // 1000
console.log(calculateMachineCost(5));       // 400

console.log(calculateMaterialCost(50, 8));  // 400
console.log(calculateMaterialCost(20));     // 100

console.log(calculateTime(15, 40));         // 600
console.log(calculateWeight(2, 50));        // 100*/

console.log(calculateProductionCost(15, 40, 100, 2, 5));
// 1400

console.log(calculateProductionCost(15, 40, 100, 2, 5));        // 1400

console.log(calculateProductionCost(15, 40, 100, 2));           // 1400

console.log(calculateProductionCost(15, 40, undefined, 2, 5));  // 1200

console.log(calculateProductionCost(15, 40, undefined, 2));     // 1200

console.log(calculateProductionCost(15, 40, 0, 2, 0));          // 0