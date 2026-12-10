// printing first messege in Js
console.log("Hello and Welcome Mr Ayyubi Muhammad Mustafa");
console.log(10 + 10);
console.log("Hello", "Ayyubi");
console.log(10 / 10);

// Creating Variables
var name = "Ayyubi";
var mName = "Mustafa";
var lName = "Ahmed";
var space = " " // for space between words

// Concatinating variables
var fullName = name + space + mName + space + lName;

// printing them
console.log(fullName);


// we can declare a variable using three keyword var, let, const.
// but we can't use var after 2015 because of before 2015 their is no another keyword to declare a variable.

// 01 - var : variables can be re-declare and updated. a globel scope variable.
var age = 17;
var age = 18; // so in var keyword the problem is we can re-declare a variable. i declare age variable 2 but no error this is a problem of var keyword
age = 16; // it can be updatible

// 02 - let : variable can't be re-declared but can be updated. a block scope variable.
let Age = 17;
//let Age = 18 // So var replace by let because of let give me the error "Identifier 'Age' has already been declared"
Age = 18; // we can update their value
Age = 77 ;

// 03 - const : variables can't be re-declared or updated it will constant. a block scope variable
const NAME = "Ayyubi Mustafa";
// NAME = "Mustafa Ahmed" // it will get error "Assignment to constant variable." it can't be update.
// const NAME = "M. Mustafa" // Cannot redeclare block-scoped variable 'NAME'.

// printing them
console.log(age);
console.log(Age);
console.log(NAME);

