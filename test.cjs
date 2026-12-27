const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync('script.js','utf8');
function app(data, fail = false) {
  const storage = new Map([['cosmic-quests', data]]);
  const element = {addEventListener(){},classList:{toggle(){}},setAttribute(){},textContent:'',innerHTML:''};
  const context = vm.createContext({document:{querySelector:()=>element,querySelectorAll:()=>[],body:element},localStorage:{getItem(k){if(fail)throw new Error('blocked');return storage.get(k)},setItem(k,v){if(fail)throw new Error('blocked');storage.set(k,v)}}});
  vm.runInContext(source, context);
  return expr=>vm.runInContext(expr,context);
}
test('corrupt and unavailable storage do not crash',()=>{
  assert.equal(app('broken')('quests.length'),3);
  assert.equal(app(null,true)('quests.length'),3);
});
test('valid records survive, malformed records are filtered',()=>{
  const data=JSON.stringify([{id:'safe',title:'Testing',difficulty:'easy',completed:true},{id:'"><script>',title:'bad',difficulty:'easy',completed:false}]);
  const read=app(data); assert.equal(read('quests.length'),1); assert.equal(read('getRank(150).label'),'Commander');
});
