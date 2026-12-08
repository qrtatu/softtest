import assert from "node:assert";
import toNumber from "../src/toNumber.js";

describe("toNumber", () => {
    it("works with normal string numbers", () =>{
        assert.equal(toNumber("0"), 0);
        assert.equal(toNumber("1"), 1);
        assert.equal(toNumber("67.67"), 67.67);
    });

    it("works with leading and trailing spaces/whitespaces in string numbers", () =>{
        assert.equal(toNumber("0 "), 0);
        assert.equal(toNumber(" 1"), 1);
        assert.equal(toNumber(" 67.67 "), 67.67);
    });

    it("works with binary, hexadecimal and octal numbers", () =>{
        assert.equal(toNumber("0x43"), 67);
        assert.equal(toNumber("0x12D687"), 1234567);
        assert.equal(toNumber("0b1000011"), 67);
        assert.equal(toNumber("0b100101101011010000111"), 1234567);
        assert.equal(toNumber("0o103"), 67);
        assert.equal(toNumber("0o4553207"), 1234567);
    });

    it("doesn't change normal numbers", () => {
        assert.equal(toNumber(0.1), 0.1);
        assert.equal(toNumber(0.46787), 0.46787);
        assert.equal(toNumber(6767676767676767676767), 6767676767676767676767);
        assert.equal(toNumber(20932483209483209.27398173891273), 20932483209483209.27398173891273);
    });

    it("works for special numbers", () => {
        assert.equal(toNumber(Number.MIN_VALUE), 5e-324);
        assert.equal(toNumber(Infinity), Infinity);
    });

    it("returns 0 for non-numeric values", () => {
        assert.equal(toNumber(null), 0);
        assert.equal(toNumber(true), 0);
        assert.equal(toNumber([]), 0);
    });

    it("throws an error for non-numeric values", () => {
        assert.throws(() => toNumber(null));
        assert.throws(() => toNumber(true));
        assert.throws(() => toNumber([]));
    });

});