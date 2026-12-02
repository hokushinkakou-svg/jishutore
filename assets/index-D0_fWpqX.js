(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function n(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(a){if(a.ep)return;a.ep=!0;const r=n(a);fetch(a.href,r)}})();const F="jishutore-data",J=["回","本","秒","分"],S=["日","月","火","水","木","金","土"],P=[0,1,2,3,4,5,6],L=[1,2,3,4,5,6],v=[1,3,5],g=[2,4,6];let N=0;function X(){return N+=1,`m${Date.now().toString(36)}${N}`}function E(){const t=(e,n,s,a,r,l,o="")=>({id:e,name:n,memo:o,reps:s,unit:a,sets:r,days:l});return{version:1,menus:[t("swing","素振り",50,"回",2,L,"普通・片手・置きティー"),t("shadow","シャドーピッチング",30,"回",1,L,"タオルでフォーム確認"),t("pushup","腕立て伏せ",15,"回",3,v),t("pullup","斜め懸垂",8,"回",3,v,"鉄棒があれば懸垂"),t("plank","プランク",60,"秒",2,v,"お尻を上げすぎない"),t("sideplank","サイドプランク",30,"秒",4,v,"左・右・左・右"),t("backext","背筋",15,"回",2,v),t("squat","スクワット",20,"回",3,g,"ひざがつま先より前に出ないように"),t("lunge","ランジ",10,"回",3,g,"左右それぞれ10回"),t("calf","カーフレイズ",20,"回",2,g,"つま先立ち"),t("crunch","腹筋（クランチ）",20,"回",3,g),t("dash","ダッシュ",10,"本",1,g,"20〜30m"),t("stretch","ストレッチ",5,"分",1,P,"股関節・肩甲骨・ハムストリング")],logs:{},fullDays:{},restSec:60}}function x(t){const e=t.getFullYear(),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0");return`${e}-${n}-${s}`}function _(t){const[e,n,s]=t.split("-").map(Number);return new Date(e,n-1,s)}function T(t,e){const n=_(t);return n.setDate(n.getDate()+e),x(n)}function K(t,e){const n=_(e).getDay();return t.menus.filter(s=>s.days.includes(n))}function Z(t){return t.unit==="秒"||t.unit==="分"}function R(t){return t.unit==="分"?t.reps*60:t.reps}function C(t,e,n){var s;return((s=t.logs[e])==null?void 0:s[n])??0}function B(t,e,n){return C(t,e,n.id)>=n.sets}function G(t,e){const n=K(t,e);return n.length>0&&n.every(s=>B(t,e,s))}function V(t,e,n,s){const a=t.menus.find(w=>w.id===n);if(!a)return{data:t,justCompleted:!1,menuJustDone:!1};const r=C(t,e,n),l=Math.min(a.sets,Math.max(0,r+s));if(l===r)return{data:t,justCompleted:!1,menuJustDone:!1};const o={...t,logs:{...t.logs,[e]:{...t.logs[e]??{},[n]:l}}},c=r<a.sets&&l>=a.sets;let d=!1;return!o.fullDays[e]&&G(o,e)&&(o.fullDays={...o.fullDays,[e]:!0},d=!0),{data:o,justCompleted:d,menuJustDone:c}}function tt(t,e){if(t.fullDays[e])return"full";const n=t.logs[e];return n&&Object.values(n).some(s=>s>0)?"part":"none"}function O(t,e){let n=t.fullDays[e]?e:T(e,-1),s=0;for(;t.fullDays[n];)s++,n=T(n,-1);return s}function W(t){const e=Object.keys(t.fullDays).sort();let n=0,s=0,a="";for(const r of e)s=a&&T(a,1)===r?s+1:1,n=Math.max(n,s),a=r;return n}function et(t){return Object.keys(t.fullDays).length}function nt(t,e){const n=new Date(t,e-1,1).getDay(),s=new Date(t,e,0).getDate(),a=[];for(let l=0;l<n;l++)a.push(null);for(let l=1;l<=s;l++)a.push(l);for(;a.length%7!==0;)a.push(null);const r=[];for(let l=0;l<a.length;l+=7)r.push(a.slice(l,l+7));return r}function st(t){return t.length===7?"毎日":t.length===6&&!t.includes(0)?"月〜土":t.map(e=>S[e]).join("")}function j(t,e,n,s){const a=Math.floor(Number(t));return Number.isFinite(a)?Math.min(n,Math.max(e,a)):s}function H(t){const e=Array.from(new Set((t.days??[]).map(Number).filter(n=>n>=0&&n<=6))).sort();return{name:String(t.name??"").trim().slice(0,20)||"トレーニング",memo:String(t.memo??"").trim().slice(0,40),reps:j(t.reps,1,999,10),unit:J.includes(t.unit)?t.unit:"回",sets:j(t.sets,1,10,1),days:e.length?e:[...P]}}function at(t,e){return{...t,menus:[...t.menus,{...H(e),id:X()}]}}function it(t,e,n){return{...t,menus:t.menus.map(s=>s.id===e?{...H(n),id:e}:s)}}function rt(t,e){return{...t,menus:t.menus.filter(n=>n.id!==e)}}function lt(t,e,n){const s=t.menus.findIndex(l=>l.id===e),a=s+n;if(s<0||a<0||a>=t.menus.length)return t;const r=[...t.menus];return[r[s],r[a]]=[r[a],r[s]],{...t,menus:r}}function ot(t,e){return{...t,restSec:j(e,0,300,60)}}function ct(t){try{const e=t.getItem(F);if(!e)return E();const n=JSON.parse(e);return n.version!==1||!Array.isArray(n.menus)?E():{version:1,menus:n.menus,logs:n.logs??{},fullDays:n.fullDays??{},restSec:typeof n.restSec=="number"?n.restSec:60}}catch{return E()}}function ut(t,e){t.setItem(F,JSON.stringify(e))}let $=null;function z(){try{if(!$){const t=window.AudioContext??window.webkitAudioContext;if(!t)return null;$=new t}return $.state==="suspended"&&$.resume(),$}catch{return null}}function m(t,e,n,s="square",a=.12){const r=z();if(!r)return;const l=r.currentTime+e,o=r.createOscillator(),c=r.createGain();o.type=s,o.frequency.value=t,c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(a,l+.01),c.gain.exponentialRampToValueAtTime(1e-4,l+n),o.connect(c).connect(r.destination),o.start(l),o.stop(l+n+.05)}function M(t){"vibrate"in navigator&&navigator.vibrate(t)}function dt(){z()}function mt(){m(660,0,.08),m(990,.08,.12),M(40)}function ft(){[523,784,1047].forEach((t,e)=>m(t,e*.09,.18,"triangle",.18)),M([60,40,60])}function I(){[0,.25,.5].forEach(t=>m(1200,t,.15)),M([200,100,200])}function pt(){m(880,0,.06,"sine",.15)}function bt(){m(98,0,.25,"sawtooth",.15),[392,523,659,784,1047].forEach((t,e)=>m(t,.2+e*.1,.35,"triangle",.18)),M([100,60,100,60,300])}const q=new Date,i={data:ct(localStorage),screen:"today",calYear:q.getFullYear(),calMonth:q.getMonth()+1,editingId:null,setTimer:null,restEndsAt:null},y=document.querySelector("#app");function h(){ut(localStorage,i.data)}function u(t){return t.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`)}function D(){return x(new Date)}function A(t){const e=Math.max(0,Math.ceil(t));return e>=60?`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`:`${e}`}function b(){const t=i.screen==="today"?$t():i.screen==="calendar"?yt():Dt();y.innerHTML=`<main class="screen">${t}</main>${gt()}${vt()}`,Q()}function vt(){const t=(e,n,s)=>`<button class="tab ${i.screen===e?"active":""}" data-action="tab" data-to="${e}">
      <span class="tab-icon">${n}</span><span>${s}</span></button>`;return`<nav class="tabbar">${t("today","🔥","今日")}${t("calendar","📅","記録")}${t("menus","⚙️","メニュー")}</nav>`}function gt(){return i.restEndsAt===null?"":`<div class="restbar">
    <span>休憩</span><b data-timer="rest">${A((i.restEndsAt-Date.now())/1e3)}</b>
    <button data-action="rest-skip">スキップ</button></div>`}function $t(){const t=new Date,e=x(t),{data:n}=i,s=K(n,e),a=s.filter(c=>!B(n,e,c)).length,r=G(n,e)||!!n.fullDays[e],l=O(n,e);let o;return s.length===0?o="今日はメニューなし。「メニュー」から追加できます":r?o='<span class="gold">COMPLETE</span> 今日のメニュー完了！':o=`残り <b class="gold">${a}</b> / ${s.length} 種目`,`
    <header class="head">
      <div>
        <h1>自主トレ</h1>
        <div class="date">${t.getMonth()+1}月${t.getDate()}日（${S[t.getDay()]}）</div>
      </div>
      <div class="streak">
        <div class="streak-num">🔥 ${l}<small>日連続</small></div>
        <div class="streak-best">最高 ${W(n)}日</div>
      </div>
    </header>
    <div class="status ${r?"status-done":""}">${o}</div>
    <section class="cards">${s.map(c=>ht(c,e)).join("")}</section>`}function ht(t,e){var o;const n=C(i.data,e,t.id),s=n>=t.sets,a=Array.from({length:t.sets},(c,d)=>`<span class="dot ${d<n?"on":""}">${d+1}</span>`).join(""),r=((o=i.setTimer)==null?void 0:o.menuId)===t.id;let l;return s?l='<div class="btn-main done">✓ 完了</div>':Z(t)?l=r?`<button class="btn-main running" data-action="timer-stop"><span data-timer="set">${A(R(t))}</span><small>タップで中止</small></button>`:`<button class="btn-main" data-action="timer-start" data-id="${t.id}">▶ ${t.reps}${u(t.unit)} スタート<small>${n+1}セット目</small></button>`:l=`<button class="btn-main" data-action="set" data-id="${t.id}">✓ ${n+1}セット目 完了<small>${t.reps}${u(t.unit)}</small></button>`,`
    <article class="card ${s?"card-done":""}">
      <div class="card-head">
        <div>
          <h2>${u(t.name)}</h2>
          ${t.memo?`<p class="memo">${u(t.memo)}</p>`:""}
        </div>
        <div class="target">${t.reps}<small>${u(t.unit)}</small>${t.sets>1?` × ${t.sets}<small>セット</small>`:""}</div>
      </div>
      <div class="card-foot">
        <div class="dots">${a}</div>
        ${n>0&&!r?`<button class="btn-undo" data-action="undo" data-id="${t.id}">↩ 戻す</button>`:""}
      </div>
      ${l}
    </article>`}function yt(){const{calYear:t,calMonth:e,data:n}=i,s=D();let a=0;const r=nt(t,e).map(l=>`<div class="cal-row">${l.map((o,c)=>{if(o===null)return'<div class="cal-cell empty"></div>';const d=`${t}-${String(e).padStart(2,"0")}-${String(o).padStart(2,"0")}`,w=tt(n,d);return w==="full"&&a++,`<div class="cal-cell ${w} ${d===s?"today":""} ${c===0?"sun":c===6?"sat":""}">${o}</div>`}).join("")}</div>`).join("");return`
    <header class="head"><h1>記録</h1></header>
    <section class="stats">
      <div><b>${O(n,s)}</b><span>連続日数</span></div>
      <div><b>${W(n)}</b><span>最高連続</span></div>
      <div><b>${et(n)}</b><span>合計達成日</span></div>
    </section>
    <div class="cal-head">
      <button class="icon-btn" data-action="cal" data-dir="-1" aria-label="前の月">◀</button>
      <h2>${t}年 ${e}月 <small>達成 ${a}日</small></h2>
      <button class="icon-btn" data-action="cal" data-dir="1" aria-label="次の月">▶</button>
    </div>
    <div class="cal">
      <div class="cal-row cal-week">${S.map((l,o)=>`<div class="${o===0?"sun":o===6?"sat":""}">${l}</div>`).join("")}</div>
      ${r}
    </div>
    <div class="legend"><span><i class="lg full"></i>達成</span><span><i class="lg part"></i>途中まで</span></div>`}function Y(t){const e=t.days??[1,2,3,4,5,6],n=J.map(a=>`<option ${a===(t.unit??"回")?"selected":""}>${a}</option>`).join(""),s=S.map((a,r)=>`<label class="day-chk"><input type="checkbox" name="days" value="${r}" ${e.includes(r)?"checked":""}/><span>${a}</span></label>`).join("");return`
    <label class="full">種目名<input name="name" maxlength="20" required value="${u(t.name??"")}" placeholder="例：スクワット" /></label>
    <label class="full">メモ（なくてもOK）<input name="memo" maxlength="40" value="${u(t.memo??"")}" placeholder="例：左右それぞれ" /></label>
    <label>1セットの量<input name="reps" type="number" inputmode="numeric" min="1" max="999" required value="${t.reps??10}" /></label>
    <label>単位<select name="unit">${n}</select></label>
    <label>セット数<input name="sets" type="number" inputmode="numeric" min="1" max="10" required value="${t.sets??3}" /></label>
    <div class="full"><div class="lbl">やる曜日</div><div class="days">${s}</div></div>`}function Dt(){const{data:t}=i,e=t.menus.map((s,a)=>i.editingId===s.id?`<li class="mi editing"><form class="mform" data-form="edit" data-id="${s.id}">${Y(s)}
          <div class="full btns"><button class="btn primary" type="submit">保存</button>
          <button class="btn" type="button" data-action="edit-cancel">キャンセル</button>
          <button class="btn danger" type="button" data-action="delete" data-id="${s.id}">削除</button></div></form></li>`:`<li class="mi">
        <div class="mi-text"><b>${u(s.name)}</b>
          <small>${s.reps}${u(s.unit)}${s.sets>1?` × ${s.sets}セット`:""} ／ <span class="gold">${st(s.days)}</span></small></div>
        <button class="btn sq" data-action="move" data-id="${s.id}" data-dir="-1" ${a===0?"disabled":""} aria-label="上へ">↑</button>
        <button class="btn sq" data-action="move" data-id="${s.id}" data-dir="1" ${a===t.menus.length-1?"disabled":""} aria-label="下へ">↓</button>
        <button class="btn" data-action="edit" data-id="${s.id}">編集</button>
      </li>`).join("");return`
    <header class="head"><h1>メニュー</h1></header>
    <section class="panel">
      <h3>曜日ごとの種目数</h3>
      <div class="week">${S.map((s,a)=>{const r=t.menus.filter(l=>l.days.includes(a)).length;return`<div><span>${s}</span><b>${r}</b></div>`}).join("")}</div>
    </section>
    <section class="panel">
      <h3>種目</h3>
      <ul class="mlist">${e}</ul>
    </section>
    <section class="panel">
      <h3>種目を追加</h3>
      <form class="mform" data-form="add">${Y({})}
        <div class="full btns"><button class="btn primary" type="submit">追加</button></div></form>
      <p class="note">単位を「秒」「分」にするとタイマーで計れます。</p>
    </section>
    <section class="panel">
      <h3>セット間の休憩</h3>
      <form class="rest-form" data-form="rest">
        <input name="rest" type="number" inputmode="numeric" min="0" max="300" value="${t.restSec}" /> 秒
        <button class="btn primary" type="submit">保存</button>
      </form>
      <p class="note">0にすると休憩タイマーを出しません。</p>
    </section>`}function St(){bt();const t=O(i.data,D()),e=document.createElement("div");e.className="overlay",e.innerHTML=`<div class="overlay-inner">
      <div class="complete">COMPLETE</div>
      <div class="ov-streak">🔥 ${t}日連続</div>
      <p>今日のメニュー、全部やりきった！</p>
      <button class="btn primary big" data-action="close-overlay">OK</button>
    </div>`,document.body.appendChild(e)}function U(t,e=D()){const n=V(i.data,e,t,1);n.data!==i.data&&(i.data=n.data,h(),n.justCompleted?(i.restEndsAt=null,St()):n.menuJustDone?(ft(),i.restEndsAt=null):(mt(),i.data.restSec>0&&(i.restEndsAt=Date.now()+i.data.restSec*1e3)))}let f=null;async function p(t){try{t&&!f&&"wakeLock"in navigator&&(f=await navigator.wakeLock.request("screen")),!t&&f&&(await f.release(),f=null)}catch{f=null}}let k=-1;function Q(){const t=Date.now();if(i.setTimer){const e=(i.setTimer.endsAt-t)/1e3,n=y.querySelector("[data-timer='set']");n&&(n.textContent=A(e));const s=Math.ceil(e);if(s<=3&&s>0&&s!==k&&(k=s,pt()),e<=0){const{menuId:a,key:r}=i.setTimer;i.setTimer=null,k=-1,I(),U(a,r),p(i.restEndsAt!==null),b();return}}if(i.restEndsAt!==null){const e=(i.restEndsAt-t)/1e3,n=y.querySelector("[data-timer='rest']");n&&(n.textContent=A(e)),e<=0&&(i.restEndsAt=null,I(),p(i.setTimer!==null),b())}}setInterval(Q,200);y.addEventListener("click",t=>{const e=t.target.closest("[data-action]");if(!e||e.disabled)return;dt();const{action:n,id:s=""}=e.dataset;switch(n){case"tab":if(i.screen=e.dataset.to,i.editingId=null,i.screen==="calendar"){const a=new Date;i.calYear=a.getFullYear(),i.calMonth=a.getMonth()+1}break;case"set":i.restEndsAt=null,U(s),p(i.restEndsAt!==null);break;case"undo":i.data=V(i.data,D(),s,-1).data,h();break;case"timer-start":{const a=i.data.menus.find(r=>r.id===s);if(!a)return;i.restEndsAt=null,i.setTimer={menuId:s,key:D(),endsAt:Date.now()+R(a)*1e3},k=-1,p(!0);break}case"timer-stop":i.setTimer=null,p(!1);break;case"rest-skip":i.restEndsAt=null,p(!1);break;case"cal":{let a=i.calMonth+Number(e.dataset.dir),r=i.calYear;a<1&&([a,r]=[12,r-1]),a>12&&([a,r]=[1,r+1]),i.calMonth=a,i.calYear=r;break}case"move":i.data=lt(i.data,s,Number(e.dataset.dir)),h();break;case"edit":i.editingId=s;break;case"edit-cancel":i.editingId=null;break;case"delete":{const a=i.data.menus.find(r=>r.id===s);a&&confirm(`「${a.name}」を削除しますか？`)&&(i.data=rt(i.data,s),i.editingId=null,h());break}default:return}b()});document.addEventListener("click",t=>{var n;const e=t.target.closest("[data-action='close-overlay']");e&&((n=e.closest(".overlay"))==null||n.remove())});y.addEventListener("submit",t=>{t.preventDefault();const e=t.target,n=new FormData(e);if(e.dataset.form==="rest")i.data=ot(i.data,Number(n.get("rest")));else{const s={name:String(n.get("name")??""),memo:String(n.get("memo")??""),reps:Number(n.get("reps")),unit:String(n.get("unit")??""),sets:Number(n.get("sets")),days:n.getAll("days").map(Number)};e.dataset.form==="add"&&(i.data=at(i.data,s)),e.dataset.form==="edit"&&e.dataset.id&&(i.data=it(i.data,e.dataset.id,s),i.editingId=null)}h(),b()});document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&i.screen!=="menus"&&b()});b();"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js");
