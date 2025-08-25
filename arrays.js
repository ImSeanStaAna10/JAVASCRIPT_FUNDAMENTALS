//Arrays - variable can store multiple values
//Elements - are the values inside an array
//index - the number where an element is located
//reading an array index is starting count from 0 to 1 2... and so on\

let names = ["Jhoanna", "Stacy", "Gwen", "Maloi", "Aiah", "Colet", "Sheena", "Mikha"];

document.getElementById("sometext").innerHTML = names[3];
console.log(names[3]);

//Array of Mixed Datatypes:

let mixed = ["Sean", 20, "Boy", "College", true, 1.70];

console.log(mixed.length);
//alert(mixed[mixed.length-1]); // 6-1 = 5 and index 5 is 1.7 haha

//Updated array or changing an element inside an array

let motors = ["rusi","honda","suzuki","repsol"];
motors[1] = "KAWASAKI"; // Updating the element inside an array
motors[4] = "NMAX"; // you can also add elements inside
console.log(motors[1]); //from rusi changed to kawasaki
console.log(motors);

//Other ways to ADD an Element on the array
//length - used length as an indesx to add element to the last index
//push(new value) - adds an element on the last index
//unshift(new value) - adds an element on the first index

let colors = ["White","blue","yellow","green"];

colors[colors.length]="black"; // add using length
colors.push("pink"); // add using push
colors.unshift("rainbow"); //add using unshift
colors.unshift("Light Green"); // unshift

 console.log(colors);

// DELETING ARRAYS
//length - change length to desired numbers
//pop() - deletes the last element
//shift()- deletes first element
//splice(start,end) gets a part of array

colors.length = 3; // delete length
colors.pop(); // pop
colors.shift(); //shift


//combined array and object

// KEY VALUE PAIR

let users = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 28 }
];

console.log(users[1].name); // Output: Bob

//Challenge











