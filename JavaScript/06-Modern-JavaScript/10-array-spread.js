// Array spread | 2026-12-14

{
    const germanCars = ["Audi", "BMW", "Mercedes"];
    const japaneseCars = ["Toyota", "Honda", "Mazda"];

    const allCars = ["Volvo", ...germanCars, "Ford", ...japaneseCars, "Ferrari"];

    console.log(germanCars, "Njegova dužina je ", germanCars.length);
    console.log(japaneseCars, "Njegova dužina je: ", japaneseCars.length);
    console.log(allCars, "Njegova dužina je: ", allCars.length);

    const numbers = [10, 20, 30];

    const addNumbers = (a, b, c) => a + b + c;

    console.log(addNumbers(...numbers));
}

{
    const numbers = [10, 20];

    const addNumbers = (a = 5, b = 5, c = 5) => a + b + c;

    console.log(addNumbers(...numbers));
}

{
    const numbers = [10, 20, 30, 40, 50];

    const addNumbers = (a = 5, b = 5, c = 5, ...remainingNumbers) => {
        console.log(remainingNumbers);

        return a + b + c;
    };

    console.log(addNumbers(...numbers));
}
