
let TOKENS = { access: null, refresh: null };

function load(){
  try{
    const s = localStorage.getItem('swifft_tokens');
    if(s){ TOKENS = JSON.parse(s); }
  }catch{}
}
load();

export function setTokens(a, r){
  TOKENS.access = a; TOKENS.refresh = r;
  try{ localStorage.setItem('swifft_tokens', JSON.stringify(TOKENS)); }catch{}
}
export function getAccess(){ return TOKENS.access }
export function getRefresh(){ return TOKENS.refresh }
export function clearTokens(){ TOKENS={access:null,refresh:null}; localStorage.removeItem('swifft_tokens') }
