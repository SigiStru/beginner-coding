// Object spread | 2026-12-22

{
    const employee = {
        name: "Amir",
        position: "CNC Operator",
        salary: 1800,
        experience: 5
    };

    const promotedEmployee = {
        ...employee,
        position: "CNC Programmer",
        salary: employee.salary * (15 / 100) + employee.salary,
        isPromoted: true
    };

    console.log(employee);
    console.log(promotedEmployee);
}

{
    const employee = {
        name: "Amir",
        salary: 1800,
        address: {
            city: "Bihać",
            country: "BiH"
        }
    };

    const newEmployee = {

        ...employee,
        address: {...employee.address}
    };

    newEmployee.salary = 2200;
    newEmployee.address.city = "Sarajevo";

    console.log(employee.salary);           // 1800
    console.log(newEmployee.salary);        // 2200

    console.log(employee.address.city);
    console.log(newEmployee.address.city);

    console.log(employee === newEmployee);
    console.log(employee.address === newEmployee.address);
}

{
    const car = {
        brand: "Audi",
        model: "A5",
        year: 2015,
        engine: {
            type: "Diesel",
            horsepower: 190
        },
        equipment: ["Navigation", "Parking sensors"]
    };

    const upgradedCar = {
        ...car,
        year: 2020,
        engine: { ...car.engine },
        equipment: [...car.equipment],
    };

    upgradedCar.engine.horsepower = 220;
    upgradedCar.equipment.push("Heated seats");

    console.log(upgradedCar);
    console.log(car);

    console.log(car === upgradedCar);
    console.log(car.engine === upgradedCar.engine);
    console.log(car.equipment === upgradedCar.equipment);
    console.log(car.brand === upgradedCar.brand);
}
