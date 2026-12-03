/*
   
        Data Type 
        1.String 
        2.Number 
        3.Boolen
  
*/

//String.:- any type of text

let str1='I am love with fairytale.'//cannot use a variable inside string nor multiline text
let str2="Even though It hurts."//cannot use a variable inside string nor multiline text

let str3=`${str1} 
             ${str2}
                Hi are you ok.`//can use a variable inside string and multiline text
console.log(str1);
console.log(str2);
console.log(str3);

//Number : ts number is mainly floating point number.

let num=30;
let pi=35;

console.log(num);
console.log(pi);

//Boolen : mainly truthy or falsy value store. to cheak if a value is truthy or falsy. 

let isEligeable=true;
let isOk=false;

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

 console.log(Boolean(0));       // false
console.log(Boolean(1));       // true
console.log(Boolean(""));      // false
console.log(Boolean("Hello")); // true
console.log(Boolean([]));      // true
console.log(Boolean({}));      // true

export{}