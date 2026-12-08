import assert from "node:assert";
import filter from "../src/filter.js";
import isBoolean from "../src/isBoolean.js";


describe("filter", () => {

    it("works with imported functions", () => {
        assert.deepEqual(
            filter(
                [true, "true", 1, "abc", false, null, true],
                isBoolean
            ),
            [true, false, true]
        )
    });

    it("works with lambdas", () => {
        assert.deepEqual(
            filter(
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                (n) => n % 2 == 0
            ),
            [2, 4, 6, 8, 10]    
        );

    });

    it("works for empty arrays", () => {
        assert.deepEqual(filter([], isBoolean), [[]]);
    })

    it("works for null arrays", () => {
        assert.deepEqual(filter(null, isBoolean), [[]]);
    })

});