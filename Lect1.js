// let a = 10, b = 20;
// console.log(a + b);    //let is used to declare a block-scoped variable that can be changed and helps avoid errors caused by var.

//scope and mutability
// {var a=10, b=10;}
// console.log(a+b);

// const a=10;
// console.log(a);
// a=20;
// console.log(a);

// var a = 30;
// console.log(a);
// a = 20;
// console.log(a);    //var and let is not resist the change 

// console.log(a);
// var a =20;    //hoisting is means when u use something before their declaration 

// for(let i=0;i<10;i++){
//     console.log(i);
// }

// console.log(5=='5');  //true
// console.log(5==='5'); //false    //"===" is called strict equality operator

//types
// let num=10;//number
// let str='hello';//string
// let arr = [1,2,3,4];//array object
// let obj = {name:"khushi",age:10};//object
// let a;//undefine
// let emp=null;//object null
// let isok=true;//boolean

// let add=((a,b)=>{
//     console.log(a+b);
// });

// let a=2, b=3;
// let multi = ((a,b)=>{
//     console.log(a*b);
// });

// add(2,3);

// function sumOfTwo(a, b) {
//     return a + b;
// }

// console.log("Sum =", sumOfTwo(5, 7)); //curly bracket for block of code, and round bracket is for function

// function greet(){
//     console.log("Hello");
// }
// greet();

function add(a,b){
    return a+b;
}

// var result=add(2,3);
console.log(add(2,3));

function multi(a,b){
    return a*b;
}

console.log("Multi: ", multi(2,3));