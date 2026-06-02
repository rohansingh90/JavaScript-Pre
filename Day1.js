const student = {
name:"rohan"
}

student.name="komal"
// console.log(student);



const arr = [5,6]

arr.push(4)

// console.log(arr)

//Global scope

var a = 12

function greet(){
    console.log(a)
}
// greet()


//Function scope


function add(){
    const a = 12;
    const b = 23
    console.log(a+b)
}

// add()


//blocked scope

if(a){
    const a = 12
    // console.log(a)
}




{
  var a = 10
  let b = 20
}

// console.log(a)
// console.log(b)






// console.log(x)
var x = 5



// console.log(X)
let X = 5

// for(var i = 0; i < 3; i++) {
//   setTimeout(() => {
//     console.log(i)
//   }, 1000)
// }

// sayHello()
function sayHello() {
  console.log("hello")
}









var a = 1

function test() {
  console.log(a)
  var a = 2
}

// test()




function x1() {
  if(true) {
    var a = 10
    let b = 20
  }

  console.log(a)
  console.log(b)
}

// x1()





function addto1(a,b){
console.log(a+b)
}

// addto(12,23)

const addto = (a,b)=>{
console.log(a+b)
}

// addto(12,12)


function greet1(name){
    console.log("hello", name)
}

function express(callback){
    callback('rohan')
}

// express(greet1)






const evennumber = [1,2,3,4,5,6,7,8,9,10]
function getEvenenumber(arr){
  for(let i=0; i<=arr.length; i++){
    if(arr[i]%2==0){
      console.log(arr[i])
    }
  }
}
getEvenenumber(evennumber)


const filternumber = evennumber.filter(num=>num%2==0)

// console.log(filternumber)