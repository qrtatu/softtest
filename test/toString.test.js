import assert from 'node:assert';
import toString from '../src/toString.js';

// This is a comment :D

describe('toString', () => {
    it('Converts values to a string', () =>{
        assert.equal(toString('hello world'), 'hello world');
        assert.equal(toString(''), '');
        assert.equal(toString(15), '15');
        assert.equal(toString(13.42), '13.42');
        assert.equal(toString([4, 5, 6]), '4,5,6');
        assert.equal(toString(0), '0');
        assert.equal(toString(-0), '-0');
        assert.equal(toString([6, 7, 8, 9]), '6,7,8,9');
        assert.equal(toString(['savu', 'nuolee', 'raunioita']), 'savu,nuolee,raunioita');
        assert.equal(toString(true), 'true');

        //symbol should return as boolean true from toString.isSymbol
        //assert.equal(toString(Symbol.iterator), 'true');
        //assert.equal(toString(null),'');
        //assert.equal(toString(undefined), '');
    })
});