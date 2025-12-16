const arr = ['A', 'B', 'A', 'B', 'A', 'B','B', 'C', 'A']
let count =[0,0,0]
let winner  = 0 ;
let stand = ['A', 'B', 'C'];
let equalindex = [];
let maxCount = count[winner];

for (let i = 0 ; i < arr.length ; i ++){
    if (arr[i] =='A')count[0] ++;
    if (arr[i] =='B')count[1] ++;
    if (arr[i] =='C')count[2] ++;
}

for( let i = 0 ; i < count.length ; i ++){
    if (count[i] > count[winner]){
        winner = i
    }
}


for (let i = 0; i < count.length; i++) {
    if (count[i] == maxCount) {
        equalindex.push(i)
    }
}
if (equalindex.length > 1) {
    console.log("It's a tie between:")
    for (let i = 0; i < equalindex.length; i++) {
        console.log(stand[equalindex[i]] + " with " + count[equalindex[i]] + " votes")
    }
} else {
    console.log(stand[winner] + " is the winner with " + count[winner] + " votes")
}