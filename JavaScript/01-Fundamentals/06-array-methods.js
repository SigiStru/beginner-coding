/* JAVASCRIPT FUNDAMENTALS — Array methods */

{
    // PUSH()
    // Vježba 1 1. Dodaj "Kiwi" na kraj niza pomoću push().2. Ispiši cijeli niz.3. Ispiši koliko sada ima voća koristeći length.//
    // 4. Ispiši posljednje voće koristeći length - 1. 5. Provjeri da li je posljednje voće "Kiwi" pomoću if/else.Ako jeste, ispiši:Kiwi 
    // is the last fruit U suprotnom: Kiwi is not the last fruit.

    let fruits = ["Apple", "Banana", "Orange"];
    fruits.push("Kiwi");
    console.log (fruits);
    console.log (fruits.length);
    console.log (fruits[fruits.length - 1]);
    if (fruits[fruits.length - 1 ] === "Kiwi"){
        console.log("Kiwi is the last fruit");
    }
    else{
        console.log("Kiwi is not the last fruit");
    }
}

{
    // Vježba 2 Dodavanje više elemenata pomoću push() zatim provjeravanje kako se mijenjanju .length i indeksi
    // 1. Pomoću push() dodaj u niz "Green", "Yellow" i "Black" odjednom.2. Ispiši cijeli niz pomoću console.log().3. Ispiši koliko niz
    //  sada ima elemenata pomoću length. 4. Ispiši "Green" koristeći indeks. 5. Ispiši posljednji element niza koristeći length - 1.
    // 6. Dodaj još jedan element "White" pomoću push(). 7. Ponovo ispiši dužinu niza (length). 8. Pomoću if/else provjeri da li je 
    // posljednji element niza "White".

    let colors = ["Red", "Blue"];
    colors.push("Green", "Yellow", "Black");
    console.log (colors);
    console.log(colors.length);
    console.log (colors[2]);
    console.log (colors[colors.length-1]);
    colors.push("White");
    console.log(colors);
    if(colors[colors.length-1] === "White"){
        console.log("White");
    }
    else{
        console.log ("It is not White");
    }
}

{
    // Vježba 3 Dodavanje elemenata pomocu uslova
    //Dodaj broj 50 u niz pomoću push(). 2. Dodaj broj 100 u niz pomoću push().3. Ispiši cijeli niz.4. Ispiši dužinu niza.//
    // 5. Ispiši posljednji broj u nizu koristeći length - 1. 6. Pomoću if/else provjeri da li je posljednji broj veći od 50.
    // Ako jeste, ispiši "Last number is greater than 50". - Ako nije, ispiši "Last number is not greater than 50".
    // Dodatni zadatak (ovaj je malo zanimljiviji) 7. Ako je posljednji broj veći od 50, dodaj broj 200 u niz pomoću push().
    // 8. Nakon provjere ponovo ispiši cijeli niz i njegov length.
    let numbers = [10, 25, 40];
    numbers.push(50);
    numbers.push(100);
    console.log(numbers);
    console.log(numbers.length);
    console.log(numbers[numbers.length-1]);
    if(numbers[numbers.length-1] > 50){
        console.log("Last number is greater than 50");
    }
    else {
        console.log("Last number is not greater than 50");
    }

    if(numbers[numbers.length-1] > 50){
        numbers.push(200);
    }
    console.log(numbers);
    console.log(numbers.length);
}

{
    //Vježba 4 1.Dodaj broj 60 pomoću push(). 2. Ispiši cijeli niz pomoću console.log(). 3.Ispiši koliko niz ima elemenata koristeći length.
    // 4. Ispiši posljednji element pomoću: numbers[numbers.length - 1] 5.Pomoću if/else provjeri da li je posljednji broj veći
    //  ili jednak 50 - Ako jeste, ispiši: Number is 50 or greater - Ako nije, ispiši: Number is less than 50//
    // 6. Dodavanje broja na osnovu uslova Sada napravi drugi if/else:- Ako je posljednji broj veći ili jednak 50,
    //  dodaj broj 100 u niz pomoću push().- Ako nije, dodaj broj 5 u niz pomoću push().7. Završni ispisNa kraju ispiši:- cijeli niz
    // - dužinu niza- posljednji element niza

    let numbers = [15, 30, 45];
    numbers.push(60);
    console.log(numbers);
    console.log(numbers.length);
    console.log(numbers[numbers.length-1]);
    if(numbers[numbers.length-1] >= 50){
        console.log("Number is 50 or greater");
    }
    else {
        console.log("Number is less than 50");
    }
    if(numbers[numbers.length-1] >= 50){
        numbers.push(100);
    }
    else{
        numbers.push(5);
    }
    console.log(numbers);
    console.log(numbers.length);
    console.log(numbers[numbers.length-1]);
}

