// Property shorthand | 2026-12-29

{
    const createMachine = (brand, model, axes = 3, isActive = true) => ({
        brand,
        model,
        axes,
        isActive,
        isFiveAxis: axes === 5
    });

    const machine1 = createMachine("HAAS", "UMC-750", 5);
    const machine2 = createMachine("HAAS", "VF-6");
    const machine3 = createMachine("HAAS", "VR-11", 5, false);
    const machine4 = createMachine("HAAS", "VF-2", undefined, false);

    console.log(machine1);
    console.log(machine2);
    console.log(machine3);
    console.log(machine4);
}

{
    const createCNCMachine = (brand, model, axes = 3, workingHours = 0, isActive = true) => ({
        brand,
        model,
        axes,
        workingHours,
        isActive,
        isFiveAxis: axes === 5,
        needsService: workingHours >= 5000
    });

    const machine1 = createCNCMachine("HAAS", "UMC-750", 5, 6200);
    const machine2 = createCNCMachine("HAAS", "VF-6", 3, 3200);
    const machine3 = createCNCMachine("HAAS", "VR-11", 5, 5000, false);
    const machine4 = createCNCMachine("HAAS", "VF-2");

    const showMachineReport = ({
        brand,
        model,
        axes,
        workingHours,
        isActive,
        isFiveAxis,
        needsService }) =>
    `===== CNC MACHINE REPORT =====
    Machine: ${brand} ${model}
    Axes: ${axes}
Working hours: ${workingHours}
Status: ${isActive ? "Active" : "Inactive"}
    Five-axis machine: ${isFiveAxis ? "Yes" : "No"}
Service required: ${needsService ? "Yes" : "No"}
==============================`;

    console.log(showMachineReport(machine1));
    console.log(showMachineReport(machine2));
    console.log(showMachineReport(machine3));
    console.log(showMachineReport(machine4));
}
