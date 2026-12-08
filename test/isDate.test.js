import assert from 'node:assert';
import isDate from '../src/isDate.js';

describe('isDate', () => {
    it('checks if value is a date', () =>{
        assert.equal(isDate(new Date()), true)
        assert.equal(isDate('kuudes seittemättä'), false)
        assert.equal(isDate('1.1.1999'), false)
        //assert.equal(isDate(), )
        //assert.equal(isDate(), )
        //assert.equal(isDate(), )
        //assert.equal(isDate(), )
    })
});