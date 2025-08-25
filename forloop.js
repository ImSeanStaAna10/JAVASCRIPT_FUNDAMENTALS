// FOR loop - used to execute a block of code, while the condition is met/true
 
//(Initalization / counter ; Condition ; Operation / ++ -- )

for(let i = 0; i <= 5; i++){
    console.log("Hello World" + " " + i);
}


// ITERATE array using FOR LOOP
console.log("Iterate array using For Loop")

let people  = ["sean", "karl", "John", "mark"];

for(let j = 0 ; j <= people.length -1 ; j++){
    console.log(people[j]);
}

//iterate in reverse
console.log("Iterate array in Reverse");

let cars = ["honda" , "bmw", "toyota" , "mitsubishi"];

for(let k = cars.length - 1 ; k >= 0 ; k--){
    console.log(cars[k]);
}

// FOR LOOP vs WHILE LOOP
// For Loop -  is used when the number of iteration is known
// While Loop - is used when the number of iteration is unknown

console.log("For Loop"); //FOR LOOP - here the lenght of the array is defined already
let colors = ["Blue", "Red" , "Green", "Purple"];

for(let l = 0 ; l < colors.length ; l++){
    console.log(colors[l]);
}

console.log("While Loop"); //WHILE LOOP - it doesnt know the exact lenght of the array as long as its null
 let m = 0;

while(colors[m] !=undefined){
    console.log(colors[m]);
    m++;
}

// you can also use BREAK keyword in For Loop same as in While loop




