var prompt = require('prompt-sync')();

// challenge 01 :

// let num = prompt('donner le number pour afficher ce table de multiplication : ');
// let result;
// for(let i = 1 ; i <= 10 ; i++){
//     result = num * i;
//     console.log(num + ' x ' + i + ' = ' + result)
// }


// challenge 02 : 

// let num = prompt('donner le number : ');

// if (num % 1 === 0 && num % num === 0){
//     console.log(num + ' est premiere')
// }else{
//        console.log(num + ' est ne pas premiere')
// }

// challenge 03 :
// let strings = '';
// let num = parseInt(prompt('donner le number : '));

// while(num != 0 && num > 0){
// if(num < 100){
// num = parseInt(prompt('donner le number : '));
// strings = strings +  num
// }else{
//    num = parseInt(prompt('donner le number : '));
// }

// }
// console.log(strings.split(''))

//challenge 04 : 


//  let num = prompt('donner le number : ');

//  let reverse = num.split('').reverse().join('');

//  console.log(reverse);


//challenge 05 :


//  let num = prompt('donner un number : ');

//  for(let i = 0 ; i < num ; i++){
//     if(i % 2 == 0 ){
//         console.log(i)
//     }
//  }


// challenge 06 :

// let base = parseInt(prompt('donner un base : '));
// let exposent = parseInt(prompt('donner un exposent : '));
// let n = 1;
// let i = 0;
// while(i < exposent){
//       n = n * base; 
//       i++
// }
//  console.log(n);


//challenge 07 :

// let tab = [];
// let base;
// let sum = 0;
// for(let i = 0 ; i < 10 ; i++){
//  base = parseInt(prompt('donner le number ' + i + ":" ));
//  tab.push(base);


//   if(tab[i] >= 0){
//     sum = sum + tab[i];   
//  }

// }
// console.log(sum)


//challenge 08 :

// let nLines = parseInt(prompt('donner le number de ligns pour crée le pyrimitre : '));

// for(let i = 0 ; i <= nLines ; i++){
//     let star2 = '*';
//     console.log(star2.repeat(i + 3))
   
// }