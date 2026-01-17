const { eventEmitter } = require('./event');

eventEmitter.on('greet', (name1, name2) => {
    console.log(`Hello, ${name1} and ${name2}! This is listener 1 responding.`);
});