{
    // Vježba 5 1. Pomoću push() dodaj broj 45 u niz. 2. Pomoću if/else provjeri da li je posljednji broj veći od 40.- Ako jeste, ispiši 
    // "Number is greater than 40".- Ako nije, ispiši "Number is 40 or less".3. Napravi novi if/else:- Ako je posljednji broj veći od 40,
    //  dodaj 100 u niz.- Ako nije, dodaj 5 u niz. 4. Ispis nakon druge provjere Ispiši:- cijeli niz- length- posljednji element
    // 5. Treća provjera – sada malo razmišljanja 🧠 Nakon što se izvrši prethodni push(), napravi još jedan if/else koji provjerava
    //  posljednji element niza:- Ako je posljednji element jednak 100, dodaj 200.- Ako nije jednak 100, dodaj 10.6. Završni ispis
    // Ponovo ispiši:- cijeli niz- dužinu niza - posljednji element

    let numbers = [10, 20, 35];
    numbers.push(45);
    if(numbers[numbers.length-1] > 40){
        console.log("Number is greater than 40");
    }
    else{
        console.log("Number is 40 or less");
    }
    if(numbers[numbers.length-1] > 40){
        numbers.push(100);
    }
    else{
        numbers.push(5);
    }
    console.log(numbers);
    console.log(numbers.length);
    console.log(numbers[numbers.length-1]);

    if(numbers[numbers.length-1] === 100){
        numbers.push(200);
    }
    else{
        numbers.push(10);
    }
    console.log(numbers);
    console.log(numbers.length);
    console.log(numbers[numbers.length-1]);
}

{
    // Niz se mijenja tokom izvršavanja programa, a svaki sljedeći uslov može koristiti te promjene.

    // POP()
    // Vježba 1 Uradi sljedeće: 1. Ispiši cijeli niz. 2. Ispiši koliko niz ima elemenata. 3. Pomoću pop() ukloni posljednji automobil.
    // 4. Ponovo ispiši cijeli niz. 5. Ponovo ispiši length. 6. Ispiši posljednji automobil koji je sada ostao u nizu, koristeći length - 1.
    // 7. Koristeći pop(), ukloni još jedan automobil. 8. Ispiši automobil koji je uklonjen, ali tako da ga sačuvaš u varijabli. 
    // 9. Ispiši niz nakon drugog uklanjanja.

    let cars = ["BMW", "Audi", "Mercedes", "Volkswagen", "Toyota"];
    console.log(cars);
    console.log(cars.length);
    cars.pop();
    console.log(cars);
    console.log(cars.length);
    console.log(cars[cars.length-1]);
    let removedCar = cars.pop();        // pop() uklanja poslednji automobil iz niza i vrijednost automobila se smiješta u varijablu removedCar
    console.log(removedCar);
    console.log(cars);
}

{
    // SHIFT()
    // Vježba Zadaci 1. Ispiši cijeli niz cities. 2. Ispiši length niza. 3. Pomoću shift() ukloni prvi grad. 4. Ponovo ispiši cijeli niz.
    // 5. Ponovo ispiši length. 6. Ispiši prvi grad koji je sada ostao u nizu, koristeći indeks 0. 7. Pomoću shift() ukloni još jedan grad,
    //  ali uklonjeni grad sačuvaj u varijabli removedCity. 8. Ispiši removedCity. 9. Ispiši konačni niz cities.

    let cities = ["Sarajevo", "Bihać", "Mostar", "Tuzla", "Zenica"];
    console.log(cities);              // Ispisuje cijeli niz
    console.log(cities.length);       // 5
    cities.shift();                   // Uklanja prvi element niza "Sarajevo"
    console.log(cities);             // "Bihać", "Mostar" , "Tuzla", "Zenica"
    console.log(cities.length);       // 4
    console.log(cities[0]);           // Bihać
    let removedCity = cities.shift(); // removedCity = "Bihać"
    console.log(removedCity);         // Ispisuje "Bihać"
    console.log(cities);              // "Mostar", "Tuzla", "Zenica"
}

