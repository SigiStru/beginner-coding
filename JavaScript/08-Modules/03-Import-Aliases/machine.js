const calculateCost = (hours, hourlyRate = 80) => hours * hourlyRate;

const calculateTime = (timePerPart, quantity) => timePerPart * quantity;

export { calculateCost, calculateTime };