'use strict';
const DONAdmin=(()=>{
 const KEY='don_admin_session_v7', TTL=2*60*60*1000;
 const valid=()=>{try{const s=JSON.parse(sessionStorage.getItem(KEY));return s?.role==='admin'&&Number.isFinite(s.expires)&&s.expires>Date.now();}catch{return false;}};
 const login=(name,password)=>{if(name.trim()!=='admin'||password!=='Don@2026')return false;sessionStorage.setItem(KEY,JSON.stringify({role:'admin',expires:Date.now()+TTL}));return true;};
 const logout=()=>{sessionStorage.removeItem(KEY);location.replace('admin-login.html');};
 const requireSession=()=>{if(!valid()){logout();return false;}setInterval(()=>{if(!valid())logout();},1000);window.addEventListener('pageshow',()=>{if(!valid())logout();});return true;};
 return {valid,login,logout,requireSession};
})();
