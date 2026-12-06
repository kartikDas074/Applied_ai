/*
   
        Data Type 
        1.String 
        2.Number 
        3.Boolen
        4.Object
        5.Array
        6.Tuple
  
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


// Object      -> in TS

//Object creation->Metod-1

let obj={
    name:'kris',
    age:30
}

obj={name:'Arjun',age:50};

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

let obj2:{}={
    name:'kris',
    age:30
}

obj2={name:'arjunaka',age:50};
obj2={};//No error. same goes for let obj2:object->it doesnot explicitly 


//Object creation->Metod-3

let Obj:{
    name:string,
    age:number
}
//THis is explicitly typed. we only can have this two property, and must use it with the data type,.

//In ts we cannot access a property which does not exist in the object. it give an error , but in js it does not give an error.


// we can access it by -

console.log(obj.name);
console.log(obj["age"]);

//Optional Property- we can also assign optional Property . if a we want a property which maybe should not exist all time, in that case we can use optional chaining.

let user:{
  name:string,
  age:number,
  gender:string,
  hair:{
    color:string,
    length:number,
    bald?:boolean
  }
}


//Array :- we mainly store a list of data to the array they can be same type or different type. in ts either we can assign the type that it can contain or the data type will inferred to the variable.

//Method -1 : Declaration and inferred

let arr=['Arjun',25,'23-3-2003','true'];//inferred type (string|number|boolean)->it means this arr can have string,number,boolean type;
console.log(arr);
arr=['imrul',35];
console.log(arr);

//Method -2 : Declaration and inferred
let arr2: (string|number)[]=['Arjun',25,'23-3-2003','true'];
arr2.push(35);
arr[0]=56;
console.log(arr2);
//arr2.push(true);Result an error:  Error: Argument of type 'boolean' is not assignable to parameter of type 'string | number'.

//array of object

type User={
  name:string,
  age:number,
  isMarried:boolean
};

let arr3: User[]=[
  {
  name:'imrul',
  age:35,
  isMarried:true
},
 {
  name:'imrul',
  age:35,
  isMarried:true
},

]

console.log(arr3);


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