
/*
    JAVASCRIPT FUNDAMENTALS
    Topic: Record Collection
    Combined practice exercises

    Concepts:
    - Objects and nested objects
    - Arrays
    - Functions and parameters
    - Dynamic property access
    - Conditional statements
    - hasOwnProperty()
    - push()
    - delete
    - Return values
*/

// 01 - Record Collection

{
    let collection = {
        "1001": {
            album: "Thriller",
            artist: "Michael Jackson",
            tracks: ["Thriller", "Beat It", "Billie Jean"]
        },
        "1002": {
            album: "Back in Black",
            artist: "AC/DC",
            tracks: ["Hells Bells", "Shoot to Thrill", "Back in Black"]
        },
        "1003": {
            album: "1999",
            artist: "Prince"
        },
        "1004": {
            album: "ABBA Gold",
            artist: "ABBA",
            tracks: ["Dancing Queen", "Mamma Mia", "The Winner Takes It All"]
        },
        "1005": {
            album: "Nevermind",
            artist: "Nirvana",
            tracks: ["Smells Like Teen Spirit", "Come as You Are"]
        }
    };

    function updateRecords(id, prop, value) {

        // Delete a property if the value is an empty string

        if (value === "") {
            delete collection[id][prop];
        }

        // Handle track updates

        else if (prop === "tracks") {
            if (collection[id].hasOwnProperty("tracks")) {
                collection[id][prop].push(value);
            }
            else {
                collection[id][prop] = [value];
            }
        }

        // Update or add other properties

        else {
            collection[id][prop] = value;
        }

        return collection;
    }

    // Test 1 - Update an artist

    updateRecords("1001", "artist", "Prince");
    console.log(collection["1001"].artist);

    // Test 2 - Add a track to an existing array

    updateRecords("1001", "tracks", "Smooth Criminal");
    console.log(collection["1001"].tracks);

    // Test 3 - Create a new tracks array

    updateRecords("1003", "tracks", "Purple Rain");
    console.log(collection["1003"].tracks);

    // Test 4 - Delete a property

    updateRecords("1001", "artist", "");
    console.log(collection["1001"].artist);
}

// 02 - My Music Collection

{
    let musicCollection = {
        "2001": {
            album: "The Eminem Show",
            artist: "Eminem",
            tracks: ["Without Me", "Sing for the Moment"]
        },
        "2002": {
            album: "Hybrid Theory",
            artist: "Linkin Park",
            tracks: ["In the End", "Crawling"]
        },
        "2003": {
            album: "Future Nostalgia",
            artist: "Dua Lipa"
        }
    };

    function updateMusicCollection(id, prop, value) {

        // Delete a property if the value is an empty string

        if (value === "") {
            delete musicCollection[id][prop];
        }

        // Check if the property is tracks

        else if (prop === "tracks") {

            // Add a track if the array already exists

            if (musicCollection[id].hasOwnProperty("tracks")) {
                musicCollection[id][prop].push(value);
            }

            // Create a new array if tracks does not exist

            else {
                musicCollection[id][prop] = [value];
            }
        }

        // Update or add other properties

        else {
            musicCollection[id][prop] = value;
        }

        return musicCollection;
    }

    // Test 1 - Update an artist

    updateMusicCollection("2001", "artist", "50 Cent");
    console.log(musicCollection["2001"].artist);

    // Test 2 - Add a track to an existing array

    updateMusicCollection("2002", "tracks", "Numb");
    console.log(musicCollection["2002"].tracks);

    // Test 3 - Create a new tracks array

    updateMusicCollection("2003", "tracks", "Levitating");
    console.log(musicCollection["2003"].tracks);

    // Test 4 - Delete a property

    updateMusicCollection("2001", "artist", "");
    console.log(musicCollection["2001"].artist);
}