{
    // UNSHIFT()
    // Uradi sljedeće: 1. Ispiši cijeli niz.2. Ispiši length.3. Pomoću unshift() dodaj "BMW" na početak niza.4. Ispiši cijeli niz.
    // 5. Ispiši novi length.6. Ispiši prvi automobil koristeći indeks 0.7. Pomoću unshift() dodaj "Toyota" i "Skoda" odjednom na početak niza.
    // 8. Ispiši cijeli niz.9. Ispiši posljednji automobil koristeći length - 1.10. Pomoću if/else provjeri da li je prvi automobil 
    // u nizu "Skoda".Ako je uslov tačan, ispiši:"Skoda is the first car"U suprotnom:"Skoda is not the first car"

    let cars = ["Audi", "Mercedes", "Volkswagen"];
    console.log(cars);
    console.log(cars.length);
    cars.unshift("BMW");
    console.log ("Novi niz je " + cars);
    console.log("Nova duzina niza je: " + cars.length);
    console.log("Prvi automobil je: " + cars[0]);
    cars.unshift("Toyota", "Skoda");
    console.log("Novi niz izgleda: " + cars);
    console.log("Posljednji automobil je: " + cars[cars.length-1]);
    if(cars[0] === "Skoda"){
        console.log("Skoda is the first car.");
    }
    else {
        console.log("Skoda is not the first car.");
    }
}

{
    // KOMBINACIJA SVE 4 FUNKCIJE

    // Zadaci 1. Ispiši cijeli niz.2. Ispiši koliko niz ima elemenata (length).3. Pomoću push() dodaj "Kiwi" i "Mango" na kraj niza.
    // 4. Ispiši cijeli niz nakon dodavanja.5. Pomoću unshift() dodaj "Strawberry" na početak niza.6. Ispiši cijeli niz nakon dodavanja.
    // 7. Pomoću pop() ukloni posljednji element niza, ali ga sačuvaj u varijabli removedFruit.8. Ispiši removedFruit.9. Ispiši cijeli 
    // niz nakon uklanjanja.10. Pomoću shift() ukloni prvi element niza, ali ga sačuvaj u varijabli firstRemovedFruit.
    // 11. Ispiši firstRemovedFruit.12. Ispiši konačni niz.13. Ispiši konačni length.14. Pomoću if/else provjeri da li je posljednji 
    // element niza "Orange".Ako jeste, ispiši:"Orange is the last fruit" Ako nije, ispiši:"Orange is not the last fruit"

    let fruits = ["Apple", "Banana", "Orange"];
    console.log("Cijeli niz glasi: " + fruits);
    console.log("Niz ima: " + fruits.length +" elementa");
    fruits.push("Kiwi", "Mango");
    console.log("Novi niz izgleda: " + fruits);
    fruits.unshift("Strawberry");
    console.log("Novi niz izgleda: " + fruits);
    let removedFruit = fruits.pop();
    console.log("Uklonjeno voće je: " + removedFruit);
    console.log("Cijeli niz sad izgleda: " + fruits);
    let firstRemovedFruit = fruits.shift();
    console.log("Izbačeno voće sad je: " + firstRemovedFruit);
    console.log("Konačni niz izgleda ovako: " + fruits);
    console.log("Niz sad ima: " + fruits.length + " elementa");
    if(fruits[fruits.length - 1] === "Orange" ){
        console.log("Orange is the last fruit.");
    }
    else{
        console.log("Orange is not last fruit.");
    }
}

{
    // SPLICE () brisanje elemenata
    //Uradi sljedeće:1. Ispiši cijeli niz.2. Ispiši length.3. Pomoću splice() ukloni "Mercedes" iz niza.4. Ispiši novi niz.
    // 5. Ispiši novi length.6. Pomoću splice() ukloni "Volkswagen" i "Toyota" odjednom.7. Sačuvaj uklonjene automobile 
    // u varijablu removedCars.8. Ispiši removedCars.9. Ispiši konačni niz cars.10. Ispiši konačni length.11. Pomoću if/else provjeri da 
    // li je "Skoda" posljednji automobil u nizu.

    let cars = ["BMW", "Audi", "Mercedes", "Volkswagen", "Toyota", "Skoda"];
    console.log("Cijeli niz izgleda ovako: " + cars);
    console.log("Dužina niza je: " + cars.length);
    cars.splice(2,1);
    console.log("Novi niz izgleda: " + cars);
    console.log("Nova dužina niza je: " + cars.length);
    let removedCars = cars.splice(2,2);
    console.log(removedCars);
    console.log("Konačni niz izgleda ovako: " + cars);
    console.log("Dužina niza je: " + cars.length);
    if(cars[cars.length-1] === "Skoda"){
        console.log("Skoda je posljednje auto u nizu.");
    }
    else{
        console.log("Skoda nije posljednje auto u nizu.");
    }
}

