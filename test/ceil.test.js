import assert from "node:assert";
import ceil from "../src/ceil.js";

// This is a comment :D

describe("ceil", () => {
    it("rounds correctly up and not down", () =>{
        assert.equal(ceil(1.001), 2);
        assert.equal(ceil(4.5), 5);
        assert.equal(ceil(4.49, 1), 4.5);
        assert.equal(ceil(6.007), 7);
    });

    it("rounds with correct precision", () => {
        assert.equal(ceil(3.1415926535, 3), 3.142);
        assert.equal(ceil(3.1415926535, 7), 3.1415927);
        assert.equal(ceil(3.1415926535), 4);
    });

    it("works for negative numbers", () => {
        assert.equal(ceil(-1.5), -1);
        assert.equal(ceil(-6.7, 1), -6.7);
        assert.equal(ceil(-2.11, 1), -2.1);
    });

    it("works for 0, really big and small numbers", () => {
        assert.equal(ceil(0), 0);
        assert.equal(ceil(-0.1), 0);
        assert.equal(ceil(-902348327498237532957.4), -902348327498237532958);
        assert.equal(ceil(902348327498237532957.4), 902348327498237532958);
    })

});