/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var filter = function(arr, fn) {
    const data = []
    for(i = 0; i < arr.length; i++) {
        if(fn(arr[i], i)) {
            data.push(arr[i])
        }
    }
    return data
};