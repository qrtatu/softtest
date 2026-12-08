import assert from 'node:assert';
import toString from '../src/toString.js';

describe('toString (planned test)', () => {
    it('Converts string to a string', () =>{
        assert.equal(toString('hello world'), 'hello world');
        assert.equal(toString(''), '');
    })
    it('Converts number values to a string', () =>{
        assert.equal(toString(15), '15');
        assert.equal(toString(13.42), '13.42');
        assert.equal(toString(-0), '-0');
    })
    it('Converts lists to a string', () =>{
        assert.equal(toString([4, 5, 6]), '4,5,6');
    })
    it('Converts null to a string', () =>{
        // missing handling in code
        assert.equal(toString(null),'');
    })
    it('Converts undefined values to a string', () =>{
        // missing handling in code
        assert.equal(toString(undefined), '');
    })
});
describe('toString (extra tests)', () => {

    it('Converts number values to a string', () =>{
        assert.equal(toString(0), '0');
    })
    it('Converts lists to a string', () =>{
        assert.equal(toString([6, 7, 8, 9]), '6,7,8,9');
        assert.equal(toString(['savu', 'nuolee', 'raunioita']), 'savu,nuolee,raunioita');
    })
    it('Converts boolean to a string', () =>{
        assert.equal(toString(true), 'true');
    })
    it('Converts symbol values to a string', () =>{
        // symbol should return as boolean true from toString.isSymbol which should be converted to string but is not
        assert.equal(toString(Symbol.iterator), 'true');
    })
});