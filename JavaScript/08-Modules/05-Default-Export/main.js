import CncMachine from "./Machine.js";

const machine1 = new CncMachine("HAAS", "UMC-750", 4500, 100);
const machine2 = new CncMachine("HAAS", "VF-6", 3000);

console.log(machine1.machineName);
console.log(machine1.totalCost);
console.log(machine1.needsService);

machine1.workingHours = 6000;

console.log(machine1.totalCost);
console.log(machine1.needsService);

machine1.workingHours = -500;
machine1.workingHours = 2000;

console.log(machine1.workingHours);
console.log(machine2.totalCost);

console.log(typeof CncMachine);             // function
console.log(typeof machine1);               // object
console.log(machine1 === machine2);         // false
console.log(machine1.constructor.name);     // Machine machine1.constructor referenca na klasu Machine

const machine3 = new CncMachine("HAAS", "VR-11", -500, 120);
console.log(machine3.workingHours);

console.log(machine1.constructor === CncMachine);
console.log(machine1.constructor === machine2.constructor);