

//Type Assignment: we can assign type of a variable in time of variable declaration. it act more like the declaration in c or c++. like int a=10; it means the type of a is integer. it only can store integer value. type assignment also work like same.

let n1:number; //type of n1 is number. it can only store number type data like intefer or float.
n1=40;

console.log(n1);

//type interference: In ts in the first time of assignment of value in a variable, it interfered the data type of the value into the variable , and we cannot change it in future.

let n2;
n2=40; //n2 inferred in n2. now its type is number.

//n2='50'-->error cause already number type inferred into n2;


//This mainly help to unexpected assignment to a variable which could happen in js, as there is no type assignment. 

function cheak (n1:number,n2:number,isNeed:boolean){
    if(isNeed){
        console.log(n1+n2);
    }else{
        console.log('The required task is not needed.');
    }
}

cheak(20,30,true);

export{}