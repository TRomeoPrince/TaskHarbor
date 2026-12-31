import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

function start(fetch){
 const elements=new Map(),redirects=[],appended=[];
 const make=()=>({innerHTML:'',textContent:'',hidden:false,value:'',dataset:{},prepend(){},focus(){},addEventListener(){},querySelector(){return make();},append(x){appended.push(x);},setCustomValidity(){},reportValidity(){}});
 const get=id=>{if(!elements.has(id))elements.set(id,make());return elements.get(id);};
 const context=vm.createContext({document:{getElementById:get,createElement:make,addEventListener(){}},localStorage:{getItem(){return null;}},
  location:{pathname:'/dashboard',search:'',hash:'',replace:p=>redirects.push(p),assign:p=>redirects.push(p)},URLSearchParams,Intl,Date,Number,String,Object,Array,Promise,setTimeout,fetch,console});
 vm.runInContext(readFileSync(new URL('../public/app.js',import.meta.url),'utf8'),context);
 return {get,redirects,appended};
}
const tick=()=>new Promise(r=>setTimeout(r,10));
const reply=(status,error)=>async()=>({ok:false,status,json:async()=>({error})});

test('slow state request never shows the signed-out page',async()=>{
 const {get,redirects}=start(()=>new Promise(()=>{}));
 await tick();
 assert.equal(get('landing').hidden,true);assert.equal(get('auth').hidden,true);assert.equal(get('guest-nav').hidden,true);
 assert.match(get('notice').textContent,/Loading/);assert.deepEqual(redirects,[]);
});

test('server failure offers retry and does not sign the person out',async()=>{
 let calls=0;
 const {get,redirects,appended}=start(async()=>{calls++;return reply(500,'database timeout')();});
 await tick();
 assert.match(get('notice').textContent,/not been signed out/);assert.equal(get('landing').hidden,true);assert.deepEqual(redirects,[]);
 appended.at(-1).onclick();await tick();
 assert.equal(calls,2);assert.equal(appended.length,2);
});

test('non-JSON gateway error also offers retry',async()=>{
 const {get,redirects}=start(async()=>({ok:false,status:502,json:async()=>{throw new SyntaxError('bad json');}}));
 await tick();
 assert.match(get('notice').textContent,/could not be loaded/);assert.deepEqual(redirects,[]);
});

test('a real 401 goes to sign-in and keeps the destination',async()=>{
 const {redirects}=start(reply(401,'Please log in'));
 await tick();
 assert.deepEqual(redirects,['/login?next=%2Fdashboard']);
});
