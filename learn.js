// console.log("Helo good morning");
//*variables -> VAR LET CONST
// var school = "Unilag";
// console.log(school);

//* old way of declaring variables (before ES6)
//*Javascript is ECMAScript
// var hisName = "Tauzee"   //* (= means assignment operator)
// console.log(hisName);
// var hisName = John
// console.log(hisName)
// console.log(hisName)


//falsy value
//console.log(g);
//g = "undefined"
//var g "ayo";

//LET
//* Introduced in ES6 (2015) to fix issues with VAR

//Let age =25;

//⚠ Major Issues with var


// if (true) {
//       var x = 10}

// if (true) {
//     let x = 10;
// }
// console.log(x)



// Let can be reassigned
// let a = 65;
// console.log(a); 
// a = 40;
// console.log(a); 
// a = 80;


// const b = "hello";
// b = "one";
// console.log(b);

// // Temporal Dead zone
// console.log(b)
// let b = 5;

// *Let is used to declare variables that can be reassigned but cannot be redeclared in the same scope.

// Let age = 25;
// age = 26;
// console.log(age);
// Let age = 30; ❌

// Block Scope.

// if (true) {
    // let message = "Hello";
    // console.log(message); //✅ works.

// console.log(message); //❌ ReferenceError.


/*
*-> const - variables that cannot stay ConstantSourceNode
🧠 Definition:
const is used to declare block-scoped variables that cannot be reassigned or redeclared.
*/

// const pi =3.14159;
// pi = 13;
// console.log(pi);

//const president = "ABAT"
//president = "Ahmed"

// let tropical;
// tropical = "vanilla";
// console.log(tropical)
// tropical = "tea";
// console.log(tropical)
// tropical = "bread";
// console.log(tropical)


// ! you must assign a value when declaring a const variable.

//const y;
// const user = {name: "Ahmahd", age: 28};
// ?✅you can modify properties
// console.log(user);
// user.age = 26;
// user.name = "Tauzee";
// console.log(user);

// ❌ You cannot reassign the object itself
// user = {name: "john"};
// console.log(user);


/*
        *-> 🧠 what are Data Types?

Data types define the kind of value a variable can hold - like numbers, text, or objects.

*/

// *JAVASCRIPT DATA TYPES OVERVIEW
//  ? Javavascript has two major categories of data types:

/*
* -> primitive (string, number, Boolean, undefined, Null, Bigint, symbol) ❌ Immutable.

*-> Object (Objecty, Array, function, Date)etc. ✅ Mutable.
*/

// * 1 primitive Data Types
// primitive types are the most basic building black.
// They hold single values (not colections) and are immutable -- meaning you can't change them directly.

// * **** STRING
// Used for text
// let name = "Ibraheem";
//console.log(name[4]);/
// name[4] = "Q";
// console.log(name);
// let message = "Hello";
// let phrase = 'My name is ${name}'; //Template literal

//strings are immutable -- you can't change characters directly:

// let str = "Hi";
// str

// Number

//Represents all numeric values(integers, decimals, etc.)

// let age = 25;
// console.log(age);
// let price = 99.99;
// console.log(price);

//Javascript doesnt have types for integers and floats - just number.

/*
Boolean

Represents true or false values,
*/
// let isOnline = true;
// let isAdmin = false;
// console.log(isOnline)
// console.log(isAdmin)

/*
        * -> object (Reference) Data Types

        * -> Objects are collections of key-value pairs or complex structures.
        * -> They are mutable and stored by reference, not by value.
*/

// *OBJECT

// const user = {
    // name: "Ahmahd",
    // age: 28,
        // isPresident: true

// console.log(user);

// * ARRAY
// An ordered collection (list) of values
// const fruits = ["Apple", "Banana", "Orange", 90, true];
// console.log(fruits.slice(-2));

// const [, e, , y, t] = fruits
// console.log(e,y)

//console.log() 

// * ***** STRING PROPERTIES

//Length
//Returns the number of characters in string.

// let text = "Hello world";
// console.log(text.length);

//  ** String Methods
// * Accessing Characters
//turns the character at a specified index.

// let prLanguage = "JavaScript"
// console.log(prLanguage.charAt(0));
// console.log(prLanguage.charAt(4));

//  *** Extracting part                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     
//  slice(start, end)
//  Extracts a section of a string (end not included).

// let sentence ="How are you doing?";
// console.log(sentence.slice(0, 5))
// console.log(sentence.slice(5))

/*
Searching & Finding
indexOf(searchValue, startPosition)
Returns the first index of the specified value, or -1 if not found.
*/

let text = 'Hello world, welcome to the world';
console.log(text.indexOf("world"));
