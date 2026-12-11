/**
 * @param {Array} arr
 * @param {number} depth
 * @return {Array}
 */
var flat = function (arr, n) {
    if (n === 0) return arr
    let temp = [...arr]
    let newArr = []
    for (i = 0; i < n; i++) {
        newArr = []
        for(j = 0; j < temp.length; j++) {
            if(Array.isArray(temp[j])) newArr.push(...temp[j])
            else newArr.push(temp[j])
        }
        temp = [...newArr]
    }
    return newArr
};