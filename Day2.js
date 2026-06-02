const arr = [1,2,3,4,5,6,7,8,10]

const result = arr.map(num => {
  return num *10
})

// console.log(result)

//fillter



const getevennumber = arr.filter(num=>num%2==0)

// console.log(getevennumber)

//find method


const findbignumber= arr.find(num=>num>12)

// console.log(findbignumber)



const addvalue = arr.reduce((acc,curr)=>{
    return acc+curr
})
// console.log(addvalue)


const cart = [
    {
        price:100
    },
    {
        price:400
    },
    {
        price:500
    },

]

const totalprice = cart.reduce((acc,item)=>{
    return acc + item.price
},0)

// console.log(totalprice)


const checkvalue = arr.some(num=>num>10)


// console.log(checkvalue)






const nums = [2,4,6]

const result = nums.every(num => num % 2 === 0)

console.log(result)