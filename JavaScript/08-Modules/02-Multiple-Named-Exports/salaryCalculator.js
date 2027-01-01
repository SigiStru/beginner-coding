const calculateBonus = (salary, percentage = 10) => 
    salary * (percentage / 100);


const calculateTotalSalary = (salary, percentage) => {
    if (salary <= 0) {
        return "Invalid salary!";
    }

    return salary + calculateBonus(salary, percentage);
};

const isSenior = experience => experience >= 5;

const getEmployeeLevel = experience => isSenior(experience) ? "Senior" : "Junior";

export { calculateTotalSalary, getEmployeeLevel };
