//                   ------------------- Loops In JavaScript ---------------------
// Loops : loops are used to execute a peice of code again and again.

// 1 - For Loop 

// inside the parntisis their are three statement and it's sepirate with semecolan. 1 - intilization  2 - stoping codition  3 - updatoin
for (let c = 22; c <= 33; c++) {
    console.log(c)
};

for (let i = 1; i <= 10; i++) {
    console.log("Ayyubi Mustafa") // it will print 10 times
};
console.log("Condition End...")
// calculating numbers
let calculate = 0;
let inp = Number(prompt("Enter the ending condition :"))
console.log(inp)
for (let i = 1; i <= inp; i++) {
    calculate = calculate + i
};
console.log(calculate);
console.log("Condition End")

// 2 - infinite loop : a loop that never ends.

// for (let i = 1; i >= 0; i++) {
//     console.log("I : ", i)
// }    // we never have to use this loop


// 3 - While Loop : do a work until the specific codition. it will check condition firstly.
let num = 1;
while (num <= 10) {
    console.log(num);
    num++;
}

let name = 1
while (name <= 14) {
    console.log("Ayyubi Mustafa");
    name = name + 1;
}


// 4 - Do - while Loop : it's check conditoin in last. do a work until the specific codition.
let n = 10;
do {
    console.log("Ayyubi");
    n++;
} while (n <= 9); // it will print at lest one time. the condition is faulse but it's check it's in last firstly he print.

// printing name
let a = 1;
do {
    console.log("Muhammad Musatafa Ahmed")
    a++
} while (a <= 10);
console.log("Ending of loop")
// printing numbers
let numb = 1
do {
    console.log(numb);
    numb++
} while (numb <= 70);


// 4 - for of loop : using for itreation in strings and array.
let it = "Python";
for (let i of it) {
    console.log("I : ", i)
}

// for checking size through for of loop.
let sz = "Python & JavaScript";
for (let i of sz) {
    length++
}
console.log(length) // the answer will be 19.


// 5 - for in loop : it's used for itreation from array and object.
// itializing objects.
let Ayyubi = {
    Name: "Ayyubi",
    age: 17,
    isSuccessfull: true
};

// now itreating
for (i in Ayyubi) {
    console.log("Info : ", i);
}; // it will return their keys.

for (i in Ayyubi) {
    console.log("InfoK : ", i, " ", Ayyubi[i]);
}; // it will return their keys and value both.




//                -------------------------------- Practice Questions --------------------------

// Q - 1 : print all even numbers from 0 to 100.
for (let i = 0; i <= 100; i++) {
    if (i % 2 == 0) {
        console.log("Even :", i)
    }
}

// Q - 2 : print all Odd numbers from 0 to 100.
for (let i = 0; i <= 100; i++) {
    if (i % 2 != 0) {
        console.log("Odd :", i)
    }
}

// Q - 3 : Create a game where you start with any random game number. ask the user to enter and guesing the game number until he correct the correct number
let gN = 77;
let maxAttempts = 3;
let attempts = 1;
let guN = +prompt("Enter any number you want to Gues: ")

while (gN !== guN && attempts <= maxAttempts) {
    guN = +prompt("Wrong number! Guess again : ");
    attempts++;
}
if (gN == guN) {
    console.log("Congratulation you have accomplished  1st level of game");
} else {
    console.log("Out of attempts! the correct number was", gN)
}

// let gN = 77;
// let maxAttempts = 5;
// let attempts = 1;
// let guN = +prompt("Enter any number you want to guess: ");

// while (gN !== guN && attempts < maxAttempts) {
//     guN = +prompt("Wrong number! Guess again: ");
//     attempts++;
// }

// if (gN === guN) {
//     console.log("Congratulation you have accomplished 1st level of game");
// } else {
//     console.log(`Out of attempts! The correct number was ${gN}.`);
// // }
// for (let i = 0; i <= 10000; i++) {
//     console.log(i)
// }

