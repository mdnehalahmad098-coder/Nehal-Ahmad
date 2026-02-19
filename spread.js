//Note:- spread operator ... use to unpack the Elements & rest operator ... use to pack elements.

//it print as a normal array.
// let arr1=[1,2,3,4,5]
// console.log([...arr1]);


//when we use of curly braces{} at the place of square bracket[], it print as key with value.
// let arr1=[1,2,3,4,5]
// console.log({...arr1});


//swallow copy.
// let arr1=[1,2,3,4,5]
// let arr2=arr1
// arr2.push(6)
// console.log(arr1);
// console.log(arr2);


//merged two array.
// let arr1=[1,2,3,4,5]
// let arr2=[6,7,8]
// let arr3=[...arr1,...arr2]
// console.log(arr1);
// console.log(arr2);
// console.log(arr3);


//here we merged 3 array in 1 array.
// let arr1=[1,2,3,4,5]
// let arr2=[6,7,8]
// let arr4=[10,20]
// let arr3=[...arr1,...arr2,...arr4]
// console.log(arr1);
// console.log(arr2);
// console.log(arr3);


//here we use only split() function.it print as same as 'Nehal Ahmad'
// let string="Nehal Ahmad"
// console.log(string.split())


//here we use of Double inverted comma in split("")function.it print each character separtely in single invererted comma.
// let string="Nehal Ahmad"
// console.log(string.split(""))


//when we use of ...string it split all character.without inverted comma.
// let string="Nehal Ahmad"
// console.log(...string)


//when we use of [...string] it split all character as seprate in single inverted comma.
// let string="Nehal Ahmad"
// console.log([...string])


//when we use of {...string} it split all character in column wise key and value.
// let string="Nehal Ahmad"
// console.log({...string})


//here we print then it gives output it gives same name in both obj1 & obj2.
// let obj1={
//     "name":"Nehal", 
//     "age":21,
//     "class1":"CSE-21"
// }
// let obj2=obj1
// obj2.name="Rahul"
// console.log(obj1)
// console.log(obj2)


//here ... indicate spread operator after using this,swallow copy.
// let obj1={
//     "name":"Nehal", 
//     "age":21,
//     "class1":"CSE-21"
// }
// let obj2={...obj1}
// obj2.name="Rahul"
// console.log(obj1)
// console.log(obj2)


//here merged will be unsuccessful because all value have same key in both obj1 & obj2.
// let obj1={
//     "name":"Nehal", 
//     "age":21,
//     "class1":"CSE-21"
// }
// let obj2={
//     "name":"Nikhill", 
//     "age":22,
//     "class1":"CSE-21"
// }
// let obj3={...obj1,...obj2}
// console.log(obj1)
// console.log(obj2)
// console.log(obj3)


//here merged will be successful because all value have different key in both obj1 & obj2.
// let obj1={
//     "name1":"Nehal", 
//     "age1":21,
//     "class1":"CSE-21"
// }
// let obj2={
//     "name2":"Nikhill", 
//     "age2":22,
//     "class2":"CSE-21"
// }
// let obj3={...obj1,...obj2}
// console.log(obj1)
// console.log(obj2)
// console.log(obj3)


//sum of array elements.in which we use of indices.
// let arr=[1,2]
// function add(a,b){
//     console.log(a+b)
// }
// add(arr[0],arr[1])


//sum of array elements.in which we dont use of indices,here we use of ...arr.
// let arr=[1,2,3,4,5]
// function add(a,b,c,d,e){
//     console.log(a+b+c+d+e)
// }
// add(...arr)


let arr=[1,2,3,4,5,6,7,8,9,10]
function add(a,b,c,...y){  //---> ... use as a rest operator.
    console.log(a,b,c,y)
}
add(...arr)  //---> here ... use as a spread operator.