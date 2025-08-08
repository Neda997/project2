const arr = [1, 2, 2, 3, 4, 9, 9, 9, 9];

// const mySet = new Set(arr);
// const newArray = [...mySet];
// console.log(newArray);

const mySet =[...new Set(arr)];
console.log(mySet)

