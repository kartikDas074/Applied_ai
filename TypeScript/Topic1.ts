// Variable: a storage to store data and apply multiple operation.

// we can use let and const.

// Difference 
// Let and Const:-
//Let : a variable which is declared using let can be reassigned in future. and also can be only declare without assigning. We generally use it when we know that we have to update the value of the variable. BUt in ts variable its data type has been inferred , so we can assign different type of data in the same variable.

// Const : we have to assign the value in the time of declaration . It can not be updated in future. we generally use it , when we sure that , the value of this particular value will not update in future. 


let num;
num=200;// number data type is inferred. 
//num=true; result a error. As its type is already inferred.

const val=200;
//const val; result a error . We have to assign in type of declaration.
console.log(num);
console.log(val);
console.log(num+val);

/*
  Variable Declaration Rule same as other programming language.
  1.start with letter or underscore(_),dollar sign.
  2.no reserve keyword.
  3.only letter,number,underscore(_),dollar sign nothing else.
  4.Case sensitive.

*/

export {};


/*
Let's understand why we use export {} here.
1. The main problem: Global Scope
In JavaScript and TypeScript, a file that has no import or export statement is generally treated as a script, not a module.

Variables declared at the top level of a script are considered global declarations.

For example, suppose you have two files:

variable.ts
let num = 200;
const val = 300;


After compiling, TypeScript generates:

variable.js
"use strict";

let num = 200;
const val = 300;


Now, TypeScript may treat both files as scripts belonging to the same global scope.

As a result, it finds two declarations of num and val and reports:
Cannot redeclare block-scoped variable 'num'.
Cannot redeclare block-scoped variable 'val'.


2. What does export {} do?
let num = 200;
const val = 300;

export {};


The export keyword makes the file a module.

Even though we are exporting nothing ({} is an empty export list), it tells TypeScript:

"Treat this file as a separate module, not as a global script."

Now, the top-level variables belong to that module's own scope rather than becoming global declarations.*/