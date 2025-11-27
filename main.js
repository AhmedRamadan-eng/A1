///Q1
//let x="123";
//let num = Number(x);
///let y=num+7;
///console.log(y);

///////////////////////////////////////
////Q2
// function checkFalsy(value) {
//   return !value ? "Invalid" : "Valid";
// }
// console.log(checkFalsy(0));       
// console.log(checkFalsy(""));      
// console.log(checkFalsy(null));    
// console.log(checkFalsy(undefined)); 
// console.log(checkFalsy(NaN));     
// console.log(checkFalsy(false));   
// console.log(checkFalsy(9));     
// console.log(checkFalsy("oihaorg9ae8"));
// console.log(checkFalsy(true));    

///////////////////////////////////////////////
///Q3
// function skipeven() {
//     let arr=[1,2,3,4,4,5,5,6,7,8,8,9,10]
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 !=0) {
//            console.log(arr[i]);
            
//         }
        
//     }

    
// }
// skipeven()
//////////////or
// function skipeven() {

//     for (let i = 0; i < 10; i++) {
//         if (i % 2 !=0) {
//            console.log(i);
            
//         }
        
//     }

    
// }
// skipeven()

/////////////////////////////////////////////////////////////////////////////
///Q4
// function even() {
//     let arr=[1,2,3,4,4,5,5,6,7,8,8,9,10];
//     let x =arr.filter(num => num % 2 == 0 )
    
//     console.log(x);
    
// }
// even()
/////////////////////////////////////////////////////////////////////////
////Q5
// function mergeArraysy() {
//     let arr1 =[1, 2, 3];

//     let arr2 =[4, 5, 6];
// let m = [...arr1, ...arr2];
//     console.log(m);
    
// }
// mergeArraysy()
///////////////////////////////////////////////////////////////////////
////Q6

// function getDayOfWeek(dayNumber) {
//   let day;
//   switch (dayNumber) {
//     case 1:
//       day = "Sunday";
//       break;
//     case 2:
//       day = "Monday";
//       break;
//     case 3:
//       day = "Tuesday";
//       break;
//     case 4:
//       day = "Wednesday";
//       break;
//     case 5:
//       day = "Thursday";
//       break;
//     case 6:
//       day = "Friday";
//       break;
//     case 7:
//       day = "Saturday";
//       break;
//     default:
//       day = "Invalid day number";
//   }
//   return day;
// }

// console.log(getDayOfWeek(2)); 
// console.log(getDayOfWeek(7)); 
// console.log(getDayOfWeek(8)); 
// ///////////////////////////////////////////////////////////
////Q7
// const strings =["abc","abcd","asdfdd","AhmedRamadan"]
// const lengths = strings.map(str => str.length);
// console.log(lengths)
// ///////////////////////////////////////////////////////
////Q8
// function checksDivisible (num ) {
//  if ( num % 3 === 0 && num % 5 === 0) {
// return  "Divisible by both";
//  }
// else{
// return "Not divisible";
// }
// }
// console.log (checksDivisible(20));
///////////////////////////////////////////////////////

////Q9

// let square = (num)=> num*num;
// console.log(square(5))
/////or
// function square(num){
//    return num *num ;
// }
// console.log (square(6))
/////////////////////////////////////////////////////

/////Q10
//  function user(name,age){
//      console.log(name ,'is',age, 'years old')
// }
//  user("Ahme",21)

//////////////////////////////////
/////Q11
// function sum(){
//     let sumnan=0;
//     for(let i=0 ;i<arguments.length;i++){
//         sumnan +=arguments[i]
//     }
//     return sumnan;
// }
// console.log(sum(5,5,5,5,5,5))
// /////////////////////////////////////////////////////

// function time(x) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (x > 10) {
//         resolve("Success");
//       } else {
//         reject("Not Success");
//       }
//     }, 3000);
//   });
// }

// time(15).then((num)=>{
//   console.log(num);
  
// }).catch((err)=>{
//   console.log(err);
  
// })
// time(1).then((num)=>{
//   console.log(num);
  
// }).catch((err)=>{
//   console.log(err);
  
// })


// ////////////////////////////////////////////////////////////////

/////Q13
// function maxnan(){
//     let max =0;
//     for(let i=0 ;i<arguments.length;i++){
//        if ( arguments[i]>max){
//       max = arguments[i]
//        }
//     }
// return max;
// }
// console.log(maxnan(35,2,3,4,5,6,10,20,4));
// /or
// function maxarr(arr){
//     return Math.max(...arr)
// }
// const arrnum = [1, 2, 3, 4, 5];
// console.log(maxarr(arrnum));
// ////////or

// function maxarr2( arr) {
//   let max = arr[0];
//   for (let i = 1; i <arr.length; i++) {
//     if (arr[i] > max) {
//       max = arr[i];
//     }

//   }
//    return max;
// }
//  const arr = [1, 2, 3, 4, 5,7,8,9,44,3,21,1,4];
//  console.log(maxarr2(arr));

///////////////////////////////////////////////////////////////////////////

///Q14
// let persen ={name:"Ahmed",age:21,gender:"male"}
// function x(data) {
//     console.log(data);


//     console.log("=======================================");


//     let {name}=data;
//     console.log(name);
//     let {age} =data;
//     console.log(age);
//     let {gender}= data;
//     console.log(gender);


//     console.log("=======================================");
    
 
//       let keys = Object.keys(data);
//   console.log(keys);
// let value =Object.values(data);
// console.log(value);


//     console.log("=======================================");

//   console.log(keys[0]);
// console.log(keys[1]);
// console.log(keys[2]);


//     console.log("=======================================");


//   for (let key in data) {
//     console.log(key, data[key]);
//   }

    
// }
// x(persen)
////////////////////////////////////////////////////////////////////////////
///Q15
// function splitWords(string){
//   return string.split(" ");
// }
// console.log( splitWords("Ajflobef elnflqeif nflsaneflskjn sfnvsojregsoie "));
//////////////////////////////////////////////////////////////////////////////////










/////////////////////////////////////////////////////////////////////////
////Q3
//==بتقارن قميه قصدا قيمه يعني مثل//
//5 == "5"   // true
//طيب بالنسبه ===بتقارن القيم والنوع زى
//5 === "5"   // false
//////////////////////////////////////////////////////
// ///Q4
// try{
// ///هنا بنكتب كلfunction عشان نفصل كل جزء او عمليه ونتاكد هل ده صح ولا غلط همله زي الجسر الى بيربط بين الطري 
// //يعنى لو فيه مشكله اقدر احلها لوحدها بد ما اوقع البرنامج كله  


// } catch(error){
// // هنا بطلع رساله عند الخطا او الفعل الى بيحصل فى حالت وجود خطا 
// }
//////////////////////////////////////////////////////////////////////////////////
///Q5
// type conversion هى عمليه تحويل بتم عن طريق المبرمج وهو بيكون صريح فى طلبه وليه التحكم الكامل فيها 
// let n= Number("10") + 5  // 15
// console.log(n);
/////انا هنا قولت هول الاstring الى number
// let x = "5" * 2;
// console.log(x);



// coercion?
//  let a =   "10" * 2   // 20
//  let b = "10" - 2  // 8
// let c= "10" + 2  // "102"
// console.log(a);
// console.log(b);
// console.log(c);
////////هنا الغه ذات نفسها عى الى بتحول كل حاجه تلقائى بس ده مشكله الان معنديش تحكم 
//لان زى اخدنا بلنا كل مره بيحول فيها كان بيول الا stringالى numberوجه فى الاخر حول stringالى string 
// طيب انا كل مره هقعد اشوف هيا هتخار اى على مزجها وميبقاش عندى تحكم فيا 

///////////////////////////////////////////////////////////////
