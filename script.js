const stageInfo=[
 ["口號","整理政治人物如何透過口號、標語與簡短語言建立辨識度。"],
 ["行銷包裝","整理人物形象、人設、個人故事、魅力展現與形象包裝。"],
 ["政見宣傳","整理政見、政策主張、施政承諾與政策願景。"],
 ["調動選民情緒","整理情緒訴求、群體認同、希望、危機感與支持者動員。"],
 ["檢視對手","整理原表中對競爭者的檢視與比較。"]
];
const STORAGE_KEY="politicalKeywordDatabaseV3";
let data=[];
try{data=JSON.parse(localStorage.getItem(STORAGE_KEY)||JSON.stringify(SEED_DATA));if(!Array.isArray(data))data=structuredClone(SEED_DATA);}catch(e){data=structuredClone(SEED_DATA);}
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
 $("totalCount").textContent=list.length;
 renderGroup("shenList",list.filter(x=>x.person==="沈伯洋"));renderGroup("hanList",list.filter(x=>x.person==="韓國瑜"));
 const other=list.filter(x=>!["沈伯洋","韓國瑜"].includes(x.person));$("otherPanel").hidden=!other.length;renderGroup("otherList",other);renderSummary();
}
function renderGroup(id,items){
 const target=$(id);target.innerHTML=items.length?items.map(x=>`<div class="entry"><strong>${escapeHtml(x.keyword)}</strong><small>${escapeHtml(x.note||"")}</small><div><select class="sentiment" data-id="${escapeHtml(x.id)}" aria-label="分類">${[["unclassified","未分類"],["positive","正面"],["negative","負面"]].map(([v,l])=>`<option value="${v}" ${x.sentiment===v?"selected":""}>${l}</option>`).join("")}</select> <button class="delete" data-id="${escapeHtml(x.id)}">刪除</button></div></div>`).join(""):"<p>目前無資料</p>";
 target.querySelectorAll(".sentiment").forEach(el=>el.onchange=()=>{data.find(x=>x.id===el.dataset.id).sentiment=el.value;save();render();});
 target.querySelectorAll(".delete").forEach(el=>el.onclick=()=>{if(confirm("確定刪除？")){data=data.filter(x=>x.id!==el.dataset.id);save();render();}});
}
function renderSummary(){
 $("summary").innerHTML=stageInfo.map((s,i)=>{const rows=data.filter(x=>x.stage===i+1);return `<div class="summary-item"><span>第 ${i+1} 階段｜${s[0]}</span><strong>${rows.length} 筆</strong><small>正面 ${rows.filter(x=>x.sentiment==="positive").length} ・ 負面 ${rows.filter(x=>x.sentiment==="negative").length} ・ 未分類 ${rows.filter(x=>x.sentiment==="unclassified").length}</small></div>`}).join("");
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

$("mediaList").innerHTML=MEDIA_DATA.map(x=>`<p>${escapeHtml(x.keyword)} <small>${escapeHtml(x.note)}</small></p>`).join("");
$("exportData").onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="keywords.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
