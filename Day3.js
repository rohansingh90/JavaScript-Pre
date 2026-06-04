//promises kya hota hai

const promises = new Promise((resolve, reject) => {
  const reslut = true;
  if (reslut) {
    console.log("data is fetched");
  } else {
    console.log("data is loading");
  }
});

promises
  .then((data) => console.log(data))
  .catch((error) => console.log(error))
  .finally((data) => console.log(data));

const datafetch = async () => {
  try {
    const data = await fetch("https://jsonplaceholder.typicode.com/users");
    // console.log(await data.json());
    const repsoneData = await data.json()
    const findName = repsoneData.forEach((data)=>{
        console.log(data.name)
    })
    // console.log(findName)
  } catch (error) {
    console.log(error);
  } 
};

// datafetch();

// const getdata = fetch("https://jsonplaceholder.typicode.com/users");

// getdata
//   .then((response) => response.json()).then((data)=>console.log(data))
//   .catch((errpr) => console.log(errpr));


//eventloop what is ?


// console.log("a");

setTimeout(() => {
    console.log("b")
}, 2000);

// console.log('c')




console.log("A");

setTimeout(() => {
  console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("B");










async function test() {
  console.log("1");

  await Promise.resolve();

  console.log("2");
}

console.log("A");

test();

console.log("B");










console.log("1");

setTimeout(() => {
  console.log("2");
}, 0);

Promise.resolve().then(() => {
  console.log("3");
});

console.log("4");











console.log("A");

Promise.resolve().then(() => {
  console.log("B");
});

console.log("C");