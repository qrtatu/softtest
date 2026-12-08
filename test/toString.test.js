import assert from 'node:assert';
import toString from '../src/toString.js';

// This is a comment :D

describe('toString', () => {
    it('Converts values to a string', () =>{
        assert.equal(toString(2), '2');
        assert.equal(toString(-0), '-0');
        assert.equal(toString(null),'');
        assert.equal(toString(undefined), '');
    })
});