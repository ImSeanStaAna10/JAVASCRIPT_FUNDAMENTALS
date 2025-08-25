// Conditional Statements Are Statements that executes actions depending on different conditions
// they used comparison operators and logical operators

// COMPARISON OPERATORS - Used to Compare 2 values
// always outputs true or false

console.log(5 == "5"); //TRUE its not strict even two different datatypes are compared as long as samevalue
console.log(5 === "5"); //FALSE its false since it must be equals to the same datatype value and much more recommended it uses strictly operation ===
console.log(5 != "5"); //FALSE its 5 is not equals to 5 which is false since it is both 5 
console.log(5 !== "5");//TRUE because it uses stricly operator since it is different datatype values


let x = 5;

console.log(x === 5);// true
console.log(x !== "5"); // true

let h = 12;
let i = "12";

console.log(h == i ); // true 
console.log(h === i); //false since we use strictly operator
console.log(h !== i); // true since we used strict operator here and theyre not same dataType values
console.log(h != i); // false since  we did not use strict operator 

//other comparison operator

// > < >= <= always outputs true or false

console.log(13 >= 13); // true

// CONDITIONAL STATEMENTS

// IF STATEMENT - uses to check for a certain condition only execute the code inside {codeblock} if the comparison is true
// ELSE - is used in combination with the if keyword Else runs when the if statement is false
// ELSE IF - used in combination of if keyword if you have additional specific condition as many as you want.


let age = 10;

if(age > 18){
    console.log("LEGAL AGE");
}else if(age >= 20)
console.log(`you can vote`);
else{
 console.log("a minor");
}





