import assert from 'node:assert';
import chunk from '../src/chunk.js';

describe('chunk (planned tests)', () => {
    it('splits list into multiple lists, determined by parameter length of each chunk', () =>{
        assert.equal(chunk((['a', 'b', 'c', 'd', 'e']), [['a'], ['b'], ['c'], ['d'], ['e']]))
        assert.equal(chunk((['a', 'b', 'c', 'd', 'e'], 3), [['a', 'b', 'c'], ['d', 'e']]))
    });
    it('check for 0 list size', () =>{
        assert.deepEqual(chunk((['a', 'b', 'c', 'd', 'e'], 0),[]))
    });
    it('check for NaN list size', () =>{
        assert.deepEqual(chunk((['a', 'b', 'c', 'd', 'e'], NaN),[]))
    });
    it('check for null list size', () =>{
        assert.deepEqual(chunk((['a', 'b', 'c', 'd', 'e'], null),[]))
    });
    it('check for undefined list size', () =>{
        assert.deepEqual(chunk((['a', 'b', 'c', 'd', 'e'], undefined),[]))
    });
})

describe('chunk (extra tests)', () => {
    it('splits list into multiple lists, determined by parameter length of each chunk', () =>{
        assert.equal(chunk(['a', 'b', 'c', 'd'], 2), [['a', 'b'], ['c', 'd']])
        assert.equal(chunk(['a', 'b', 'c', 'd']), [['a'], ['b'], ['c'], ['d']])
    });
    it('check for null and empty lists', () =>{
        assert.deepEqual(chunk([], 2), [])
        assert.deepEqual(chunk(null, 2), [])
    });
})