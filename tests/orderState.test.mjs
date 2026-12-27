import {test} from 'node:test';
import assert from 'node:assert/strict';
import {initial,reserve,attach,transition,unavailable,shippingEligible} from '../lib/orderState.ts';
const make=(id,ids=['img-2787'])=>({id,items:ids.map(id=>({id,price:'p'+id,cents:60000})),state:'ME',origin:'https://example.com',created:1,expires:2,status:'creating'});
test('atomic reservation logic blocks any overlap, even when part of an order is available',()=>{
 const l=initial();reserve(l,make('one',['a','b']));
 assert.throws(()=>reserve(l,make('two',['b','c'])),/UNAVAILABLE/);
 assert.deepEqual(unavailable(l),['a','b']);
});
test('repeated attempt resumes same order; changed item is rejected',()=>{
 const l=initial();const a=reserve(l,make('one'));assert.equal(reserve(l,make('one')),a);
 assert.throws(()=>reserve(l,make('one',['other'])),/ATTEMPT_CONFLICT/);
});
test('expiration releases only the confirmed session; sold work never becomes available',()=>{
 const l=initial();reserve(l,make('one'));attach(l,'one','cs_one');
 assert.throws(()=>transition(l,'one','cs_wrong','expired'),/Session mismatch/);
 transition(l,'one','cs_one','expired');reserve(l,make('two'));
 transition(l,'two','cs_two','paid');transition(l,'two','cs_two','expired');
 assert.throws(()=>reserve(l,make('three')),/UNAVAILABLE/);
});
test('ambiguous creation remains locked rather than risking a duplicate sale',()=>{
 const l=initial();reserve(l,make('one'));assert.throws(()=>reserve(l,make('two')),/UNAVAILABLE/);
});
test('state and ZIP exclusions reject AK, HI, territories and military destinations',()=>{
 const a=new Set(['ME','MA','FL','DC','CA']);
 assert.equal(shippingEligible({country:'US',state:'ME',postal_code:'04401'},a),true);
 assert.equal(shippingEligible({country:'US',state:'DC',postal_code:'20001'},a),true);
 for(const address of [{country:'US',state:'AK',postal_code:'99501'},{country:'US',state:'HI',postal_code:'96815'},{country:'CA',state:'ME',postal_code:'04401'},{country:'US',state:'CA',postal_code:'96815'},{country:'US',state:'FL',postal_code:'00901'},{country:'US',state:'CA',postal_code:'96201'}])assert.equal(shippingEligible(address,a),false);
});
