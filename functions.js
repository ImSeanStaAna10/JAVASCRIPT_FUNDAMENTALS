//A function is a block of reusable code that performs a specific task. It helps make the code organized, reusable, and modular.


// function without paramater
function student(){
    console.log("Sean Chandrick Sta Ana");
}


//WITH PARAMETERS - allows us to pass values in the function
function greet(name){
    return(`My name is ${name}`);
}

greet("sean");

document.getElementById("sometext").innerHTML = greet("sean");

// OOP

// create CONSTRUCTOR  -  allows us to have multiple values using one constructor more effiecient
function Person(name , age){ 
   
        this.name = name;
        this.age = age;
        this.greet = function(){
            
        return(`hi my name is ${this.name} and I am ${this.age} yrs old`);
    
        };

    

  
    
}
let person1 = new Person("sean" , 20); // instantiation creating new object
console.log(person1.greet());
let person2 = new Person("raf",21);
console.log(person2.greet());

// challenge

let question  =  prompt("whats your name");


