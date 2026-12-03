"use strict";
// Variable: a storage to store data and apply multiple operation.
// we can use let and const.
// Difference 
// Let and Const:-
//Let : a variable which is declared using let can be reassigned in future. and also can be only declare without assigning. We generally use it when we know that we have to update the value of the variable. BUt in ts variable its data type has been inferred , so we can assign different type of data in the same variable.
// Const : we have to assign the value in the time of declaration . It can not be updated in future. we generally use it , when we sure that , the value of this particular value will not update in future. 
let num;
num = 200; // number data type is inferred. 
//num=true; result a error. As its type is already inferred.
const val = 200;
//const val; result a error . We have to assign in type of declaration.
console.log(num);
console.log(val);
console.log(num + val);
