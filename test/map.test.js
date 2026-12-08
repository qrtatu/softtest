import assert from "node:assert";
import map from "../src/map.js";
import ceil from "../src/ceil.js";

// This is a comment :D

describe("map", () => {
    it("works with imported functions", () => {
        assert.deepEqual(
            map(
                [1, 2.3, 4.5, 6.7],
                (n) => ceil(n)
            ),
            [1, 3, 5, 7]
        )
    });

    it("works with lambdas", () => {
        assert.deepEqual(
            map(
                [1, 2, 3, 4, 5, 6, 7],
                (n) => n % 2 == 0
            ),
            [false, true, false, true, false, true, false]
        )
    });


    it("works with empty arrays", () => {
        assert.deepEqual(
            map(
                [],
                (n) => n % 2 == 0
            ),
            []
        )
    });

    it("works with null arrays", () => {
        assert.deepEqual(
            map(
                null,
                (n) => n % 2 == 0
            ),
            []
        )
    });

});