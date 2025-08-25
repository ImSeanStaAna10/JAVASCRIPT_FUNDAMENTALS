// SWITCH - Use to execute the code depends on the case 
// this is like conditional statement but only check equality

let difficulty =  2; //cheking one value against multiple cases

switch(difficulty){

    case 1:
        console.log("Easy");
        break;
    case 2:
        console.log("Normal");
        break;
    case 3:
        console.log("Hard");
        break;
    default:
        console.log("not in the choices");
}


// COMMON case - you can specify two or more cases in code block
let letter = "a";

switch(letter){

    case "a":
    case "A":
        console.log("Apple");
        break;
    case "b":
    case "B":
        console.log("Ball");
        break;
    default:
        console.log("none of the choices");
        break;
}

// Challenge

function showDay(){ //function

let day = document.getElementById("day").value; //get the inputted value of the user
day = parseInt(day); //convert input to number
result = ""; // holds the day depends on inputted num

switch(day){
    case 1:
        result = "Monday";
        break;
    case 2:
        result = "Tuesday";
        break;
    case 3:
        result = "Wednesday";
        break;
    case 4:
        result = "Thursday";
        break;
    case 5:
        result = "Friday";
        break;
    case 6:
        result = "Saturday";
        break;
    case 7:
        result = "Sunday";
        break;
    default:
        result = "Invalid Input!!";
}

// do display the result value 
document.getElementById("output").innerText = `The day is : ${result}`;

//clear inputfields
document.getElementById("day").value = "";

}
