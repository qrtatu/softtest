import assert from 'node:assert';
import words from '../src/words.js';

describe('words', () => {
    it('Splits string to array of its own words', () =>{
        assert.deepEqual(words("green what is your problem"), ['green', 'what', 'is', 'your', 'problem'])
        assert.deepEqual(words('Minni &      Mikki'), ['Minni', 'Mikki'])
        assert.deepEqual(words('Minni     &      Mikki', /[^, ]+/g), ['Minni', '&', 'Mikki'])
    })
});