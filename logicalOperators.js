// used in combination with conditional statetments to create more complex conditions
// it allows prograers to put 2 or more condition in one expression

 
// AND OPERATOR && - both conditions must be true 

let age = 18;
let expirience = 3;

if(age >= 18 && expirience >= 5){
    console.log("YOU ARE HIRED");
}else{
    console.log("Sorry not hired");
};

// OR OPERATOR || - Either conditions should be true

let hasDegree = true;
let workExp = 3;

if(hasDegree || workExp >=5 ){  //either on of the condition is true its still gonna work
    console.log("You are hired");
}else{
    console.log("you are not hired");
};

// NOT OPERATOR ! - Inverts the result of the condition.

let hasDiploma = true;
let Exp = 3;

console.log(!hasDiploma);
console.log(!(Exp >= 3));
// both false since it negates or inverts the result of the condition

let isTall = true;
if(!isTall){ 
console.log("ANG TANGKAD MO");
}else{
console.log("Anliit mo");
}

// NESTED CONDITIONAL STATEMENTS - You can nest a conditional statement inside a conditional statement

let isEnrolled = true;
let studentID = 220019;

//outer conditional statement
if(isEnrolled && studentID){
    //inner conditional statement
    if(studentID === 2200219){
        console.log("You are Officially Enrolled in My class");
    }else{
        console.log("Youre enrolled but not in My class");
    }
}else{
    console.log("You are not Enrolled in this School")
}



