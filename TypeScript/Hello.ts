console.log('I am love with a fairytale , ven though it hurts');

/*

 Tuple : a Tuple is an array with a fixed structure where each position has a specific data type.
 Generally in array it can have any valid type of data in any position . But in tuple every position has specific data type.

 and when we assign an array in a tuple variable, we must full fill the condition-
    1. Size should be full.
    2. specific type for each position.

*/


let Ami:[number,string,boolean]=[123,'Arjun',true];


console.log(Ami);
//Ami=[true,'Arjun',123]-->Result an error cause Error: Type 'boolean' is not assignable to type 'number'. here for first index we have to assign a number value ,but we assign a boolen value.


//Generally tuple is  fixed size, genrally we can not assign a array which size is not same as the tuple variable size. But there is exception. we can push any type of value after once assign.

Ami.push(123);//Don't Give an error.
Ami.pop();Ami.pop();
Ami.push(34);//In this case even main structure change is happen. So it is not actually strictly typed when we apply push and pop.

//We can access a element as like as array.

console.log(Ami[0]);

for(let ami of Ami)console.log(ami+" ");
console.log('\n');

//Optional Element.

let Tmi:[number,boolean,string?,number?]=[123,true];

// here 3rd and 4th element is optional. But optional element always should be in the end of the tuple.

Tmi=[123,true,'arjun'];

//You can use rest syntax when you want a variable number of elements of the same type. rest syntax--> ...

let amra:[number,string,...number[]]=[123,'arjun'];

amra=[123,'arjun',233,344,344];

//In this case size is at least the number of required variable.

//Practical Example:-Suppose an API returns a response containing a status code and a message.

type ApiResponse = [number, string];

function getResponse(): ApiResponse {
    return [200, "Success"];
}

const response = getResponse();

console.log(response[0]); // 200
console.log(response[1]); // Success

export{}