// JSON(JAVASCRIPT OBJECT NOTATION) = is a file format that is commonly used in transporting data , via API or other means
// used for exhanging data between a server and a web application


// NOTE ALL KEYS MUST BE IN DOUBLE QOUTES if not Double qoutes it is considered a JAVASCRIPT OBJECT and to make it string just use STRINGIFY method
// JSON must be string since it is Strict

/*JSON needs to be a string because networks transmit data as text, making it easier to send and receive between a client and a server. 
It is also stored as a string in databases and local storage since these systems do not support direct object storage. 
Additionally, using a string format ensures compatibility across different programming languages, allowing seamless data exchange. 
In JavaScript, 
JSON objects must be converted to a string using JSON.stringify() before transmission or storage and then parsed back into an object using JSON.parse() when needed.
 */


//JSON EXAMPLE
// you can also have array inside json

let person = { //JSON NAME
    firstName: "Sean",
    lastName: "Sta Ana",
    age: 20,
    bloodtype: "AB" , 
    sex : "male",
    hobbies: ["coding", "eating", "sleeping"]
};

console.log(person);

//JSON STRUCTURE - A JSON DATA shoul have a key|value pair and a colon : in the middle

//JSONs should be sorrounded by {} curly braces

let student ={studentName : "Sean"};

//JSON can have multiple JSON Data by using commas as seperators
//Dont duplicate key and also key is case sensitive

//JSON can also as JSONs as its value or nested JSON


// EXAMPLE OF JSON with array and Nested Json
console.log("EXAMPLE OF JSON with array and Nested Json");
let people ={
    
    firstName: "gWen",
    lastName: "Apuli",
    age: 20,
    bloodtype: "AB" , 
    sex : "female",
    hobbies: ["coding", "eating", "sleeping"] , // ARRAY in JSon as Key|array Value
    
    pets:{ //nested JSON - a JSON inside a Json
        pet1:{
            petname : "tasha",
            type : "cat"
        },
        pet2:{
            petname : "chibi",
            type : "cat"
        },
        pet3:{
            petname : "chowlong",
            type : "cat"
        },
        pet4:{
            petname : "honey",
            type : "dog"
        }
    }

}
console.log(people);


// JSON READ - you can READ SPECIFIC VALUES of a JSON by using its KEY sorrounded by []

// KEY is very important it allows us to access is paired value using key itself
console.log("READING A JSON");

let human= {
    firstName : "Mary loi yves",
    lastName : "Ricalde",
    age : 22
};

console.log(human["firstName"]);
console.log(human["lastName"]);
console.log(human["age"]);

// You can also read specific value of JSON by dot notation or by using a period followed by the key

console.log("Reading using dot notation");
let things = {
    item : "Cellphone",
    color : "black",
    brand : "Iphone",
    0 : "a number"
};

// but this only works on a "String" Key
// if your Key is Number use [] brackets
console.log(things.item);
console.log(things.color);
console.log(things.brand);
console.log(things[0]);

//Reading or Accesing array value in a json

console.log("Reading Array");

let Myself = { //JSON name
firstName : "Sean Chandrick",
lastName : "Sta Ana",
age : 20 ,
pets:{
    pet1:{
        petName: "tasha"},
    pet2:{
        petname: "boogy"
    },
    petBreed: ["corgi" , "Bulldog" , "chow spitz" , "Golden Retriever"]
},
hobbies : ["Coding", "Eating", "Sleeping"]
};

console.log(Myself["hobbies"][1]);
console.log(Myself.hobbies[0]);
console.log(Myself.hobbies[2])
console.log(Myself.pets.pet1.petName); //accesing nested JSON
console.log(Myself.pets.petBreed[2]); // accesing array index inside a nested JSON using dot notation
Myself.hobbies[1] = "Playing"; // update array
console.log(Myself.hobbies[1]);


// You can read JSON values in a JSON by using its key and accessing it normally by key
//acesss BOOGY in the nested JSON
console.log(Myself["pets"]["pet2"]["petname"]);

// its your preference which way you want to use either dotnotation or this one
console.log(Myself.pets.pet2.petname) //dot notation

//JSON update - you can Update specifi values of JSON by using its key sorrounded by [] and assigning value to it
console.log("JSON update");

//UPDATING the exisiting value of age in Myself JSON
Myself["age"] = 21;
console.log(Myself.age); // it updates to new value

//CREATING New "Key-Value" pair in JSON
Myself.MiddleName = "Balbuena"; // it creates new "key-value" in JSON using dot notation
console.log(Myself.MiddleName); 
console.log(Myself);

//JSON STRINGIFY - Convert jSON into a String by using JSON stringify();
console.log("JSON STRINGIFY")
let Boy1 = {

    firstName: "Karl",
    lastName: "ILigan",
    age:22
}
console.log(Boy1);
let strBoy1 = JSON.stringify(Boy1); //converts the JSON into a String now we can use the STRING Methods that is allowed in String
console.log(strBoy1);

//JSON PARSING - Convert Valid String into JSON by Using JSON.parse() method.
console.log("JSON PARSING");

let parseBoy2 = JSON.parse(strBoy1); //converts valid string back into JSON
console.log(parseBoy2);

// ARRAY OF JSON'S - You can also create Array of JSON's Which can be manipulated the same as other arrays
console.log("Array Of JSON's");

let peoples = [
    {
        "firstName": "Sean",
        "lastName": "Sta Ana",
        "age": 20,
        "bloodType": "AB",
        "sex": "male",
        "hobbies": ["coding", "eating", "sleeping"]
    },
    {
        "firstName": "Jane",
        "lastName": "Doe",
        "age": 25,
        "bloodType": "O",
        "sex": "female",
        "hobbies": ["reading", "traveling", "swimming"]
    },
    {
        "firstName": "John",
        "lastName": "Smith",
        "age": 30,
        "bloodType": "B",
        "sex": "male",
        "hobbies": ["gaming", "cycling", "hiking"]
    }
];

console.log(peoples); // Output the array of JSON objects
console.log(peoples[0].hobbies[2]);
console.log(peoples[2].hobbies[2]);


/* CHALLENGE -  Create array of JSONS and iterate the array
and display all its values in a orderly way */

// ITERATE USING FOR-IN loop
console.log(`USING FOR LOOP`);
for(i = 0 ; i < peoples.length ; i++){
    console.log(peoples[i].firstName);
    console.log(peoples[i].lastName);
    console.log(peoples[i].age);
    console.log(peoples[i].bloodType);
    console.log(peoples[i].sex);
    console.log(peoples[i].hobbies);
}


console.log("USING FOR-IN LOOP")
for(let j in peoples){
    console.log(peoples[j].firstName);
    console.log(peoples[j].lastName);
    console.log(peoples[j].age);
    console.log(peoples[j].bloodType);
    console.log(peoples[j].sex);
    console.log(peoples[j].hobbies);
    
}