{
    // SPLICE() dodavanje elemenata na određeni indeks
    // Zadaci 1. Ispiši cijeli niz cities. 2. Ispiši broj gradova. 3. Dodaj "Bihać" na indeks 1, bez brisanja elemenata.
    // 4. Ispiši ponovo cijeli niz. 5. Dodaj "Banja Luka" i "Travnik" na indeks 3, u jednom pozivu splice(), bez brisanja elemenata.
    // 6. Ispiši cijeli niz.7. Ispiši dužinu niza.8. Ispiši grad koji se nalazi na indeksu 3.9. Pomoću if/else provjeri da li se
    //  "Banja Luka" nalazi na indeksu 3. Ako se nalazi, ispiši "Banja Luka is at index 3", a ako ne, ispiši "Banja Luka is not at index 3".

    let cities = ["Sarajevo", "Mostar", "Tuzla", "Zenica"];
    console.log("Cijeli niz izgleda ovako: " + cities);
    console.log("Broj gradova je: " + cities.length);
    cities.splice(1,0,"Bihać");
    console.log("Niz sad izgleda ovako: " + cities);
    cities.splice(3,0,"Banja Luka", "Travnik");
    console.log("Niz sad izgleda ovako: " + cities);
    console.log("Dužina niza je: " + cities.length);
    console.log("Grad koji se nalazi na indeksu 3 je: " + cities[3]);
    if("Banja Luka" === cities[3]){
        console.log ("Banja Luka is at index 3");
    }
    else{
        console.log("Banja Luka is not at index 3");
    }
}

{
    // SPLICE() Zamjena elemenata
    // Zadaci 1. Ispiši cijeli niz. 2. Ispiši dužinu niza. 3. Pomoću splice() zamijeni "Mercedes" sa "Opel".4. Ispiši novi niz.
    // 5. Pomoću splice() zamijeni "Toyota" sa "Peugeot".6. Sačuvaj element koji je uklonjen prilikom druge zamjene 
    // u varijablu removedCar. 7. Ispiši removedCar. 8. Ispiši novi niz. 9. Ispiši novu dužinu niza. 10. Pomoću if/else provjeri 
    // da li se "Peugeot" nalazi na indeksu 4. Ako se nalazi, ispiši:"Peugeot is at index 4"U suprotnom:"Peugeot is not at index 4"

    let cars = ["BMW", "Audi", "Mercedes", "Volkswagen", "Toyota", "Skoda"];
    console.log("Cijeli niz izgleda ovako: " + cars);
    console.log("Dužina niza je: " + cars.length);
    cars.splice(2,1,"Opel");
    console.log("Novi niz izgleda ovako: " + cars);
    let removedCar = cars.splice(4,1,"Peugeot");
    console.log("Uklonjeno auto je: " + removedCar);
    console.log("Novi niz sad izgleda ovako: " + cars);
    console.log("Nova dužina niza je: " + cars.length);    // Dužina niza je nepromjenjena jer nismo dodali niti uklonili već zamijenili
    if("Peugeot" === cars[4]){
        console.log("Peugeot is at index 4");
    }
    else{
        console.log("Peugeot is not at index 4");
    }
}

{
    // SLICE()
    // Zadaci 1. Ispiši cijeli niz. 2. Ispiši dužinu niza. 3. Pomoću slice() izdvoji "Audi", "Mercedes" i "Volkswagen" i sačuvaj ih u
    //  varijablu selectedCars. 4. Ispiši selectedCars. 5. Ispiši dužinu niza selectedCars.6. Pomoću slice() izdvoji posljednja tri 
    // automobila i sačuvaj ih u varijablu lastCars. 7. Ispiši lastCars. 8. Ispiši originalni niz cars i provjeri da li je ostao 
    // nepromijenjen.9. Pomoću if/else provjeri da li se "Skoda" nalazi u lastCars na indeksu 1. Ako se nalazi, ispiši:
    // "Skoda is at index 1"U suprotnom ispiši:"Skoda is not at index 1"

    let cars = ["BMW", "Audi", "Mercedes", "Volkswagen", "Toyota", "Skoda", "Opel"];
    console.log("Cijeli niz je: " + cars);
    console.log("Dužina niza je: " + cars.length);
    let selectedCars = cars.slice(1,4);
    console.log(selectedCars);
    console.log("Dužina niza selectedCars je: " + selectedCars.length);
    let lastCars = cars.slice(-3);
    console.log("Posljednja 3 automobila su: " + lastCars);
    if (cars[0] === "BMW" && cars[1] === "Audi" && cars[2] === "Mercedes" && cars[3] === "Volkswagen" && cars[4] === "Toyota" && cars[5] === "Skoda" && cars[6] === "Opel" )
        {
        console.log ("Niz je ostao nepromjenjen.");
    }
    else {
        console.log("Niz se promijenio");
    }
    if("Skoda" === lastCars[1]){
        console.log("Skoda is at index 1");
    }
    else {
        console.log("Skoda is not at index 1");
    }
}

