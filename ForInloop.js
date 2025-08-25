// FOR-IN loop - use to iterate over JSON or Arrays. It returns the key index of each item

console.log("FOR-IN LOOP");
let people = ["sean" , "shane" , "jave" , "max" , "John"];

for(let i in people){
    console.log(people[i]);
} 

// FOR-OF loop - used for iterating over arrays, It returns the value of each element
// not working on JSON but only works for arrays
console.log("FOR-OF LOOP");

let students = ["sean" , "mae" , "gwen", "john"];

for(let pupil of students){

    console.log(pupil);
}

//CHALLENGE - search a name using any loop on array

console.log("CHALLENGE");

// my approaach
let friends = ["mae" , "john", "karl", "sean"];

for(let  j = 0 ; j <= friends.length - 1 ; j++){

    
    if(friends[j] === friends[2]){
        console.log("I found" + " " + friends[j]);
        break;
    }else{
        console.log("cant foundit");
    }
  
}