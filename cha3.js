const arr = [85, 90, 78, 92]
function sum(arr){
let aver = 0 
 for ( let i = 0 ; i < arr.length ; i ++){
    aver += arr[i]
 }
 aver /= arr.length;
 return aver;
}
console.log(sum(arr))
