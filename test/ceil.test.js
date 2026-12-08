import assert from "node:assert";
import ceil from '../src/ceil.js';

// This is a comment :D

describe('ceil', () => {
    it("rounds correctly up and not down", () =>{
        assert.equal(ceil(1.001), 2);
        assert.equal(ceil(4.5), 5);
        assert.equal(ceil(4.49, 1), 4.5);
        assert.equal(ceil(6.007), 7);
    })
});