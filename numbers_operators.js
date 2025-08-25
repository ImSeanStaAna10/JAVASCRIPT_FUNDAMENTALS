// Converts string into Integer
let num = parseInt("5");

// Converts String into a Decimal
let pi = parseFloat("3.14");

//If you concatinate any datatype to String it will automatically convert into a String
//that is why using conversion technique is essential specially when concatinating a String into a number or diff datatype
let num1 = "12";
let num2 = 3;
 
num1 = parseInt("12"); //convertion of String to number
console.log(num1 + num2); //The answer is 15 since we already convert or parsed it into a number that allows us to result a nuember


// example o basic operation using arithmetic operators
let result = 5 + 5 ;

//PEMDAS is followed in the order of precedence or priority
//PARENTHESIS , EXPONENT , MULTIPLICATION , DIVISION, ADDITION, SUBTRACTION

let x = 5;
let y = 10;
let z = 2;

console.log((x+y)/x);  // the output is since it follows PEMDAS
console.log((x+y)%z*y);

x+=5; // ShortHand Operators  - (x = x + 5) shortcut self assigning
console.log(x);

//INCREMENT AND DECREMENT

//Prefix ++ adds 1 to the value 
let i = 0;

console.log(++i);
console.log(i);

//postfix 

let j =0;

console.log(--j);
console.log(++j);


let firstNum = prompt("enter num1 : ");

let secNum = promtp("enter Num2 : ");

let res = parseInt(firstNum) + parseInt(secNum);

console.log(res);