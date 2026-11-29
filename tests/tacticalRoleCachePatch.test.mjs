import test from "node:test";
import assert from "node:assert/strict";
import {patchTacticalRoleCacheRows} from "../src/utils/tacticalRoleCachePatch.mjs";

test("las fichas verificadas se actualizan inmediatamente en la caché compartida",()=>{
  const rows=[
    {id:"a",name:"Jugador A",description:"",tactical_roles:[],ca:175,team_id:"t1"},
    {id:"b",name:"Jugador B",description:"🧠 Advanced Playmaker",tactical_roles:[{name:"🧠 Advanced Playmaker"}],ca:162}
  ];
  const roles=[{name:"💥 The Destroyer",description:"Recupera balones"},{name:"⚓ The Anchorman",description:"Protege la base"}];
  const changes=new Map([["a",{description:roles[0].name,tactical_roles:roles}]]);
  const updated=patchTacticalRoleCacheRows(rows,changes);
  assert.equal(updated[0].description,"💥 The Destroyer");
  assert.deepEqual(updated[0].tactical_roles,roles);
  assert.equal(updated[0].ca,175);
  assert.equal(updated[0].team_id,"t1");
  assert.strictEqual(updated[1],rows[1]);
  assert.equal(rows[0].description,"");
});
test("una caché aún sin cargar no se reemplaza por una lista parcial",()=>{
  const changes=new Map([["a",{description:"Rol",tactical_roles:[]}]]);
  assert.equal(patchTacticalRoleCacheRows(undefined,changes),undefined);
  assert.equal(patchTacticalRoleCacheRows(null,changes),null);
});