{
    //1. Početni niz 1. Ispiši cijeli niz. 2. Ispiši dužinu niza. 3. Ispiši automobil na indeksu 2 .
    // 4. Ispiši posljednji automobil u nizu koristeći cars.length. 2. Dodavanje elemenata 5. Dodaj "Opel" i "Peugeot" na kraj niza.
    // 6. Ispiši novi niz i njegovu dužinu. 7. Dodaj "Fiat" na početak niza. 8. Ispiši novi niz.3. Uklanjanje elemenata
    // 9. Ukloni posljednji automobil iz niza i sačuvaj ga u varijablu removedCar.10. Ispiši removedCar.11. Ukloni prvi automobil 
    // iz niza i sačuvaj ga u varijablu firstRemovedCar.12. Ispiši firstRemovedCar.13. Ispiši trenutni niz i njegovu dužinu.
    // 4. Rad sa splice() 14. Ukloni "Mercedes" iz niza pomoću splice() i sačuvaj uklonjeni automobil u varijablu spliceRemovedCar.
    // 15. Ispiši spliceRemovedCar.16. Dodaj "Volvo" na indeks 2, bez uklanjanja drugih elemenata.17. Ispiši novi niz.
    // 5. Rad sa slice()18. Izdvoji prva tri automobila iz trenutnog niza i sačuvaj ih u firstThreeCars.
    // 19. Izdvoji posljednja dva automobila i sačuvaj ih u lastTwoCars.20. Ispiši oba nova niza.21. Ispiši dužinu oba nova niza.
    // 22. Ispiši originalni niz cars i provjeri da li je ostao nepromijenjen nakon korištenja slice().6. if/else provjere
    // 23. Provjeri da li je "Volvo" na indeksu 2. Ako jeste, ispiši:Volvo is at index 2U suprotnom:Volvo is not at index 2
    // 24. Provjeri da li je posljednji automobil u lastTwoCars "Skoda". Ako jeste, ispiši:Skoda is the last carU suprotnom:Skoda is not the last 

    // Prvi dio vježbe
    let cars = ["BMW", "Audi", "Mercedes", "Volkswagen", "Toyota", "Skoda"];
    console.log("Cijeli niz je: " + cars);
    console.log("Dužina niza je: " + cars.length);
    console.log("Automobil na indeksu 2 je: " + cars[2]);
    console.log("Posljednji automobil u nizu je: " + cars[cars.length-1]);

    // Drugi dio vježbe
    cars.push("Opel", "Peugeot");
    console.log("Novi niz je: " + cars + " a njegova dužina je: " + cars.length);
    cars.unshift("Fiat");
    console.log("Novi niz je: " + cars);

    // Treći dio vježbe
    let removedCar = cars.pop();
    console.log("Izbačeno auto je: " + removedCar);
    let firstRemovedCar = cars.shift();
    console.log("Prvo izbačeno auto je: " + firstRemovedCar);
    console.log("Trenutni niz je: " + cars + " a njegova dužina je " + cars.length);

    // Četvrti dio vježbe
    let spliceRemovedCar = cars.splice(2,1);
    console.log(spliceRemovedCar);
    cars.splice(2,0,"Volvo");
    console.log("Novi niz je: " + cars);

    // Peti dio vježbe
    let firstThreeCars = cars.slice(0,3);
    let lastTwoCars = cars.slice(-2);
    console.log("Prva tri automobila su: " + firstThreeCars);
    console.log("Zadnja dva automobila su " + lastTwoCars);
    console.log("Dužina prvog niza je: " + firstThreeCars.length + ", Dužina drugog niza je: " + lastTwoCars.length);
    console.log("Niz cars nakon slice je: " + cars);  // Ostao je nepromjenjen

    // Šesti dio vježbe
    if(cars[2] === "Volvo"){
        console.log ("Volvo is at index 2");
    }
    else{
         console.log ("Volvo is not at index 2");
    }
    if (lastTwoCars[lastTwoCars.length-1] === "Skoda"){
        console.log ("Skoda is the last car");
    }
    else{
        console.log("Skoda is not the last car");
    }
}
