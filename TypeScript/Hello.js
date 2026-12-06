"use strict";
console.log('I am love with a fairytale , ven though it hurts');
/*

 Tuple : a Tuple is an array with a fixed structure where each position has a specific data type.
 Generally in array it can have any valid type of data in any position . But in tuple every position has specific data type.

 and when we assign an array in a tuple variable, we must full fill the condition-
    1. Size should be full.
    2. specific type for each position.

*/
let Ami = [123, 'Arjun', true];
Ami.pop();
Ami.push(34);
console.log(Ami);
//Ami=[true,'Arjun',123]-->Result an error cause Error: Type 'boolean' is not assignable to type 'number'. here for first index we have to assign a number value ,but we assign a boolen value.
//Generally tuple is  fixed size, genrally we can not assign a array which size is not same as the tuple variable size. But there is exception. we can push any type of value after once assign.
Ami.push(123); //Don't Give an error.
//We can access a element as like as array.
console.log(Ami[0]);
for (let ami of Ami)
    console.log(ami + " ");
console.log('\n');
//Optional Element.
let Tmi = [123, true];
// here 3rd and 4th element is optional. But optional element always should be in the end of the tuple.
Tmi = [123, true, 'arjun'];
//You can use rest syntax when you want a variable number of elements of the same type. rest syntax--> ...
let amra = [123, 'arjun'];
amra = [123, 'arjun', 233, 344, 344];
function getResponse() {
    return [200, "Success"];
}
const response = getResponse();
console.log(response[0]); // 200
console.log(response[1]); // Success
