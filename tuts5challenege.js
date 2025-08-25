// CONDITIONAL STATEMENT

let Math = 94;
let Sci = 95;
let Eng = 90;
let Filipino = 90;
let History = 92;

let average = (Math + Sci + Eng + Filipino + History) / 5 ;

console.log(`AVERAGE : ${average}`);



if(average >= 100){
    console.log("Invalid grade");
}else if(average >= 98){
    console.log("With Highest Honor");
}else if(average >= 95){
    console.log("With honor")
}else if(average >= 90){
    console.log("With Honor");
}else if(average >= 75 ){
    console.log("PASSED");
}else{
    console.log("Failed");
}

