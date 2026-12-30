// Object destructuring | 2026-12-23

{
    const car = {
        brand: "Audi",
        model: "A5",
        year: 2015,
        color: "Black"
    };

    const { brand: manufacturer, year: productionYear, model } = car;

    console.log(manufacturer);
    console.log(productionYear);
    console.log(model);
}

{
    const car = {
        brand: "Audi",
        model: "A5",
        year: 2015,
        mileage: 0,
        color: null
    };

    const {
        brand = "BMW",
        year = 2020,
        mileage = 150000,
        color = "Black",
        transmission = "Automatic"
    } = car;

    console.log(brand);
    console.log(year);
    console.log(mileage);
    console.log(color);
    console.log(transmission);
}

{
    const employee = {
        name: "Amir",
        position: "CNC Programmer",
        salary: 2200,
        address: {
            city: "Bihać",
            country: "BiH"
        },
        experience: {
            years: 7,
            software: "ESPRIT"
        }
    };

    const {
        name: employeeName,
        position,
        salary: monthlySalary,
        address: {
            city: employeeCity,
        },
        experience: {
            years: yearsOfExperience,
            software
        },
        bonus: monthlyBonus = 0
    } = employee;

    console.log(employeeName);
    console.log(position);
    console.log(monthlySalary);
    console.log(employeeCity);
    console.log(yearsOfExperience);
    console.log(software);
    console.log(monthlyBonus);
    console.log(employee);
}
