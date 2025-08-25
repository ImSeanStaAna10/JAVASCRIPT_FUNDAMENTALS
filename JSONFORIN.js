
let person = { //JSON NAME
    firstName: "Sean",
    lastName: "Sta Ana",
    age: 20,
    bloodtype: "AB" , 
    sex : "male",
    hobbies: ["coding", "eating", "sleeping"]
};

// iterate keys using for in loop also declared variable like i serves as key
for(let i in person){
    console.log(`${i}: ${person[i]}`);
}


//Objecy.keys() - method that returns keys of JSON in ARRAY format
console.log("OBJECT.KEYS METHOD");
let keys =  Object.keys(person);
console.log(keys);

//you can also use for loop in iterating JSON
for(let j = 0; j < keys.length;j++){
    console.log(person[keys[j]]);
}


//CHALLENGE
console.log("CHALLENGE");

let grades = {
    math: 90,
    english : 72,
    science : 83,
    music : 89
};

let average = 0;

// iterate through JSON using FOR IN loop
for(studgrade in grades){ 
    console.log(`${studgrade} : ${grades[studgrade]}`);
    average =  average + grades[studgrade]; // this gets the sum of all the grades


}

average =  average / Object.keys(grades).length; // average divide by how many keys
console.log(`AVERAGE : ${average}`);

//conditional statement that decides for average description
if(average >= 99){
    console.log("WITH HIGH HONOR");
}else if(average >=90){
    console.log("HONOR");
}else if(average >= 85){
    console.log("PASSED");
}else if(average >= 79){
    console.log("Fair");
}else{
    console.log("FAILED");
};

