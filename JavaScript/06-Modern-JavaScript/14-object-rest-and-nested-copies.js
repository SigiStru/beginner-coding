// Object rest and nested copies | 2026-12-23

{
    const car = {
        brand: "Audi",
        model: "A5",
        year: 2015,
        engine: {
            type: "Diesel",
            horsepower: 190
        }
    };

    const { brand: manufacturer, model, ...carDetails } = car;

    carDetails.year = 2020;
    carDetails.engine.horsepower = 220;

    console.log(manufacturer);
    console.log(carDetails);
    console.log(car);
}

{
    const laptop = {
        brand: "Lenovo",
        model: "ThinkPad",
        price: 1500,
        specifications: {
            ram: 16,
            storage: 512
        },
        accessories: ["Mouse", "Charger"]
    };

    const { brand: manufacturer, model, ...laptopDetails} = laptop;
    laptopDetails.specifications = {...laptop.specifications};
    laptopDetails.accessories = [...laptop.accessories];

    laptopDetails.price = 1800;
    laptopDetails.specifications.ram = 32;
    laptopDetails.accessories.push("Keyboard");

    console.log(laptop);
    console.log(laptopDetails);

    console.log(laptop.price);
    console.log(laptopDetails.price);

    console.log(laptop.specifications.ram);
    console.log(laptopDetails.specifications.ram);

    console.log(laptop.accessories.length);
    console.log(laptopDetails.accessories.length);

    console.log(laptop.specifications === laptopDetails.specifications);
    console.log(laptop.accessories === laptopDetails.accessories);
}
