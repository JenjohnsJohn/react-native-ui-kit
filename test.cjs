const assert = require('node:assert/strict');
const model = require('./model');
assert.equal(model(0,-1),0);
assert.equal(model(10,1),10);
assert.equal(model(5,-1),4);
