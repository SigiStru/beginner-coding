
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Lookup Objects
    Practice exercises
*/

// 01 - Car brand country lookup

{
    let carBrands = {
        audi: "Germany",
        bmw: "Germany",
        toyota: "Japan",
        ford: "USA"
    };

    function getCarCountry(brand) {
        // Return the country or a default message
        return carBrands[brand] || "Unknown country";
    }

    console.log(getCarCountry("audi"));
    console.log(getCarCountry("toyota"));
    console.log(getCarCountry("ford"));
    console.log(getCarCountry("volvo"));
}
