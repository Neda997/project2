// for(let i= 1; i <= 5; i++){
//     let string =" ";
//     for(let j=1; j >= i; j++){
//         string += j ;
//     }
//     console.log(string);
// }

// const array = [4, 2, 34, 4, 1, 12, 1, 4];
// const newArray =[];
// const duplicates =[];

// for(let i= 0; i < array.length; i++){
//     if(newArray.indexOf(array[i]) === -1){
//         newArray.push(array[i]);
//     }else if(duplicates.indexOf(array[i]) === -1){
//         duplicates.push(array[i]);
//     }
// }

// console.log(newArray);
// console.log(duplicates);



const countLetter = (str, letter) => {
    str = str.toLowercase()
    for(let i=0; i < str.length; i++){
        if(str[i] === letter){
            console.log(str[i]);
        }
    }
}

countLetter("saam", "l");



