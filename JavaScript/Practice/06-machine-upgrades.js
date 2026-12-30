// Machine upgrades | 2026-12-24

const machine = {
    brand: "HAAS",
    model: "UMC 750",
    year: 2020,
    specifications: {
        axes: 5,
        spindleSpeed: 12000
    },
    control: {
        type: "HAAS",
        software: "ESPRIT"
    },
    tools: ["Drill", "End Mill", "Face Mill"]
};

const getMachineInfo = ({
    brand: manufacturer = "Unknown",
    model = "Unknown",
    year: productionYear = 0,
    specifications:{ axes = 3, spindleSpeed = 8000 } = {},
    control: { software: camSoftware = "None"} = {}
} = {}) => {

    return {
        manufacturer,
        model,
        productionYear,
        axes,
        spindleSpeed,
        camSoftware
    };
};

console.log(getMachineInfo(machine));
console.log(getMachineInfo({brand: "DMG MORI"}));
console.log(getMachineInfo());

const { brand: manufacturer, model, ...machineDetails } = machine;
machineDetails.specifications = { ...machine.specifications };
machineDetails.control = { ...machine.control };
machineDetails.tools = [...machine.tools];

machineDetails.year = 2026;
machineDetails.specifications.spindleSpeed = 15000;
machineDetails.control.software = "Mastercam";
machineDetails.tools.push("Thread Mill");

console.log(machine);
console.log(machineDetails);

console.log(machine === machineDetails);
console.log(machine.specifications === machineDetails.specifications);
console.log(machine.control === machineDetails.control);
console.log(machine.tools === machineDetails.tools);
