/**
 * @param {number} rowsCount
 * @param {number} colsCount
 * @return {Array<Array<number>>}
 */
Array.prototype.snail = function(rowsCount, colsCount) {
    if (rowsCount * colsCount !== this.length) return []
    let newArr = []
    for(i = 0; i < colsCount; i++) {
        let arr = []
        if (i % 2 === 0) arr = this.splice(0, rowsCount)
        else arr = this.splice(0, rowsCount).reverse()
        
        for(j = 0; j < rowsCount; j++) {
            if (!newArr[j]) newArr[j] = []
            newArr[j].push(arr[j])
        }
    }
    return newArr
}

/**
 * const arr = [1,2,3,4];
 * arr.snail(1,4); // [[1,2,3,4]]
 */