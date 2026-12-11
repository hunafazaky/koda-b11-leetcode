/**
 * @param {*} obj
 * @param {*} classFunction
 * @return {boolean}
 */
var checkIfInstanceOf = function(obj, classFunction) {
    const type = typeof obj
    try {
        if (obj === undefined || obj === null) return false
        if (type === 'object') return obj instanceof classFunction
        return Object(obj) instanceof classFunction
    } catch {
        return false
    }
};

/**
 * checkIfInstanceOf(new Date(), Date); // true
 */