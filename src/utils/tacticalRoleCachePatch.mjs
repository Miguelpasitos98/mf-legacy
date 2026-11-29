/**
 * Refresh the shared Players snapshot with roles that were independently
 * read back and verified after saving. Preserve every unrelated field and
 * leave the cache untouched if its full list has not yet loaded.
 */
export function patchTacticalRoleCacheRows(rows, verifiedPatches) {
  if(!Array.isArray(rows) || !verifiedPatches?.size) return rows;
  return rows.map(row=>{
    const id=String(row?.id||row?._id||row?.data?.id||"");
    const patch=verifiedPatches.get(id);
    return patch ? {...row,tactical_roles:patch.tactical_roles,description:patch.description} : row;
  });
}
