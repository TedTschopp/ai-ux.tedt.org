/**
 * UX176 + UX508. Own the controller in the host, outside the view.
 * Commands are local UI decisions. They grant no backend authority.
 */
const fields = ['id','recipient','address','subject','body','attachment'];
function snapshot(value) {
  if (!value || typeof value !== 'object') throw new TypeError('Provide a draft.');
  const draft = {};
  for (const key of fields) {
    const field = value[key] ?? '';
    if (typeof field !== 'string' || (key !== 'attachment' && !field.trim())) {
      throw new TypeError('Invalid draft field '+key);
    }
    draft[key] = field;
  }
  return Object.freeze(draft);
}
export function changes(before, after) {
  return fields.filter(k => before[k] !== after[k]);
}
export function createApproval(initial, {hold = true} = {}) {
  const original = snapshot(initial);
  let sequence = 0;
  let state;
  function update(values) {
    state = Object.freeze({...state,...values, revision:++sequence});
    return state;
  }
  function reset() {
    return update({draft:original, phase:'review', hold, approved:null, previous:null, receipt:null});
  }
  reset();
  function replace(input) {
    if (state.receipt || state.phase==='declined') return false;
    const draft = snapshot(input);
    if (!changes(state.draft,draft).length) return false;
    const previous = state.approved || state.previous;
    update({draft, previous, approved:null, phase:previous?'changed':'review'});
    return true;
  }
  function suspend(){
    if (state.receipt || state.phase==='declined') return;
    // A hidden control must not retain authority or accept a delayed click.
    update({phase:state.phase==='approved'?'review':state.phase,
            previous:state.approved || state.previous, approved:null});
  }
  function decide({revision,action} = {}) {
    const {draft,phase,approved}=state;
    if (revision!==state.revision || phase==='declined' || phase==='sent') return false;
    if (action==='decline') {
      update({phase:'declined',approved:null});
      return true;
    }
    if (action==='approve' && phase==='review' && hold) {
      update({phase:'approved',approved:draft});
      return true;
    }
    const freshApproval = action==='approve' && (phase==='review' || phase==='changed');
    const stillApproved = action==='commit' && phase==='approved' && approved===draft;
    if (!freshApproval && !stillApproved) return false;
    // Consume the approval synchronously. A second command cannot issue another receipt.
    const receipt = Object.freeze({draft, revision});
    update({phase:'sent',approved:null,receipt});
    return true;
  }
  return Object.freeze({get state(){return state},replace,decide,reset,suspend});
}
