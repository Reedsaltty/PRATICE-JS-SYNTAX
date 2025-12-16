function challenge1(w, h) {
    let rectangleString = '';
    // Your code
    for (let i = 0  ; i < h ; i ++ ){
        for( let j = 0 ; j < w ; j ++ ){
            rectangleString += '*'
        }
       rectangleString += '\n'
    }
    return rectangleString;
}
console.log((challenge1(3,4)))
