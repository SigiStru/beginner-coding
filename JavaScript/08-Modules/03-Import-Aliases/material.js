const calculateCost = (weight, pricePerKg = 5) => weight * pricePerKg;

const calculateWeight = (weightPerPart, quantity) => weightPerPart * quantity;

export { calculateCost, calculateWeight };