
// let arr = [1,4,3,5,8];

// for(let i=0;i<arr.length;i++){
//     if(arr[i]%2!=0){
//         console.log(arr[i]);
//     }
// }

// const person={key:"Hello"};
// console.log(person.key);
// person.key="hey";
// console.log(person.key); //const variable can be mutation but can't be reassignable 

// const arr =["HTML","CSS","JavaScript"];
// console.log(arr);
// arr.push("Python");
// console.log(arr);

// const sales = "Toyota";
// function carType(name){
//     return name === "Honda"?name:"Sorry we dont sell this car";
// }

// const car = {carn:"City", getCar:carType("Honda"),Special:sales}

// console.log(car.carn);
// console.log(car.getCar);
// console.log(car.Special);


// const color=["Red","Blue","Black"];   //Using forEach loop with array we use any variable in the round bracket inside the loop 
// color.forEach((j)=>console.log(j));

// const Ele=[3,2,1];  
// Ele.forEach((i,a)=>console.log(Ele[a],i+3));


// for(const i in Ele){
//     console.log(i,Ele[i]+3);
// }

// const user = {name:"Khushi",age:25,Hobby:"Dance"};
// for(const index in user){
//     console.log(index,user[index]);   // In loop is usually used for index / returns the index
// }

// const language =["HTML","CSS","JS"];
// for(const i of language){    // Of loop is usually used for array/returns the values
//     console.log(i);
// }


// greet("Reetu");   //hoisting property when we call the function first then use them 
// function greet(name){
//     console.log("Hello"+" "+name);
//     console.log(`hello ${name}`);
// }


// const factional = function(n){   //anonoun
//     if(n==0||n==1)
//         return 1;
//     else return n*factional(n-1);
    
// }
// console.log(factional(4));


//Practice
// const sales = "US";

// function carType(name){
//     return name === "BMW"?name:"Sorry this car is soo mangi";
// }

// const car = {carn:"City",getCar:carType("BMW"),Special:sales};

// console.log(car.carn);
// console.log(car.getCar);
// console.log(car.Special);

// const fruit = ["Apple","Banana","Grapes"];
// fruit.forEach((i)=>console.log(i));

// const arr =[2,4,6];
// arr.forEach((i,a)=>console.log(arr[a],i+2));

// for(const j in arr){
//     console.log(j,arr[j]+2);
// }

const User = {Name: "Riya", Age:"22", Hobby:"Singing"};
for(const index in User){
    console.log(index,User[index]);
}

const A = ["Java", "Python", "Cpp"];
for(const i of A){
    console.log(i);
}

Greet("Neha");
function Greet(name){
    console.log("Hey"+" "+name);
    console.log(`Hii ${name}`);
}

const Fractorial = function(m){
    if(m==0||m==1)
        return 1;
    else
        return m*Fractorial(m-1);
}
console.log(Fractorial(3));


