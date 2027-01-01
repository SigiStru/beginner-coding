const calculateTime = (timePerPart, quantity) => timePerPart * quantity;

const calculateWeight = (weightPerPart, quantity) => weightPerPart * quantity;

const calculateMaterialCost = (weight, pricePerKg = 5) => weight * pricePerKg;

export { calculateTime, calculateWeight, calculateMaterialCost }; 

