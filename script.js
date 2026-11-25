const stageInfo=[
 ["口號塑造","整理政治人物如何透過口號、標語與簡短語言建立辨識度。"],
 ["個人行銷","整理人物形象、人設、個人故事、魅力展現與形象包裝。"],
 ["政策論述","整理政見、政策主張、施政承諾與政策願景。"],
 ["情感動員","整理情緒訴求、群體認同、希望、危機感與支持者動員。"],
 ["新媒體行銷","整理社群平台、影音內容、直播、短影音與網路傳播方式。"]
];
const STORAGE_KEY="politicalKeywordDatabaseV2";
let data=[];
try{data=JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]");if(!Array.isArray(data))data=[];}catch(e){data=[];}
let currentStage=1;
const $=id=>document.getElementById(id);
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(data));}
function render(){
 const [title,desc]=stageInfo[currentStage-1];
 $("stageNo").textContent=`STAGE 0${currentStage}`;
 $("stageTitle").textContent=`第${["一","二","三","四","五"][currentStage-1]}階段｜${title}`;
 $("stageDesc").textContent=desc;
 document.querySelectorAll(".stage").forEach(b=>b.classList.toggle("active",Number(b.dataset.stage)===currentStage));
 const q=$("search").value.trim().toLowerCase(),person=$("personFilter").value;
 const list=data.filter(x=>x.stage===currentStage&&(person==="all"||x.person===person)&&(!q||(x.keyword+" "+x.note+" "+x.person).toLowerCase().includes(q)));
 const pos=list.filter(x=>x.sentiment==="positive"),neg=list.filter(x=>x.sentiment==="negative");
 renderGroup("positive",pos);renderGroup("negative",neg);
 $("totalCount").textContent=list.length;$("positiveCount").textContent=pos.length;$("negativeCount").textContent=neg.length;
 $("positiveEmpty").hidden=pos.length>0;$("negativeEmpty").hidden=neg.length>0;
 renderSummary();
}
function renderGroup(type,items){
 const target=$(type==="positive"?"positiveList":"negativeList");
 target.innerHTML=items.map(x=>`<span class="keyword-chip" title="${escapeHtml(x.note||"")}"><span>${escapeHtml(x.keyword)}</span><small class="chip-person">${escapeHtml(x.person)}</small><button class="delete" data-id="${x.id}" aria-label="刪除 ${escapeHtml(x.keyword)}" title="刪除">×</button></span>`).join("");
 target.querySelectorAll(".delete").forEach(btn=>btn.addEventListener("click",()=>{if(confirm("確定刪除這筆關鍵字嗎？")){data=data.filter(x=>x.id!==btn.dataset.id);save();render();}}));
}
function renderSummary(){
 $("summary").innerHTML=stageInfo.map((s,i)=>{const rows=data.filter(x=>x.stage===i+1);return `<div class="summary-item"><span>第 ${i+1} 階段｜${s[0]}</span><strong>${rows.length} 筆</strong><small>正面 ${rows.filter(x=>x.sentiment==="positive").length} ・ 負面 ${rows.filter(x=>x.sentiment==="negative").length}</small></div>`}).join("");
}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.querySelectorAll(".stage").forEach(b=>b.addEventListener("click",()=>{currentStage=Number(b.dataset.stage);$("formStage").value=currentStage;render();}));
$("search").addEventListener("input",render);$("personFilter").addEventListener("change",render);
$("clear").addEventListener("click",()=>{$("search").value="";$("personFilter").value="all";render();});
$("formStage").addEventListener("change",e=>{currentStage=Number(e.target.value);render();});
$("addForm").addEventListener("submit",e=>{
 e.preventDefault();const keyword=$("formKeyword").value.trim();if(!keyword)return;
 const stage=Number($("formStage").value);
 data.push({id:(crypto.randomUUID?crypto.randomUUID():String(Date.now()+Math.random())),stage,person:$("formPerson").value,keyword,sentiment:$("formSentiment").value,note:$("formNote").value.trim()});
 save();currentStage=stage;$("formKeyword").value="";$("formNote").value="";$("search").value="";$("personFilter").value="all";render();
 $("formMessage").textContent="已新增！關鍵字已顯示在所屬階段的分類清單。";
});
render();
