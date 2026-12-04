/*
   
        Data Type
        1.String
        2.Number
        3.Boolen
  
*/
//String.:- any type of text
let str1 = 'I am love with fairytale.'; //cannot use a variable inside string nor multiline text
let str2 = "Even though It hurts."; //cannot use a variable inside string nor multiline text
let str3 = `${str1} 
             ${str2}
                Hi are you ok.`; //can use a variable inside string and multiline text
console.log(str1);
console.log(str2);
console.log(str3);
//Number : ts number is mainly floating point number.
let num = 30;
let pi = 35;
console.log(num);
console.log(pi);
//Boolen : mainly truthy or falsy value store. to cheak if a value is truthy or falsy. 
let isEligeable = true;
let isOk = false;
//Truth Value : - mainly those value which return true in boolen context.
/*
 
 Some Truthy Value
 ____________________


"Hello"    // String
"0"        // Non-empty string
"false"    // Non-empty string
100        // Non-zero number
-10        // Negative number
[]         // Empty array
{}         // Empty object
true

*/
//Falsy value : - return false in boolen contest.some falsy value are.
/*

 Some Falsy Value
 ____________________

  
 false	Boolean false
0	Zero
-0	Negative zero
0n	BigInt zero
""	Empty string
null	Absence of value
undefined	Value not assigned
NaN	Not a Number

*/
console.log(Boolean(0)); // false
console.log(Boolean(1)); // true
console.log(Boolean("")); // false
console.log(Boolean("Hello")); // true
console.log(Boolean([])); // true
console.log(Boolean({})); // true
// Object      -> in TS
//Object creation->Metod-1
let obj = {
    name: 'kris',
    age: 30
};
obj = { name: 'Arjun', age: 50 };
//obj={name:'Arjun',age:50,gender:'neon'}-->Error: Object literal may only specify known properties, and 'gender' does not exist in type '{ name: string; age: number; }'.
/*
  why this error?
  ts a object ta mainly akta object type variable a convert kore fele.

  let obj: {
    name: string;
    age: number;
   }

   Explicitly typed , so we can not add any new type of variable in the object. it do type inference.

*/
//Object creation->Metod-2
let obj2 = {
    name: 'kris',
    age: 30
};
obj2 = { name: 'arjunaka', age: 50 };
obj2 = {}; //No error. same goes for let obj2:object->it doesnot explicitly 
//Object creation->Metod-3
let Obj;
//THis is explicitly typed. we only can have this two property, and must use it with the data type,.
//In ts we cannot access a property which does not exist in the object. it give an error , but in js it does not give an error.
// we can access it by -
console.log(obj.name);
console.log(obj["age"]);
//Optional Property- we can also assign optional Property . if a we want a property which maybe should not exist all time, in that case we can use optional chaining.
let user;
export {};
