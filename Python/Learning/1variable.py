#Print name 10 Time using * symbol

#print('Kartik Das\n'*10);

# Variable : A name which Store Value. In python, variables are used to store data that can be referenced and manipulated during program execution.Example:-

x=10;
y=20.4;
x=30;
#Here x,y is variable. There is one thing called constant. which value can not be changed like variable. it mainly point to a specific memory object. TO know the memory location of a variable we can use id(variable_name)
 
#print(id(x));#Memo location


#Take input:-To take input from user by input(). input always return to string. If we want to use it for calculation then we first have to convert it.

# One way.

print("Enter User Name :");

name=input();

print("Your Name is",name);

#Another way

age=input("Enter Your Age :");
print("Your age ",age);

#simple Code-1 :Take diameter as input and calculate of the Circle

diameter=int(input("Enter the diameter of the Circle"))
pi=3.1416
radius=diameter/2
print(pi*radius*radius)


#Simple Code 2 :Sum of Two Numbers

val1=float(input("Enter First Number"))
val2=float(input("enter Second Number"))

print(val1+val2)




