// CINEMA TICKET SYSTEM//

const age = 17;
const hasTicket = true;
const isWeekend = true;
const movieType = "Action";

if (age >= 18 && hasTicket === true){
    console.log("Entry approved!");
}
else if(age < 18 && hasTicket === true){
    console.log("Entry approved with guardian!");
}
else{
    console.log("Entry denied!");
}

switch (movieType){
    case "Action":
        console.log("Action movie selected");
    break;
    case "Comedy":
        console.log("Comedy movie selected");
    break;
    case "Horror":
        console.log("Horror movie selected");
    break;
    default:
        console.log("Unknown movie type");
    break;
}

if(isWeekend === true){
    console.log("Weekend discount available!");
}