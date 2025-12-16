const str = "hello wOooooooOOOOrld"
let word = 0
for (let i =0 ; i< str.length;i++){
    
    if (str[i] !== ' ' && (i === 0 || str[i-1] ==' ')){
        word++;
    }
}
console.log(word)