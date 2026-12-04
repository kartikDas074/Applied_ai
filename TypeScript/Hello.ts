console.log('I am love with a fairytale , ven though it hurts');


//Array :- we mainly store a list of data to the array they can be same type or different type. in ts either we can assign the type that it can contain or the data type will inferred to the variable.

//Method -1 : Declaration and inferred

let arr=['Arjun',25,'23-3-2003','true'];//inferred type (string|number|boolean)->it means this arr can have string,number,boolean type;
console.log(arr);
arr=['imrul',35];
console.log(arr);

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