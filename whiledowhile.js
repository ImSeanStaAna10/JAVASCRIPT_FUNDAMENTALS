// WHILE LOOP - is used to execute a block of code , while the condtion is met/true

let i = 0 // adds 1 eveyrtime it pass by the loop

while(i < 5){
    console.log("Hello" + " " + i );
    i++; // i = i+1
}

//USED TO ITERATE ARRAY

console.log("ITERATING ARRAY USING WHILE LOOP");
console.log("EXAMPLE 1");

let people = ["Sean" , "karl" , "james" , "zion" , "dave"];
let j = 0; // serves as index

while(people[j] !== undefined){ //not undefined since we have array of people when say undefined its like out of index
    console.log(people[j]);
    j++
}

//USED TO ITERATE ARRAY
console.log("ITERATING ARRAY USING WHILE LOOP");
console.log("EXAMPLE 2");

let fruits = ["apple" , "orange" , "banana" , "grapes" , "mango"];

let k = fruits.length-1 // serves as index use .lenght since we want to loop it backwards

while(people[[k]] !== undefined){ //not undefined since we have array of people when say undefined its like out of index
    console.log(fruits[k]);
    k--;
}

//BREAK - use to break out of a loop earlier than expected

console.log("USING BREAK KEYWORD")

let colors = ["red", "blue", "orange", "black", "white"]

let l = 0;
let search = "orange";

while(colors[l] !== undefined){
//used conditional statetment to search in the array  
    if(colors[l] === search){
        console.log(`I found ${colors[l]}`);
        break;
       }
  l++;
}

//DO WHILE LOOP - runs the code once before checking condition

console.log("DO WHILE LOOP");

let m = 0;

do{
    console.log("HELLO WORLD")
    m++;
}while(m > 5); // false but it runs the code once

//Challenge - sum of array elements

let arr =[5,5,5,5,5];
let o = 0
let sum = 0

while(arr[o] !=undefined){

    sum = sum + arr[o];
    console.log(sum);
    o++;
}



