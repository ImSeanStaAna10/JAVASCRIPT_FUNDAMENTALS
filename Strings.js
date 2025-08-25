//Strings is a datatype in javascript and used to display text

// .lenght - gives the number of characters including a space in a string

let word1 = "Hello World";
let len1= word1.length;
console.log(len1);
// output is 11 since word1 has 11 characters string 

// String Indexes -  individual characters can be accessed by using index

let Myname = "Sean";
console.log(Myname[1]); // accesssing index

let Yourname = "gweneth";
console.log(Yourname[Yourname.length-1]);

// STRING METHODS

// .toUpperCase() - turns string to Upper Case
// .toLowerCasee() - turns string to lowercase
// .trim() - removes extra spaces on start and end of the string
// .trimEnd()- removes extra spaced on the end of a string
// .trimStart() - removes extra spaces on the start of a string

let friend = "john";
let friend2 = "john";

console.log(friend.toLocaleUpperCase());
console.log(friend.toLowerCase());
console.log(friend.trim());


// .replace() - replace the first matching word on a string
// .replaceAll() - replaces all matching word  on a strig

let phrase = "I have a dog, my dog is so cute";
let phrase2 = "I love coke , I can drink coke all day";

phrase = (phrase.replace("dog" , "cat")); // the dog changes into a cat but only the first mathing word
phrase2 = (phrase2.replaceAll("coke","water")); // it replaces all the matching word into a water not just only the first mathing word;

console.log(phrase);
console.log(phrase2);

// .slice() - gets a part of  a string by specifying  the part and end of index

let Fullname = "Sean Chandrick Sta Ana";
Fullname = Fullname.slice(0,15);   // it only gets a part of the string based on the chosen index
console.log(Fullname);

// STRING TEMPLATE LITERALS - Creating string values by using ``(backticks).

let word = `String  "Literals" `;  // u can now use quotes inside a string declarition
console.log(word);

let classmate = "David";
console.log( `Hi, ${classmate}, Nice To meet yahhh`); // alternatives instead using + for concatenation

let num1 =  5;
let num2 = 3;
let sum = num1 + num2;

console.log(`${num1} + ${num2} = The sum is : ${sum}`);

// using ${} is used to access the declared variable