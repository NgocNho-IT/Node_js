function logger(message) {
    console.log("LOG:", message);
}

const privateVariable = 10;
function abc() {
    console('This is abc function')
}
module.exports = {
    logger,
    abc
};