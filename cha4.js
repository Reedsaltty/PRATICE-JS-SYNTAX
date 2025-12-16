const str = "hello wOooooooOOOOrld"
let count = 0
for (let i =0 ; i< str.length;i++){
    if ( str[i] == 'o' ||  str[i] == 'O' ){
        count++
    }
}
console.log(count)