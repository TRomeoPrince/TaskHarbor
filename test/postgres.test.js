import test from 'node:test';
import assert from 'node:assert/strict';
test('PostgreSQL: authentication, referrals, hold and final moderation', {skip: !process.env.TEST_DATABASE_URL}, async()=>{
 const {Pool}=await import('pg');
 const schema='taskharbor_test_'+crypto.randomUUID().replaceAll('-','');
 const setup=new Pool({connectionString:process.env.TEST_DATABASE_URL});
 await setup.query('CREATE SCHEMA '+schema);
 process.env.DATABASE_URL=process.env.TEST_DATABASE_URL;
 process.env.PGOPTIONS='-c search_path='+schema;
 const {pool}=await import('../postgres.js');
 assert.equal((await pool.query('SELECT current_schema() AS name')).rows[0].name,schema,'Tests must use their disposable schema');
 await pool.query(await (await import('node:fs/promises')).readFile(new URL('../neon-schema.sql',import.meta.url),'utf8'));
 process.env.NO_LISTEN='1';process.env.DB_PATH=':memory:';process.env.ADMIN_PASSWORD='IntegrationTestOnly123';
 const {server,db}=await import('../server-postgres.js');
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 const base='http://127.0.0.1:'+server.address().port;
 process.env.PUBLIC_ORIGIN=base;
 process.env.PUBLIC_ORIGIN_ALIASES='https://taskharbor.cc.cd,https://www.taskharbor.cc.cd';
 for(const page of ['/','/dashboard','/dashboard/','/login','/signup','/payouts','/payouts/','/profile','/profile/','/contact']){const response=await fetch(base+page);assert.equal(response.status,200,page);assert.match(response.headers.get('content-type'),/text\/html/);assert.equal(response.headers.get('set-cookie'),null,'navigation must not replace session cookies');}
 assert.deepEqual(await (await fetch(base+'/api/session')).json(),{user:null});
 let reader;
 try{
 async function post(path,data,cookie=''){const r=await fetch(base+'/api/'+path,{method:'POST',headers:{'Content-Type':'application/json',Cookie:cookie,Origin:base},body:JSON.stringify(data)});return {status:r.status,data:await r.json(),cookie:r.headers.get('set-cookie')?.split(';')[0]};}
 const admin=await post('login',{email:'admin@local.test',password:'IntegrationTestOnly123'});assert.equal(admin.status,200);
 // Regression: authenticated navigation between canonical www/apex hosts.
 // The network connection stays local; http.request controls the Host header
 // explicitly, unlike fetch implementations that may normalize it.
 const http=await import('node:http');
 async function hostnameRequest(host,path,options={}){
  const method=options.method||'GET',body=options.body===undefined?null:JSON.stringify(options.body);
  return await new Promise((resolve,reject)=>{
   const headers={Host:host,...(method==='POST'?{'Content-Type':'application/json',Origin:'https://'+host}:{}),...(options.cookie?{Cookie:options.cookie}:{})};
   const req=http.request({hostname:'127.0.0.1',port:server.address().port,path,method,headers},res=>{
    const chunks=[];res.on('data',chunk=>chunks.push(chunk));res.on('end',()=>resolve({status:res.statusCode,cookie:res.headers['set-cookie']?.join('; ')||'',body:Buffer.concat(chunks).toString('utf8')}));
   });
   req.on('error',reject);req.end(body);
  });
 }
 const crossLogin=await hostnameRequest('www.taskharbor.cc.cd','/api/login',{
  method:'POST',body:{email:'admin@local.test',password:'IntegrationTestOnly123'}
 });
 assert.equal(crossLogin.status,200,crossLogin.body);
 const cookies=crossLogin.cookie;
 // The first cookie is host-only: this is the reliable fallback if a
 // browser rejects a shared-domain cookie on an AppSail custom hostname.
 assert.match(cookies,/^session=[a-f0-9]{64}; HttpOnly; SameSite=Lax; Path=\/; Secure; Max-Age=86400/);
 assert.match(cookies,/session_shared=[a-f0-9]{64}; HttpOnly; SameSite=Lax; Path=\/; Secure; Domain=taskharbor\.cc\.cd; Max-Age=86400/);
 const sessionCookie=cookies.match(/^session=[a-f0-9]{64}/)[0];
 const sharedSessionCookie=cookies.match(/session_shared=[a-f0-9]{64}/)[0];
 const sessionInfo=await hostnameRequest('www.taskharbor.cc.cd','/api/session',{cookie:sessionCookie});
 assert.equal(sessionInfo.status,200);
 assert.equal(JSON.parse(sessionInfo.body).user.email,'admin@local.test');
 assert.equal(JSON.parse(sessionInfo.body).user.role,'admin');
 for(const [site,cookie] of [
  ['www.taskharbor.cc.cd',sessionCookie],
  ['www.taskharbor.cc.cd',sharedSessionCookie],
  ['taskharbor.cc.cd',sharedSessionCookie]
 ]){
  for(const route of ['/api/state','/api/contact']){
   const response=await hostnameRequest(site,route,{cookie});
   assert.equal(response.status,200,site+' '+route+' must keep session: '+response.body);
  }
 }
 const overlapped='session='+('0'.repeat(64))+'; '+sessionCookie+'; '+sharedSessionCookie;
 assert.equal((await hostnameRequest('www.taskharbor.cc.cd','/api/state',{cookie:overlapped})).status,200);
 const signedOut=await hostnameRequest('www.taskharbor.cc.cd','/api/logout',{method:'POST',cookie:overlapped,body:{}});
 assert.equal(signedOut.status,200,signedOut.body);
 assert.match(signedOut.cookie,/session_shared=; HttpOnly; SameSite=Lax; Path=\/; Secure; Domain=taskharbor\.cc\.cd; Max-Age=0/);
 assert.equal((await hostnameRequest('www.taskharbor.cc.cd','/api/state',{cookie:sessionCookie})).status,401);
 assert.equal((await hostnameRequest('taskharbor.cc.cd','/api/state',{cookie:sharedSessionCookie})).status,401);
 const referrer=await post('register',{email:'referrer@test.local',password:'ReferrerPassword123'});assert.equal(referrer.status,200);
 const referrerState=()=>fetch(base+'/api/state',{headers:{Cookie:referrer.cookie}}).then(r=>r.json());
 const referralCode=(await referrerState()).profile.short_code;
 const worker=await post('register',{email:'worker@test.local',password:'WorkerPassword123',referralCode});assert.equal(worker.status,200);
 const stream=await fetch(base+'/api/events',{headers:{Cookie:admin.cookie}});assert.match(stream.headers.get('content-type'),/text\/event-stream/);reader=stream.body.getReader();assert.match(new TextDecoder().decode((await reader.read()).value),/event: change/);
 const event=reader.read();
 const created=await post('tasks',{title:'HTTP test',description:'Instructions',rewardAmount:'2.50',provider:'manual-telegram',externalId:'referral-http-test'},admin.cookie);assert.equal(created.status,200);
 const change=await Promise.race([event,new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Live notification timed out')),3000);timer.unref();})]);assert.match(new TextDecoder().decode(change.value),/event: change/);
 const stateResponse=await fetch(base+'/api/state',{headers:{Cookie:worker.cookie}});const state=await stateResponse.json();assert.equal(stateResponse.status,200,JSON.stringify(state));assert.equal(state.tasks[0].reward,250);const id=state.tasks[0].id;
 assert.equal((await post('claim',{taskId:id},worker.cookie)).status,200);
 assert.equal((await post('submit',{taskId:id,content:'Evidence'},worker.cookie)).status,200);
 const reviewed=await (await fetch(base+'/api/state',{headers:{Cookie:admin.cookie}})).json();assert.equal(reviewed.submissions[0].content,'Evidence');
 assert.equal((await post('review',{id:reviewed.submissions[0].id,decision:'approved',note:'Checked'},admin.cookie)).status,200);
 const heldAudit=await db.get("SELECT resource_id,after_summary FROM security_audit_events WHERE action='task.submission_held'");
 assert.ok(heldAudit,'submission hold must be audited');assert.equal(heldAudit.resource_id,id);assert.equal(JSON.parse(heldAudit.after_summary).moderation_status,'hold');assert.equal(heldAudit.after_summary.includes('Checked'),false,'review notes must not enter audit summaries');
 assert.equal((await referrerState()).wallet.available,0);
 assert.equal((await post('moderation',{taskId:id,decision:'approved',note:'Too early'},admin.cookie)).status,400);
 assert.equal((await referrerState()).wallet.available,0);
 await db.run('UPDATE moderation SET hold_until=0 WHERE task_id=?',id);assert.equal((await post('moderation',{taskId:id,decision:'approved',note:'Upstream approved'},admin.cookie)).status,200);
 const finalAudit=await db.get("SELECT resource_id,after_summary FROM security_audit_events WHERE action='task.moderation_decision'");
 assert.ok(finalAudit,'final moderation decision must be audited');assert.equal(finalAudit.resource_id,id);assert.equal(JSON.parse(finalAudit.after_summary).submission_status,'approved');assert.equal(JSON.parse(finalAudit.after_summary).reward_credited_minor,250);assert.equal(finalAudit.after_summary.includes('Upstream approved'),false,'moderation notes must not enter audit summaries');
 assert.equal((await referrerState()).wallet.available,1);
 assert.notEqual((await post('moderation',{taskId:id,decision:'approved',note:'Duplicate'},admin.cookie)).status,200);
 assert.equal((await referrerState()).wallet.available,1);
 const paid=await (await fetch(base+'/api/state',{headers:{Cookie:worker.cookie}})).json();assert.equal(paid.wallet.available,250);
 await db.run('INSERT INTO exchange_sync VALUES(1,?,?,?,NULL)','test-provider',Date.now(),Date.now()+86400000);
 await db.run('INSERT INTO rates VALUES(?,?,?)','UGX',3700000000,Date.now());
 const quote=await post('quote',{currency:'UGX',amount:'7400'},worker.cookie);
 assert.equal(quote.status,200,JSON.stringify(quote.data));assert.equal(quote.data.usd_cents,200);
 await db.run("UPDATE rates SET rate=4000000000 WHERE currency='UGX'");
 assert.equal((await post('withdraw',{quoteId:quote.data.id,destination:'test@example.test'},worker.cookie)).status,200);
 // The audit row must commit atomically with the wallet reservation and withdrawal.
 const withdrawalAudit=await db.get("SELECT action,actor_id,resource_type,resource_id,reason,outcome,after_summary FROM security_audit_events WHERE action='withdrawal.requested'");
 assert.ok(withdrawalAudit,'successful withdrawal must have an audit event in its transaction');
 assert.equal(withdrawalAudit.actor_id,(await db.get("SELECT id FROM users WHERE email='worker@test.local'")).id);
 assert.equal(withdrawalAudit.resource_type,'withdrawal');
 assert.equal(withdrawalAudit.outcome,'completed');
 assert.equal(JSON.parse(withdrawalAudit.after_summary).status,'requested');
 assert.equal(withdrawalAudit.after_summary.includes('test@example.test'),false,'destination must never be written to audit summaries');
 assert.equal((await post('withdraw',{quoteId:quote.data.id,destination:'duplicate'},worker.cookie)).status,400);
 assert.equal((await db.get("SELECT COUNT(*)::int AS count FROM security_audit_events WHERE action='withdrawal.requested'")).count,1,'failed duplicate withdrawal must not append a success event');
 assert.equal((await post('payout',{id:withdrawalAudit.resource_id,decision:'paid',reference:'test-provider-reference'},admin.cookie)).status,200);
 const payoutAudit=await db.get("SELECT action,actor_id,resource_type,resource_id,outcome,after_summary FROM security_audit_events WHERE action='withdrawal.payout_decision'");
 assert.ok(payoutAudit,'staff payout decision must have an audit event');
 assert.equal(payoutAudit.actor_id,(await db.get("SELECT id FROM users WHERE email='admin@local.test'")).id);
 assert.equal(payoutAudit.resource_id,withdrawalAudit.resource_id);
 assert.equal(JSON.parse(payoutAudit.after_summary).status,'paid');
 assert.equal(payoutAudit.after_summary.includes('test-provider-reference'),false,'provider reference must not enter audit summaries');
 const after=await (await fetch(base+'/api/state',{headers:{Cookie:worker.cookie}})).json();
 assert.equal(after.wallet.available,50);assert.equal(after.withdrawals[0].rate,3700000000);
 assert.equal((await post('quote',{currency:'USD',amount:'1.00'},worker.cookie)).status,400);
 const staged=await post('tasks',{title:'Staged PG task',description:'Private PG instructions',rewardAmount:'0.12',fields:[{label:'Reference',value:'private-reference',copy:true}],steps:[{title:'First',instruction:'first-private'},{title:'Second',instruction:'second-private'}]},admin.cookie);
 assert.equal(staged.status,200,JSON.stringify(staged.data));
 const task=await db.get("SELECT id FROM tasks WHERE title='Staged PG task'");
 const otherView=await referrerState();assert.equal(otherView.tasks.find(t=>t.id===task.id).fields.length,0);
 assert.equal((await post('claim',{taskId:task.id},worker.cookie)).status,200);
 assert.equal((await post('submit',{taskId:task.id,content:'Original PG evidence'},worker.cookie)).status,200);
 const view=()=>fetch(base+'/api/state',{headers:{Cookie:worker.cookie}}).then(r=>r.json());
 let current=(await view()).tasks.find(t=>t.id===task.id);
 assert.equal(current.fields[0].value,'private-reference');assert.equal(current.steps[1].instruction,'');
 assert.equal((await post('step',{taskId:task.id,id:current.steps[1].id,content:'Too early'},worker.cookie)).status,400);
 for(const step of current.steps)assert.equal((await post('step',{taskId:task.id,id:step.id,content:'Evidence '+step.title},worker.cookie)).status,200);
 assert.equal((await post('correction',{taskId:task.id,stepId:current.steps[0].id,content:'Fix first result'},admin.cookie)).status,200);
 current=(await view()).tasks.find(t=>t.id===task.id);assert.equal(current.steps[0].completed,0);assert.ok(current.history.some(h=>h.content==='Evidence First'));
 assert.equal((await db.get('SELECT content FROM submissions WHERE task_id=?',task.id)).content,'Original PG evidence');
 for(const step of current.steps)assert.equal((await post('step',{taskId:task.id,id:step.id,content:'Corrected '+step.title},worker.cookie)).status,200);
 const sub=await db.get('SELECT id FROM submissions WHERE task_id=?',task.id);
 assert.equal((await post('review',{id:sub.id,decision:'approved',note:'Checked'},admin.cookie)).status,200);
 assert.equal((await view()).wallet.held,12);assert.equal((await view()).wallet.available,50);
 // Multiple claims stay independent, including while earlier work awaits review.
 const multiIds=[];
 for(const title of ['Multi A','Multi B','Multi C']){
  const created=await post('tasks',{title,description:'Multiple claim regression',rewardAmount:'0.12'},admin.cookie);
  assert.equal(created.status,200,JSON.stringify(created.data));
  multiIds.push((await db.get('SELECT id FROM tasks WHERE title=?',title)).id);
 }
 const [taskA,taskB,taskC]=multiIds;
 assert.equal((await post('claim',{taskId:taskA},worker.cookie)).status,200);
 assert.equal((await post('claim',{taskId:taskB},worker.cookie)).status,200);
 for(const taskId of [taskA,taskB])assert.equal((await db.get('SELECT status FROM tasks WHERE id=?',taskId)).status,'claimed');
 assert.equal((await post('submit',{taskId:taskA,content:'Multi-task evidence'},worker.cookie)).status,200);
 assert.equal((await post('claim',{taskId:taskC},worker.cookie)).status,200);
 assert.equal((await db.get('SELECT status FROM tasks WHERE id=?',taskA)).status,'submitted');
 const workerId=(await db.get("SELECT id FROM users WHERE email='worker@test.local'")).id;
 for(const taskId of multiIds){
  const duplicate=await post('claim',{taskId},referrer.cookie);
  assert.equal(duplicate.status,400);assert.match(duplicate.data.error,/Task is no longer available/);
  assert.equal((await post('claim',{taskId},worker.cookie)).status,400);
  assert.equal((await db.get('SELECT worker_id FROM tasks WHERE id=?',taskId)).worker_id,workerId);
  assert.equal((await db.get('SELECT worker_id FROM leases WHERE task_id=?',taskId)).worker_id,workerId);
 }
 const blocked=await fetch(base+'/api/claim',{method:'POST',headers:{Origin:'https://untrusted.example',Cookie:worker.cookie,'Content-Type':'application/json'},body:JSON.stringify({taskId:id})});assert.equal(blocked.status,403);
 assert.equal((await fetch(base+'/api/state')).status,401);
 }finally{await reader?.cancel();server.closeAllConnections();await new Promise(resolve=>server.close(resolve));await pool.end();await setup.query('DROP SCHEMA '+schema+' CASCADE');await setup.end();}
});
