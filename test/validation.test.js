import test from 'node:test'
import assert from 'node:assert/strict'
import {validate} from '../validate.js'
import {sample,groups} from './sample.js'

const edit=change=>[sample[0],{...sample[1],...change}]
test('reject ambiguous normalized search names across entries',()=>{
  for(const change of [
    {aliases:['仓库']},
    {aliases:['Ｇｉｔ']},
    {zh:sample[0].zh},
    {en:'G-i-t'}
  ]) assert.throws(()=>validate(edit(change),groups),/search collision/)
})
test('allow multiple spellings within the same entry',()=>{
  assert.doesNotThrow(()=>validate(edit({aliases:['PR','ＰＲ','Pull Request']}),groups))
})
test('reject unknown fields and missing required fields',()=>{
  assert.throws(()=>validate(edit({simlpe:'typo'}),groups),/unknown field/)
  const {simple,...without}=sample[1]
  assert.throws(()=>validate([sample[0],without],groups),/simple/)
  assert.throws(()=>validate(edit({sources:[{...sample[1].sources[0],statuss:'pending'}]}),groups),/unknown field/)
})
test('reject duplicate reference URLs per entry, but allow shared sources across entries',()=>{
  assert.throws(()=>validate(edit({sources:[...sample[1].sources,...sample[1].sources]}),groups),/duplicate source/)
  assert.throws(()=>validate(edit({sources:[...sample[1].sources,{...sample[1].sources[0],url:'https://example.org/'}]}),groups),/duplicate source/)
  assert.doesNotThrow(()=>validate(sample,groups))
})
test('invalid objects and malformed inputs fail validation',()=>{
  for(const rows of [null,{},[null,sample[1]],edit({sources:[null]}),edit({aliases:[null]}),edit({related:new Array(1)}),edit({sources:[{...sample[1].sources[0],url:'http://example.org'}]})])
    assert.throws(()=>validate(rows,groups))
})
