//                            -------------- Function IN JS --------------
// Function : a block of code which perfome a specific tast. and can be invoked when required.
// Function Declaration : function name() { code to be executed }
// Function Expression : const name = function() { code to be executed }
// Function Invocation : name() or name(arguments)
// Function Parameters : values passed to the function when invoked.

// 1 - Defining Functions 
function Name() {
    console.log("Ayyubi");
}
function fullName() {
    console.log("Ayyubi Mustafa Ahmed");
}

// invoking Function
Name(); // it will print Ayyubi
fullName(); // in console they will show Ayyubi Mustafa Ahmed


// 2 - Defining Function 
function iName(name) { // they are perameters (name) the user have to input some value
    console.log(name);
}
function ifullName(fullname) {
    console.log(fullname);
}

// invoking Function
iName("Ayyubi"); // this one is called argument
ifullName("Ayyubi Mustafa Ahmed"); // we must have to enter some value otherwise they will console undefined.


// 3 - Defining Function of addition 
function add(x, y) { // these variable have block level scope. mean they don't work outside of the block
    return x + y; // return are reusible.
    console.log("checking") // if we write any thing after return it will unrechiable to console.
}

// invoking Function
add(12, 13) // it will not console because of we only have return this not console so we have to store it in a variable.
console.log(add(12, 13)) // now it will work.
let addition = add(12, 13);
console.log(addition);


//                                 ---------------- Arrow Function In JS ----------------
// arrow function is a shorter syntax for writing function expressions. They are anonymous and change the way this binds in functions.
// Syntax : const name = (parameters) => { code to be executed }
// Example : const add = (x, y) => { return x + y; }

// defining arrow funtions.
let sub = (a, b) => {
    return a - b;
}
let division = (x, z) => {
    return x / z;
}
let greeting = () => console.log("Hello"); // we can also write it without {} if we have single line of code.

// invoking arrow funtions.
let div = division(88, 8);
console.log(sub(20, 3));
console.log(div);
console.log(greeting());


//                             ---------------------- Practice Questions -------------------
// Q - 1 : create a funtion that take a input string and return his vowel.
function findFirstVowel() {
    const input = prompt("Enter anything") || "";

    for (let i = 0; i < input.length; i++) {
        const char = input[i].toLowerCase();
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            return input[i];
        }
    }

    return null;
}

const firstVowel = findFirstVowel();
console.log(firstVowel);





