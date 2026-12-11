var TimeLimitedCache = function() {
    this.token = {}
    this.time = {}
};

/** 
 * @param {number} key
 * @param {number} value
 * @param {number} duration time until expiration in ms
 * @return {boolean} if un-expired key already existed
 */
TimeLimitedCache.prototype.set = function(key, value, duration) {
    let status = false
    if (this.token[key]) status = true
    this.token[key] = value
    if (status === true) clearTimeout(this.time[key])
    this.time[key] = setTimeout(() => {
        delete this.token[key]
    }, duration)
    return status
};

/** 
 * @param {number} key
 * @return {number} value associated with key
 */
TimeLimitedCache.prototype.get = function(key) {
    if (this.token[key]) return this.token[key]
    return -1 
};

/** 
 * @return {number} count of non-expired keys
 */
TimeLimitedCache.prototype.count = function() {
    return Object.keys(this.token).length
};

/**
 * const timeLimitedCache = new TimeLimitedCache()
 * timeLimitedCache.set(1, 42, 1000); // false
 * timeLimitedCache.get(1) // 42
 * timeLimitedCache.count() // 1
 */