/**
 * @param {Function} fn
 * @return {Function}
 */
function memoize(fn) {
    const data = {}
    return function(...args) {
        if (data[args] !== undefined) return data[args]
        data[args] = fn(...args)
        return data[args]
    }
}


/** 
 * let callCount = 0;
 * const memoizedFn = memoize(function (a, b) {
 *	 callCount += 1;
 *   return a + b;
 * })
 * memoizedFn(2, 3) // 5
 * memoizedFn(2, 3) // 5
 * console.log(callCount) // 1 
 */