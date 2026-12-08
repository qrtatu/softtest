import assert from 'node:assert';
import chunk from '../src/chunk.js';

describe('chunk', () => {
    it('splits list into multiple lists, determined by parameter length of each chunk', () =>{
        //assert.equal(chunk(['a', 'b', 'c', 'd'], 2), [['a', 'b'], ['c', 'd']])
        //assert.equal(chunk(['a', 'b', 'c', 'd']), [['a'], ['b'], ['c'], ['d']])
        assert.deepEqual(chunk([], 2), [])
        assert.deepEqual(chunk(null, 2), [])
    })
})