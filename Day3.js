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

datafetch();

// const getdata = fetch("https://jsonplaceholder.typicode.com/users");

// getdata
//   .then((response) => response.json()).then((data)=>console.log(data))
//   .catch((errpr) => console.log(errpr));
