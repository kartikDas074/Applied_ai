console.log('I am love with a fairytale , ven though it hurts');


/* 
  Enum:- used to define a set of named Constants.
  BY default the value is starting from 0. the value of a constant is (if not explicitly assigned) the next value of previous constant.
*/

enum Roles {
   Principle,//Name Constant ->By default value is 0.
   teacher,//Name Constant ->By default value is 1.
   student,//Name Constant ->By default value is 2.
   user//Name Constant ->By default value is 3.
}

//One Ue Case
let user={
    name:'Kartik',
    age:'Infinity',
    role:Roles.Principle
}
function allowedPrinciple(){
    if(user.role==Roles.Principle)console.log('No i am the Principle');
        else console.log('I am nothing But a dumb');
}

allowedPrinciple();