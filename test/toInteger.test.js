import assert from "node:assert";
import toInteger from "../src/toInteger.js";

describe("toInteger", () => {
    it("works with strings", () =>{
        assert.equal(toInteger("0"), 0);
        assert.equal(toInteger("1"), 1);
        assert.equal(toInteger("67"), 67);
    });

    it("rounds up and down correctly", () => {
        assert.equal(toInteger("0.1"), 0);
        assert.equal(toInteger(0.4), 0);
        assert.equal(toInteger(1.5), 2);
        assert.equal(toInteger(2.8), 3);
    });

    it("works for special numbers", () => {
        assert.equal(toInteger(Number.MIN_VALUE), 0);
        assert.equal(toInteger(Infinity), 1.7976931348623157e+308);
    });

    it("returns 0 for non-numeric values", () => {
        assert.equal(toInteger(null), 0);
        assert.equal(toInteger(true), 0);
        assert.equal(toInteger([]), 0);
    });

    it("throws an error for non-numeric values", () => {
        assert.throws(() => toInteger(null));
        assert.throws(() => toInteger(true));
        assert.throws(() => toInteger([]));
    });

});