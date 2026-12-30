// Parameter destructuring | 2026-12-24

const employee = {
    name: "Amir",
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

const showEmployee = ({
    name = "Unknown",
    address: { city = "Unknown" } = {},
    experience: { years = 0, software = "None" } = {}
} = {}) => {
    console.log(name);
    console.log(city);
    console.log(years);
    console.log(software);
};

showEmployee(employee);
showEmployee({ name: "Adnan" });
showEmployee();
