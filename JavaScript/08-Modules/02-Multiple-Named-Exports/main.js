/*import { calculateTotalSalary, getEmployeeLevel } from "./salaryCalculator.js";

console.log(calculateTotalSalary(2000, 10)); // 2200
console.log(calculateTotalSalary(3000, 20)); // 3600
console.log(calculateTotalSalary(1500));     // 1650
console.log(calculateTotalSalary(2500, 0));  // 2500

console.log(getEmployeeLevel(3));           // Junior
console.log(getEmployeeLevel(5));           // Senior
console.log(getEmployeeLevel(7));           // Senior

console.log(calculateTotalSalary(-500)); // Invalid salary!
console.log(calculateTotalSalary(0));    // Invalid salary!*/

import {
    calculateTotalSalary as totalSalary,
    getEmployeeLevel as employeeLevel
} from "./salaryCalculator.js";

console.log(totalSalary(2000, 20));
console.log(employeeLevel(4));
console.log(totalSalary(3000));
console.log(employeeLevel(5));
console.log(calculateTotalSalary(2000, 10));