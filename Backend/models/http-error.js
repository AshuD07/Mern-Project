class HttpError extends Error {
    constructor(message, errorCode) {
        super(message);  // super calls the constructor of class Error (ADDS A MESSAGE PROPERTY)
        this.code = errorCode; // adds a new property called code using the this keyword
    }
}

module.exports = HttpError; 