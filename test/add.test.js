import assert from "node:assert";
import add from "../src/add.js";

// This is a comment :D

describe("add", () => {
    it("works with non-negative integers", () =>{
        assert.equal(add(0, 0), 0);
        assert.equal(add(6, 7), 13);
        assert.equal(add(1, 99), 100);
        assert.equal(add(Infinity, Infinity), Infinity);
    });

    it("works with negative integers", () =>{
        assert.equal(add(-1, 1), 0);
        assert.equal(add(-6, -7), -13);
        assert.equal(add(1, -99), -98);
    });

    it("works with floats", () =>{
        assert.equal(add(1, 0.5), 1.5);
        assert.equal(add(9.000001, 0.001), 9.001001);
        assert.equal(add(-0.6, -0.7), -1.3);
    });

    it("works with string numbers", () =>{
        assert.equal(add(1, "1"), 2);
    }); 

    it("works with non-numeric values", () =>{
        assert.equal(add(1, null), 1);
        assert.equal(add(null, 67), 67);
        assert.equal(add(100, true), 101);
        assert.equal(add(123, []), 123);
        assert.equal(add(false, null), 0);
    }); 

});