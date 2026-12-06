"use strict";
console.log('I am love with a fairytale , ven though it hurts');
/*
  Enum:- used to define a set of named Constants.
  BY default the value is starting from 0. the value of a constant is (if not explicitly assigned) the next value of previous constant.
*/
var Roles;
(function (Roles) {
    Roles[Roles["Principle"] = 0] = "Principle";
    Roles[Roles["teacher"] = 1] = "teacher";
    Roles[Roles["student"] = 2] = "student";
    Roles[Roles["user"] = 3] = "user"; //Name Constant ->By default value is 3.
})(Roles || (Roles = {}));
//One Ue Case
let user = {
    name: 'Kartik',
    age: 'Infinity',
    role: Roles.Principle
};
function allowedPrinciple() {
    if (user.role == Roles.Principle)
        console.log('No i am the Principle');
    else
        console.log('I am nothing But a dumb');
}
allowedPrinciple();
