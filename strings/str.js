//                         ------------------------- Strings  ----------------------------------
// Strings : are the sequence of characters used to reprisent text.

// creating and initalizing strings
// 1 - keyword  2 - variable name  3 - value inside of Quotitions
let str1 = "Ayyubi";
let str2 = 'Muhammad';
let str3 = `Mustafa`;
let str4 = "full 3";

// printing strings
console.log(str1);
console.log(str2);
console.log(str3);
console.log(str4);


//                                ---------- strings properties ----------
// Srtings properties : A key value pair holding data or state. it's describe what something is -variable.property name without parentheses
let str1l = str1.length;
console.log("lenght of str1 Is :", str1l);
let str2l = str2.length;
console.log("lenght of str2 Is :", str2l);


//                                ---------- strings Methods ----------
// Srtings Methods : A block of code holding data which give us some input. these are buil-in function which manipulate strings.

// initailizing varible
let uS1 = "Ayyubi";
let uS2 = "MUSTAFA";
let uS3 = "    Ahmed";
let space = " "

// 1 - toUpercase() : convert to upercase.
uS1 = uS1.toUpperCase(); // it convert variable to upper case
console.log(uS1);

// 2 - toLowerCase() : covert to lowercase.
uS2 = uS2.toLowerCase();
console.log(uS2);

// 3 - trim() : remove white spaces from start and end.
uS3 = uS3.trim();
console.log(uS3);

// 4 - slice() : slicing a part of string.
let fN = "Ayyubi Mustafa Ahmed";
console.log(fN.slice(7,14)); // the ending value will not be included
console.log(fN.slice(15)); // if we don't mention second value it will automatically slice to end

// 5 - concat() : used for concation of two strings.
console.log(uS1.concat(space).concat(uS2));

// 6 - replace() : replace the specific value with new value
let re1 = "Help World";
let re2 = "Helpop World";
console.log(re1.replace("p", "lo")); // it will replace p with lo.
console.log(re2.replace("p", "lo")); // it will only replace the first value

// 7 - replaceall() : replce all specific words or value with new value.
let re3 = "Helpoppppppp World";
console.log(re3.replaceAll("p", "l")); // it will replace all p with l.

// 8 - chartAt() : it will find value from specific index no.
console.log(fN.charAt(0));
console.log(fN.charAt(16));

// 


//                        --------------- Indexing In Strings ------------------- 

// initailizing varibales
let ind = "My Name Is Ayyubi Mustafa.";

// Indexing 
let index = ind[0]; // it will extrect M which is on index 0.
console.log(index);
console.log(ind[3]) // it will extrect N which is in index 3.


//                        --------------- Template Literals In JavaScript ------------------- 
// The way to have embedded expression in strings.
let tL = `this is template literal`; // we create template literal with backtecks. it will be consider as a string.

// why we need template literls indted of using "", '', Quotitions. let's understand this practically.
// creating object.
let obj = {
    item : "pen",
    cost : 100,
};

// printing this in string.
console.log("the cost of ", obj.item, "Is", obj.cost); // instead of this like "" the iteration then quotition we use
console.log(`the price of ${obj.item} is ${obj.cost}`); // is one is more clear and easy to write the the another one. 
console.log(`calculation : ${2+3-1*10/2+15}`); // to create string by doing substitution of placholder
// and we called string interpolation to this penomenon.

//                        --------------- Escape Charicter in JS ------------------- 
// in JS the \ backslash is the escape charicter 
// when we pair backslash with a certain latter or symbol. we create an escape sequence. like /n 

//                          -------------- Some Populer EC. -------------------
//      \'	Inserts a single quote	'It\'s sunny' → It's sunny
//      \"	Inserts a double quote	"He said \"Hi\"" → He said "Hi"
//      \\	Inserts an actual backslash	"C:\\Users" → C:\Users
//      \n	Starts a new line (like pressing Enter)	"Line 1\nLine 2"
//      \t	Adds a tab space	"Name:\tAlex"


// 1 - \' : insert a single quote.
let f1 = 'it\'s me Sir!';
console.log(f1);

// 2 - \"" : insert double quote.
let f2 = "AYYUBI said \"I'm fine Sir!\"";
console.log(f2);

// 3 - \\ : insert a actual backslash.
let f3 = "file is in D:\\Ayyubi";
console.log(f3);

// 4 - \n :  starting new line.
let f4 = "My name is Ayyubi Mustafa. \nI'm from KpK bajaur";
console.log(f4);

// 5 - \t : adds a tab space.
let f5 = "MCQS - 4 : Your Name Is \t.";
console.log(f5);
