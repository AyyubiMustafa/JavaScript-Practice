// We catigorize Data types in JS in to catagory
// 01 - Primitive(7)        02 - Non primitive

// 01 - Primitive Datatype: Numbers
// Numbers :
let age = 7788;
let num = 13;
let num2 = 55;

// Strings
let name = "Ayyubi";
let mName = "Mustafa";
let lname = "Ahmed";

// Boolean 
let nameIsAyyubi = true;
let fullNameIsAyyubi = false;

// Undefined
let x ;
let y ;

// Null
let Name = null;
let Age = null;

// BigInt
let bI = BigInt("777");
let Bi = BigInt("88689");

// Symbol
let Sm = Symbol("A");
let sM = Symbol("AMMA");


// Now  console.loging and Finding type
console.log(age);
console.log(num);
console.log(num2);
console.log(name);
console.log(mName);
console.log(lname);
console.log(nameIsAyyubi);
console.log(fullNameIsAyyubi);
console.log(x);
console.log(y);
console.log(Name);
console.log(Age);
console.log(bI);
console.log(Bi);
console.log(Sm);
console.log(sM);

console.log(typeof(age));
console.log(typeof(num));
console.log(typeof(num2));
console.log(typeof(name));
console.log(typeof(mName));
console.log(typeof(lname));
console.log(typeof(nameIsAyyubi));
console.log(typeof(fullNameIsAyyubi));
console.log(typeof(x));
console.log(typeof(y));
console.log(typeof(Name));
console.log(typeof(Age));
console.log(typeof(bI));
console.log(typeof(Bi));
console.log(typeof(Sm));
console.log(typeof(sM));


// 01 - Non-Primitive Datatype
// Objects : collection of values
let Student = {
    genrelRegistrationNumber : 1122,
    fullName : "Mustafa Ahmed",
    Semister : "Frontend Tecnology",
    isPass : true
};

// Printing Non-primitive Dt
console.log(Student);
console.log(typeof(Student));
console.log(Student["Semister"]); // if we have to access some Key, value inside the object
console.log(Student["genrelRegistrationNumber"]);
console.log(Student.fullName); // as will as we can also print in this way too.
Student["Semister"] = "Backend technology"; // if we have to change and update some value
console.log(Student.Semister);