//                 --------------------------- Arrays In JavaScript ---------------------------
// 1. Arrays are used to store multiple values in a single variable.
// 2. collection of items.
// 3. Arrays can hold items of any data type.
// 4. Arrays are zero-indexed: the first element is at index 0, the second at index 1, and so on.
// 5. Arrays can be created using square brackets [] or the Array constructor.

// Creating an array
let fullName = ["Ayyubi", "Muhammad", "Mustafa", "Ahmed",];
let myInfo = ["Ayyubi", 17, "Matric Completed", "Karachi", "Pakistan", "Student", "Web Developer"];
let info = new Array("Ayyubi", 17, "Matric Completed", "Karachi", "Pakistan", "Student", "Web Developer");// Using the Array constructor
console.log(typeof info); // Output: object


//                               ------------ Accessing Array Elements ------------
// 1. You can access array elements using their index also called array indices.
console.log(fullName[0]); // Output: Ayyubi
console.log(fullName[1]); // Output: Muhammad
console.log(fullName[1][0]); // Output: M


//                              ------------ Modifying Array Elements ------------
// 1. You can modify array elements by assigning a new value to a specific index.
fullName[0] = "Ayyubi Mustafa"; // Modifying the first element
console.log(fullName[0]); // Output: Ayyubi Mustafa


//                            ------------ Looping over an Array Using for loop------------
// print all array elements using a for loop
for (let ind = 0; ind < myInfo.length; ind++) {
    console.log(myInfo[ind])
};

for (let i = 0; i < fullName.length; i++) {
    console.log(fullName[i]);
};


//                             ------------ looping over an Array using for...of ------------
for (let el of myInfo) {
    console.log(el);
};
for (let el of fullName) {
    console.log(el);
};


//                    ------------ looping over an Array using for...in ------------
for (let index in myInfo) {
    console.log(myInfo[index]);
};
for (let i in fullName) {
    console.log(fullName[i]);
};


//                    ------------ Practice Questions ------------
let studentsMarks = [90, 80, 70, 60, 50];
let totalMarks = 0;
let average = 0;
for (let i = 0; i < studentsMarks.length; i++) {
    totalMarks = totalMarks + studentsMarks[i];
}

average = totalMarks / studentsMarks.length;
console.log(average); // this is the average marks of students


//                             --------------------------- Array Methods   ----------------------------
// methods type : their are two types of methods : 1. Mutator methods : these methods change the original array. 2. Accessor methods : these methods do not change the original array but return a new array or value.

// creating array.
let item = ["mouse", "keyboard", "monitor", "cpu", "ram", "motherboard"];

// 1. push() : adds one or more elements to the end of an array and returns the new length of the array.
item.push("gpu");
item.push("power supply", "cooling fan");
console.log(item); // Output: ["mouse", "keyboard", "monitor", "cpu", "ram", "motherboard", "gpu", "power supply", "cooling fan"]

// 2. pop() : removes the last element from an array and returns that element.
let removedItem = item.pop();
let removedItem2 = item.pop();
console.log(removedItem); // Output: cooling fan
console.log(removedItem2);

// 3. toString() : converts an array to a string and returns the string representation of the array.
let itemString = item.toString();
console.log(itemString); // Output: mouse,keyboard,monitor,cpu,ram,motherboard,gpu,power supply

// 4. concat() : merges two or more arrays and returns a new array.
let newItem = ["School", "College", "University"];
let newEdu = ["Institute", "Academy", "Coaching Center", "Online Learning Platform"];
let mergedArray = newItem.concat(newEdu);
console.log(mergedArray); // Output: ["School", "College", "University", "Institute", "Academy", "Coaching Center", "Online Learning Platform"] 

// 5. unshift() : adds one or more elements to the beginning of an array and returns the new length of the array.
let newLength = item.unshift("headphones", "webcam");
console.log(newLength);

// 6. shift() : removes the first element from an array and returns that element.
let removedFirstItem = item.shift();
console.log(removedFirstItem); // Output: headphones

// 7. indexOf() : returns the first index at which a given element can be found in the array, or -1 if it is not present.
let index = item.indexOf("cpu");
console.log(index); // Output: 3

// 8. lastIndexOf() : returns the last index at which a given element can be found in the array, or -1 if it is not present.
let lastIndex = item.lastIndexOf("cpu");
console.log(lastIndex); // Output: 3

// 9. slice() : returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included).
sliceArray = item.slice(1, 4);
console.log(sliceArray); // Output: ["keyboard", "monitor", "cpu"]

// 10. splice() : changes the contents of an array by removing or replacing existing elements and/or adding new elements in place.
let removedElements = item.splice(2, 2, "ssd", "hdd");
console.log(removedElements); // Output: ["monitor", "cpu"]
console.log(item); // Output: ["headphones", "webcam", "ssd", "hdd", "gpu", "power supply"] 

