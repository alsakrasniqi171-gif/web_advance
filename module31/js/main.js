//Do while loop

var i = 0;

do{
    i = i+1;
    console.log(i);
}while(i < 5);

console.log("------------------");

var j = 0;
while(j < 5){
    j = j+1;
    console.log(j)
}

console.log("------------------");


let n = 0;
let x = 0;

while(n<3){
    n++;
    x += n;
    console.log(n);
    console.log(x);
}

console.log("------------------");

//for loop

for(var i =0; i < 5 ; i++){
    console.log("the value is:" + i);
}

console.log("------------------");

//for in

var person={firstname:"alea" ,lastname:"kras",age:15}

var text;
var z;

for(z in person){
    text += person[z];
}

console.log(text);
console.log("------------------");

//for/of

var names = ["Alea","Vlera", "Dorita"];

var txt="javascript";
var y ;

for(l of txt){
    console.log(l);
}

console.log("------------------");

