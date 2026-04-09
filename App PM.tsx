import{useState,useEffect,useRef}from"react";

// ── CONSTANTS ────────────────────────────────────────────────────────────────
const T=[{id:"charlie",name:"Charlie",color:"#6366F1",ini:"CH"},{id:"dan",name:"Dan",color:"#0EA5E9",ini:"DN"},{id:"joe",name:"Joe",color:"#F59E0B",ini:"JO"},{id:"liam",name:"Liam",color:"#10B981",ini:"LI"}];
const STAT=["To Do","In Progress","Done"];
const SC={"To Do":"#94A3B8","In Progress":"#F59E0B","Done":"#10B981"};
const PC={High:"#EF4444",Medium:"#F59E0B",Low:"#6B7280"};
const MO=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const PS=["Lead","Qualified","Proposal","Negotiation","Won","Lost"];
const PSC={Lead:"#6B7280",Qualified:"#3B82F6",Proposal:"#F59E0B",Negotiation:"#8B5CF6",Won:"#10B981",Lost:"#EF4444"};
const CATS=["Client","Business Dev","Operations","Growth"];
const CC={Client:"#0EA5E9","Business Dev":"#8B5CF6",Operations:"#F59E0B",Growth:"#10B981"};

// ── SEED DATA ────────────────────────────────────────────────────────────────
const SD={projects:[
{id:"p1",name:"Deloitte Transformation",client:"Deloitte",color:"#0EA5E9",status:"In Progress",startDate:"2026-01-15",endDate:"2026-06-30",description:"Digital transformation programme",notes:"",tasks:[
{id:"t1",title:"Stakeholder mapping",status:"Done",priority:"High",assignees:["charlie","dan"],due:"2026-02-01",notes:"42 stakeholders identified."},
{id:"t2",title:"Current state assessment",status:"Done",priority:"High",assignees:["joe"],due:"2026-02-15",notes:"Gaps documented in v2."},
{id:"t3",title:"Future state design",status:"In Progress",priority:"High",assignees:["charlie","liam"],due:"2026-03-20",notes:"Workshop March 18th."},
{id:"t4",title:"Change impact analysis",status:"In Progress",priority:"Medium",assignees:["dan"],due:"2026-04-01",notes:""},
{id:"t5",title:"Training programme design",status:"To Do",priority:"Medium",assignees:["joe","liam"],due:"2026-05-01",notes:""},
{id:"t6",title:"Go-live support",status:"To Do",priority:"High",assignees:["charlie","dan","joe","liam"],due:"2026-06-15",notes:""}],
milestones:[{id:"m1",title:"Discovery complete",date:"2026-02-15",done:true},{id:"m2",title:"Future state approved",date:"2026-03-28",done:false},{id:"m3",title:"Training delivered",date:"2026-05-30",done:false},{id:"m4",title:"Project close",date:"2026-06-30",done:false}]},
{id:"p2",name:"NatWest Ops Review",client:"NatWest",color:"#F59E0B",status:"In Progress",startDate:"2026-02-01",endDate:"2026-05-15",description:"Operational efficiency review",notes:"",tasks:[
{id:"t7",title:"Process audit",status:"Done",priority:"High",assignees:["liam"],due:"2026-02-28",notes:"12 processes audited."},
{id:"t8",title:"Benchmarking analysis",status:"In Progress",priority:"Medium",assignees:["joe","dan"],due:"2026-03-15",notes:""},
{id:"t9",title:"Recommendations report",status:"To Do",priority:"High",assignees:["liam","charlie"],due:"2026-04-10",notes:""},
{id:"t10",title:"Board presentation",status:"To Do",priority:"High",assignees:["charlie"],due:"2026-04-25",notes:"Needs Joe sign-off."}],
milestones:[{id:"m5",title:"Audit complete",date:"2026-02-28",done:true},{id:"m6",title:"Report submitted",date:"2026-04-10",done:false},{id:"m7",title:"Board presentation",date:"2026-04-25",done:false}]},
{id:"p3",name:"HSBC Strategy Sprint",client:"HSBC",color:"#8B5CF6",status:"To Do",startDate:"2026-04-01",endDate:"2026-07-31",description:"APAC expansion strategy sprint",notes:"",tasks:[
{id:"t11",title:"Market sizing",status:"To Do",priority:"High",assignees:["dan"],due:"2026-04-20",notes:""},
{id:"t12",title:"Competitor analysis",status:"To Do",priority:"Medium",assignees:["joe"],due:"2026-05-01",notes:""},
{id:"t13",title:"Business case",status:"To Do",priority:"High",assignees:["charlie","liam"],due:"2026-06-15",notes:""}],
milestones:[{id:"m8",title:"Kick-off",date:"2026-04-01",done:false},{id:"m9",title:"Strategy deck delivered",date:"2026-07-15",done:false}]},
{id:"p4",name:"Marden Digital",client:"Marden Digital",color:"#3B82F6",status:"In Progress",startDate:"2026-01-01",endDate:"2026-04-21",description:"Implementation phase — client rolling out recommendations",notes:"",tasks:[
{id:"t14",title:"Monitor implementation",status:"In Progress",priority:"High",assignees:["charlie","joe"],due:"2026-04-21",notes:"6-week check-up due."},
{id:"t15",title:"Prepare check-up agenda",status:"To Do",priority:"High",assignees:["charlie"],due:"2026-04-14",notes:""},
{id:"t16",title:"6-week check-up meeting",status:"To Do",priority:"High",assignees:["charlie","dan","joe","liam"],due:"2026-04-21",notes:""},
{id:"t17",title:"Post check-up report",status:"To Do",priority:"Medium",assignees:["dan"],due:"2026-04-28",notes:""}],
milestones:[{id:"m10",title:"Implementation handover",date:"2026-03-09",done:true},{id:"m11",title:"6-week check-up",date:"2026-04-21",done:false}]},
{id:"p5",name:"Castel Clothing",client:"Castel Clothing",color:"#EF4444",status:"In Progress",startDate:"2026-02-01",endDate:"2026-03-30",description:"Implementation phase — 3-week check-up due",notes:"",tasks:[
{id:"t18",title:"Monitor implementation",status:"In Progress",priority:"High",assignees:["liam","joe"],due:"2026-03-30",notes:"3-week check-up due."},
{id:"t19",title:"Prepare check-up agenda",status:"To Do",priority:"High",assignees:["liam"],due:"2026-03-27",notes:""},
{id:"t20",title:"3-week check-up meeting",status:"To Do",priority:"High",assignees:["charlie","dan","joe","liam"],due:"2026-03-30",notes:""},
{id:"t21",title:"Post check-up action plan",status:"To Do",priority:"Medium",assignees:["liam","charlie"],due:"2026-04-04",notes:""}],
milestones:[{id:"m12",title:"Implementation handover",date:"2026-03-09",done:true},{id:"m13",title:"3-week check-up",date:"2026-03-30",done:false}]},
{id:"p6",name:"Spark",client:"Spark",color:"#10B981",status:"To Do",startDate:"2026-03-09",endDate:"2026-08-31",description:"New project — details TBC",notes:"",tasks:[
{id:"t22",title:"Initial scoping call",status:"To Do",priority:"High",assignees:["charlie"],due:"2026-03-20",notes:""},
{id:"t23",title:"Discovery & requirements",status:"To Do",priority:"High",assignees:["charlie","dan"],due:"2026-04-01",notes:""}],
milestones:[{id:"m14",title:"Kick-off",date:"2026-03-20",done:false}]}
]};

// KPI seed — weeks store { [weekKey]: { [kpiId]: { done: bool, by: memberId, doneAt: isoString } } }
const KS={kpis:[
{id:"k1",title:"Client emails responded to within 24hrs",category:"Client"},
{id:"k2",title:"Weekly project status updated per client",category:"Client"},
{id:"k3",title:"At least 1 new prospect contacted",category:"Business Dev"},
{id:"k4",title:"Pipeline reviewed and updated in CRM",category:"Business Dev"},
{id:"k5",title:"All overdue tasks reviewed and actioned",category:"Operations"},
{id:"k6",title:"Team check-in / standup completed",category:"Operations"},
{id:"k7",title:"Invoices / finance checked",category:"Operations"},
{id:"k8",title:"At least 1 piece of content or outreach published",category:"Growth"}
],weeks:{}};

const CS={contacts:[
{id:"c1",name:"Sarah Mitchell",company:"Deloitte",role:"Programme Director",email:"s.mitchell@deloitte.com",phone:"+44 7700 900123",stage:"Won",value:280000,owner:"charlie",tags:["active client"],notes:"Main sponsor. Prefers weekly email updates.",interactions:[
{id:"i1",type:"Meeting",date:"2026-02-10",summary:"Kick-off meeting. Agreed scope.",by:"charlie"},
{id:"i2",type:"Email",date:"2026-02-28",summary:"Sent discovery report.",by:"dan"}]},
{id:"c2",name:"James Okafor",company:"NatWest",role:"COO",email:"j.okafor@natwest.com",phone:"+44 7700 900456",stage:"Won",value:150000,owner:"liam",tags:["active client"],notes:"Decision maker. Data-driven.",interactions:[
{id:"i3",type:"Meeting",date:"2026-01-20",summary:"Initial scoping session.",by:"liam"}]},
{id:"c3",name:"Priya Sharma",company:"HSBC",role:"Head of Strategy",email:"p.sharma@hsbc.com",phone:"+44 7700 900789",stage:"Proposal",value:320000,owner:"dan",tags:["prospect"],notes:"Proposal sent 1st March.",interactions:[
{id:"i4",type:"Meeting",date:"2026-02-05",summary:"Discovery call.",by:"dan"},
{id:"i5",type:"Email",date:"2026-03-01",summary:"Sent proposal document.",by:"dan"}]},
{id:"c4",name:"Tom Becker",company:"Barclays",role:"MD Transformation",email:"t.becker@barclays.com",phone:"+44 7700 900321",stage:"Qualified",value:95000,owner:"joe",tags:["prospect"],notes:"Budget not confirmed.",interactions:[
{id:"i6",type:"Call",date:"2026-02-22",summary:"Intro call. Strong fit.",by:"joe"}]},
{id:"c5",name:"Claire Dupont",company:"Accenture",role:"Partner",email:"c.dupont@accenture.com",phone:"+44 7700 900654",stage:"Lead",value:60000,owner:"charlie",tags:["referral"],notes:"Referred by Sarah Mitchell.",interactions:[]},
{id:"c6",name:"Rahul Mehta",company:"PwC",role:"Director",email:"r.mehta@pwc.com",phone:"+44 7700 900987",stage:"Negotiation",value:210000,owner:"liam",tags:["prospect"],notes:"Contracts under legal review.",interactions:[
{id:"i7",type:"Meeting",date:"2026-01-30",summary:"Commercial discussion.",by:"liam"},
{id:"i8",type:"Email",date:"2026-03-02",summary:"Sent contract draft.",by:"charlie"}]}
]};

// ── STORAGE ──────────────────────────────────────────────────────────────────
const SK="consultpm_v4",CK="consultpm_crm_v4",KK="consultpm_kpi_v4";
async function ld(k){try{const r=await window.storage.get(k,true);return r?JSON.parse(r.value):null}catch{return null}}
async function sv(k,d){try{await window.storage.set(k,JSON.stringify(d),true)}catch{}}

// ── HELPERS ──────────────────────────────────────────────────────────────────
function uid(){return Math.random().toString(36).slice(2,9)}
function fmt(d){if(!d)return"";const x=new Date(d+"T00:00:00");return`${x.getDate()} ${MO[x.getMonth()]} ${x.getFullYear()}`}
function over(d){if(!d)return false;const x=new Date(d+"T00:00:00");const n=new Date();n.setHours(0,0,0,0);return x<n}
function wkey(date=new Date()){const d=new Date(date);d.setHours(0,0,0,0);d.setDate(d.getDate()+4-(d.getDay()||7));const y=new Date(d.getFullYear(),0,1);const w=Math.ceil((((d-y)/86400000)+1)/7);return`${d.getFullYear()}-W${String(w).padStart(2,"0")}`}
function wlbl(wk){try{const[yr,wn]=wk.split("-W");const j4=new Date(Number(yr),0,4);const ws=new Date(j4);ws.setDate(j4.getDate()-j4.getDay()+1+(Number(wn)-1)*7);return`${ws.getDate()} ${MO[ws.getMonth()]}`}catch{return wk}}

// ── AVATAR ───────────────────────────────────────────────────────────────────
function Av({id,size=26}){
  const u=T.find(x=>x.id===id);
  if(!u)return null;
  return<div title={u.name} style={{width:size,height:size,borderRadius:"50%",background:u.color+"25",border:`2px solid ${u.color}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:size*.34,fontWeight:700,color:u.color,flexShrink:0,letterSpacing:"-0.5px"}}>{u.ini}</div>
}

// ── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App(){
  const[data,setData]=useState(null);
  const[crm,setCrm]=useState(null);
  const[kpi,setKpi]=useState(null);
  const[loading,setLoading]=useState(true);
  const[view,setView]=useState("dash");
  const[ap,setAp]=useState(null);// active project id
  const[ac,setAc]=useState(null);// active contact id
  const[modal,setModal]=useState(null);
  const[tf,setTf]=useState("all");// task filter
  const[navOpen,setNavOpen]=useState(false);// mobile nav
  const t1=useRef(),t2=useRef(),t3=useRef();

  useEffect(()=>{
    Promise.all([ld(SK),ld(CK),ld(KK)]).then(([d,c,k])=>{
      setData(d||SD);setCrm(c||CS);setKpi(k||KS);setLoading(false);
    });
  },[]);

  useEffect(()=>{const i=setInterval(()=>{ld(SK).then(d=>{if(d)setData(d)});ld(CK).then(c=>{if(c)setCrm(c)});ld(KK).then(k=>{if(k)setKpi(k)})},15000);return()=>clearInterval(i)},[]);
  useEffect(()=>{if(!data||loading)return;clearTimeout(t1.current);t1.current=setTimeout(()=>sv(SK,data),600)},[data]);
  useEffect(()=>{if(!crm||loading)return;clearTimeout(t2.current);t2.current=setTimeout(()=>sv(CK,crm),600)},[crm]);
  useEffect(()=>{if(!kpi||loading)return;clearTimeout(t3.current);t3.current=setTimeout(()=>sv(KK,kpi),600)},[kpi]);

  // close nav on view change (mobile)
  useEffect(()=>setNavOpen(false),[view,ap]);

  const proj=ap&&data?data.projects.find(p=>p.id===ap):null;
  const allT=data?data.projects.flatMap(p=>p.tasks.map(t=>({...t,pn:p.name,pc:p.color,pid:p.id}))):[]; 
  const ovT=allT.filter(t=>t.status!=="Done"&&over(t.due));

  // ── DATA HELPERS ──────────────────────────────────────────────────────────
  function upP(id,x){setData(d=>({...d,projects:d.projects.map(p=>p.id===id?{...p,...x}:p)}))}
  function upT(pid,tid,x){setData(d=>({...d,projects:d.projects.map(p=>p.id===pid?{...p,tasks:p.tasks.map(t=>t.id===tid?{...t,...x}:t)}:p)}))}
  function adT(pid,t){setData(d=>({...d,projects:d.projects.map(p=>p.id===pid?{...p,tasks:[...p.tasks,{id:uid(),...t}]}:p)}))}
  function dlT(pid,tid){setData(d=>({...d,projects:d.projects.map(p=>p.id===pid?{...p,tasks:p.tasks.filter(t=>t.id!==tid)}:p)}))}
  function adM(pid,m){setData(d=>({...d,projects:d.projects.map(p=>p.id===pid?{...p,milestones:[...p.milestones,{id:uid(),...m}]}:p)}))}
  function tgM(pid,mid){setData(d=>({...d,projects:d.projects.map(p=>p.id===pid?{...p,milestones:p.milestones.map(m=>m.id===mid?{...m,done:!m.done}:m)}:p)}))}
  function dlM(pid,mid){setData(d=>({...d,projects:d.projects.map(p=>p.id===pid?{...p,milestones:p.milestones.filter(m=>m.id!==mid)}:p)}))}
  function adP(p){setData(d=>({...d,projects:[...d.projects,{id:uid(),tasks:[],milestones:[],notes:"",...p}]}))}
  function dlP(pid){setData(d=>({...d,projects:d.projects.filter(p=>p.id!==pid)}));if(ap===pid){setAp(null);setView("dash");}}
  function adC(c){setCrm(r=>({...r,contacts:[...r.contacts,{id:uid(),interactions:[],tags:[],...c}]}))}
  function upC(cid,x){setCrm(r=>({...r,contacts:r.contacts.map(c=>c.id===cid?{...c,...x}:c)}))}
  function dlC(cid){setCrm(r=>({...r,contacts:r.contacts.filter(c=>c.id!==cid)}))}
  function adI(cid,i){setCrm(r=>({...r,contacts:r.contacts.map(c=>c.id===cid?{...c,interactions:[...c.interactions,{id:uid(),...i}]}:c)}))}
  function dlI(cid,iid){setCrm(r=>({...r,contacts:r.contacts.map(c=>c.id===cid?{...c,interactions:c.interactions.filter(i=>i.id!==iid)}:c)}))}
  // KPI: tick stores {done,by,doneAt}
  function tgK(wk,kid,memberId){
    setKpi(k=>{
      const w=k.weeks[wk]||{};
      const cur=w[kid];
      const next=cur?.done?null:{done:true,by:memberId,doneAt:new Date().toISOString()};
      return{...k,weeks:{...k.weeks,[wk]:{...w,[kid]:next}}};
    });
  }
  function adK(item){setKpi(k=>({...k,kpis:[...k.kpis,{id:uid(),...item}]}))}
  function dlK(kid){setKpi(k=>({...k,kpis:k.kpis.filter(x=>x.id!==kid)}))}

  // ── THEME (mid-tone) ──────────────────────────────────────────────────────
  const g="#2C3347";    // page bg
  const g2="#353D54";   // card bg
  const g3="#3E4862";   // input / secondary bg
  const g4="#46536E";   // hover bg
  const bd="#4E5A72";   // border
  const bd2="#5E6C88";  // stronger border
  const tx="#F4F6FA";   // primary text
  const tx2="#A8B4C8";  // secondary text
  const tx3="#7A8BA0";  // muted text
  const acc="#6366F1";  // accent purple

  const css=`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    body{background:${g};}
    ::-webkit-scrollbar{width:4px;height:4px}
    ::-webkit-scrollbar-track{background:transparent}
    ::-webkit-scrollbar-thumb{background:${bd2};border-radius:2px}
    input,textarea,select{outline:none;font-family:inherit;color:${tx};}
    select option{background:${g3};}
    button{font-family:inherit;cursor:pointer;}
    .nr:hover{background:${g4}!important;}
    .ni:hover{background:${g4}!important;}
    .ch:hover{border-color:${bd2}!important;transform:translateY(-1px);box-shadow:0 4px 12px rgba(0,0,0,0.15);}
    .tr:hover .ta{opacity:1!important;}
    .bg:hover{background:${g4}!important;}
    .mob-hide{display:flex;}
    @media(max-width:768px){
      .mob-hide{display:none!important;}
      .mob-show{display:flex!important;}
      .mob-stack{flex-direction:column!important;}
      .mob-full{width:100%!important;}
      .mob-grid1{grid-template-columns:1fr!important;}
      .mob-grid2{grid-template-columns:1fr 1fr!important;}
      .mob-p{padding:14px!important;}
      .mob-small{font-size:11px!important;}
    }
  `;

  if(loading||!data||!crm||!kpi)return(
    <div style={{height:"100vh",background:g,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:16,fontFamily:"'DM Sans',sans-serif"}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@800&family=DM+Sans&display=swap');@keyframes pp{0%,100%{opacity:.2;transform:scale(.8)}50%{opacity:1;transform:scale(1)}}`}</style>
      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:24,color:tx}}>Next Up<span style={{color:acc}}> Co</span></div>
      <div style={{display:"flex",gap:6}}>{[0,1,2].map(i=><div key={i} style={{width:7,height:7,borderRadius:"50%",background:acc,animation:"pp 1.2s ease-in-out infinite",animationDelay:`${i*.2}s`}}/>)}</div>
      <div style={{fontSize:12,color:tx3}}>Loading shared workspace…</div>
    </div>
  );

  // ── NAV ITEM ──────────────────────────────────────────────────────────────
  function NI({icon,label,active,onClick}){
    return<div className="ni" onClick={onClick} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",borderRadius:8,cursor:"pointer",margin:"2px 8px",background:active?acc+"22":"transparent",color:active?acc:tx2,fontSize:13,fontWeight:active?600:400,transition:"all .15s",borderLeft:active?`3px solid ${acc}`:"3px solid transparent"}}>
      <span style={{fontSize:16,width:20,textAlign:"center"}}>{icon}</span>
      <span>{label}</span>
      {active&&<div style={{marginLeft:"auto",width:5,height:5,borderRadius:"50%",background:acc}}/>}
    </div>
  }

  // ── DASHBOARD ─────────────────────────────────────────────────────────────
  function Dash(){
    const ip=allT.filter(t=>t.status==="In Progress").length;
    const dn=allT.filter(t=>t.status==="Done").length;
    return<div>
      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:22}} className="mob-grid2">
        {[
          {l:"Active Projects",v:data.projects.filter(p=>p.status==="In Progress").length,c:acc,icon:"◈"},
          {l:"Total Tasks",v:allT.length,c:"#0EA5E9",icon:"☑"},
          {l:"In Progress",v:ip,c:"#F59E0B",icon:"↻"},
          {l:"Overdue",v:ovT.length,c:ovT.length?"#EF4444":"#6B7280",icon:"⚠"}
        ].map(x=><div key={x.l} className="ch" style={{background:g2,border:`1px solid ${bd}`,borderRadius:12,padding:"16px 18px",transition:"all .2s",cursor:"default"}}>
          <div style={{fontSize:11,color:tx3,textTransform:"uppercase",letterSpacing:"1px",marginBottom:6}}>{x.l}</div>
          <div style={{fontSize:28,fontWeight:800,fontFamily:"'Syne',sans-serif",color:x.c}}>{x.v}</div>
        </div>)}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}} className="mob-grid1">
        {/* Projects */}
        <div style={{background:g2,border:`1px solid ${bd}`,borderRadius:12,padding:18}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
            <span style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,color:tx}}>Client Projects</span>
            <button onClick={()=>setModal({type:"newProject"})} style={{background:acc,border:"none",borderRadius:7,padding:"5px 12px",color:"#fff",fontSize:12,fontWeight:600}}>+ New</button>
          </div>
          {data.projects.map(p=>{
            const dn2=p.tasks.filter(t=>t.status==="Done").length;
            const pc=p.tasks.length?Math.round(dn2/p.tasks.length*100):0;
            return<div key={p.id} className="tr" style={{padding:"10px 8px",borderRadius:8,marginBottom:4,display:"flex",alignItems:"center",gap:6}}>
              <div className="nr" onClick={()=>{setAp(p.id);setView("proj")}} style={{flex:1,cursor:"pointer",borderRadius:6,padding:"2px 4px",transition:"all .15s"}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                  <div style={{width:8,height:8,borderRadius:"50%",background:p.color,flexShrink:0}}/>
                  <span style={{fontWeight:600,fontSize:13,flex:1,color:tx}}>{p.name}</span>
                  <span style={{fontSize:10,padding:"2px 8px",borderRadius:20,background:SC[p.status]+"25",color:SC[p.status],flexShrink:0}}>{p.status}</span>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <div style={{flex:1,height:4,background:g3,borderRadius:2,overflow:"hidden"}}>
                    <div style={{height:"100%",width:pc+"%",background:p.color,borderRadius:2,transition:"width .4s"}}/>
                  </div>
                  <span style={{fontSize:10,color:tx3,flexShrink:0}}>{pc}%</span>
                </div>
              </div>
              <button className="ta" onClick={e=>{e.stopPropagation();if(window.confirm(`Delete "${p.name}"? This cannot be undone.`))dlP(p.id)}} style={{background:"none",border:"none",color:"#EF444466",fontSize:16,padding:"4px",opacity:0,flexShrink:0,transition:"opacity .15s"}}>✕</button>
            </div>
          })}
        </div>

        {/* Deadlines */}
        <div style={{background:g2,border:`1px solid ${bd}`,borderRadius:12,padding:18}}>
          <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,marginBottom:14,color:tx}}>Upcoming Deadlines</div>
          {allT.filter(t=>t.status!=="Done"&&t.due).sort((a,b)=>new Date(a.due)-new Date(b.due)).slice(0,6).map(t=>(
            <div key={t.id} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:`1px solid ${bd}`}}>
              <div style={{width:6,height:6,borderRadius:"50%",background:over(t.due)?"#EF4444":t.pc,flexShrink:0}}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:13,fontWeight:500,color:tx,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.title}</div>
                <div style={{fontSize:11,color:tx3}}>{t.pn}</div>
              </div>
              <span style={{fontSize:11,color:over(t.due)?"#EF4444":tx2,flexShrink:0}}>{fmt(t.due)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Team Workload */}
      <div style={{background:g2,border:`1px solid ${bd}`,borderRadius:12,padding:18}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,marginBottom:14,color:tx}}>Team Workload</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}} className="mob-grid2">
          {T.map(u=>{
            const tasks=allT.filter(t=>t.assignees?.includes(u.id));
            const open=tasks.filter(t=>t.status!=="Done").length;
            const doneCount=tasks.filter(t=>t.status==="Done").length;
            return<div key={u.id} style={{background:g3,borderRadius:10,padding:"14px 16px",border:`1px solid ${bd}`}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}><Av id={u.id} size={30}/><span style={{fontWeight:600,fontSize:13,color:tx}}>{u.name}</span></div>
              <div style={{fontSize:24,fontWeight:800,fontFamily:"'Syne',sans-serif",color:u.color}}>{open}</div>
              <div style={{fontSize:11,color:tx3}}>open · {doneCount} done</div>
            </div>
          })}
        </div>
      </div>
    </div>
  }

  // ── PROJECT DETAIL ────────────────────────────────────────────────────────
  function ProjDetail({p}){
    const[tab,setTab]=useState("tasks");
    const[nt,setNt]=useState(p.notes||"");
    // Reset tab when project changes — fixes the bug where switching projects keeps stale state
    useEffect(()=>{setTab("tasks");setNt(p.notes||"");},[p.id]);

    return<div>
      {/* Header */}
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:20,flexWrap:"wrap",gap:10}}>
        <div>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6,flexWrap:"wrap"}}>
            <div style={{width:10,height:10,borderRadius:"50%",background:p.color,flexShrink:0}}/>
            <h1 style={{fontFamily:"'Syne',sans-serif",fontSize:20,fontWeight:800,color:tx}}>{p.name}</h1>
            <span style={{fontSize:11,padding:"3px 10px",borderRadius:20,background:SC[p.status]+"25",color:SC[p.status]}}>{p.status}</span>
          </div>
          <div style={{fontSize:12,color:tx2}}>{p.description} · {fmt(p.startDate)} → {fmt(p.endDate)}</div>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button className="bg" onClick={()=>setView("kanban")} style={{background:g3,border:`1px solid ${bd}`,borderRadius:7,color:tx2,fontSize:12,padding:"7px 12px"}}>⊞ Kanban</button>
          <button className="bg" onClick={()=>setView("timeline")} style={{background:g3,border:`1px solid ${bd}`,borderRadius:7,color:tx2,fontSize:12,padding:"7px 12px"}}>⊟ Timeline</button>
          <button onClick={()=>{if(window.confirm(`Delete "${p.name}"? This cannot be undone.`))dlP(p.id)}} style={{background:"#EF444415",border:"1px solid #EF444433",borderRadius:7,color:"#EF4444",fontSize:12,padding:"7px 12px"}}>🗑 Delete</button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:"flex",gap:2,marginBottom:18,borderBottom:`1px solid ${bd}`}}>
        {["tasks","milestones","notes"].map(tb=><button key={tb} onClick={()=>setTab(tb)} style={{background:"none",border:"none",padding:"9px 18px",fontSize:13,color:tab===tb?acc:tx2,fontWeight:tab===tb?600:400,borderBottom:tab===tb?`2px solid ${acc}`:"2px solid transparent",transition:"all .15s",textTransform:"capitalize"}}>{tb}</button>)}
      </div>

      {tab==="tasks"&&<div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14,flexWrap:"wrap",gap:8}}>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            {["all","To Do","In Progress","Done"].map(f=><button key={f} onClick={()=>setTf(f)} className="bg" style={{background:tf===f?acc+"25":"transparent",border:`1px solid ${tf===f?acc:bd}`,borderRadius:6,padding:"5px 11px",fontSize:12,color:tf===f?acc:tx2,transition:"all .15s"}}>{f==="all"?"All":f}</button>)}
          </div>
          <button onClick={()=>setModal({type:"newTask",pid:p.id})} style={{background:acc,border:"none",borderRadius:7,padding:"7px 16px",color:"#fff",fontSize:12,fontWeight:600}}>+ Add Task</button>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:6}}>
          {p.tasks.filter(t=>tf==="all"||t.status===tf).map(t=>(
            <div key={t.id} className="tr nr" style={{background:g2,border:`1px solid ${bd}`,borderRadius:10,padding:"12px 14px",display:"flex",alignItems:"center",gap:10,flexWrap:"wrap",transition:"all .15s"}}>
              <div onClick={()=>{const n=t.status==="To Do"?"In Progress":t.status==="In Progress"?"Done":"To Do";upT(p.id,t.id,{status:n})}} style={{width:20,height:20,borderRadius:"50%",flexShrink:0,cursor:"pointer",background:SC[t.status]+"25",border:`2px solid ${SC[t.status]}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:SC[t.status],transition:"all .15s"}}>{t.status==="Done"?"✓":""}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:13,fontWeight:500,textDecoration:t.status==="Done"?"line-through":"none",color:t.status==="Done"?tx3:tx,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.title}</div>
                {t.notes&&<div style={{fontSize:11,color:tx3,marginTop:2,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.notes}</div>}
              </div>
              <span style={{fontSize:11,padding:"2px 8px",borderRadius:20,background:PC[t.priority]+"25",color:PC[t.priority],flexShrink:0}}>{t.priority}</span>
              <span style={{fontSize:11,color:over(t.due)?"#EF4444":tx3,flexShrink:0}}>{fmt(t.due)}</span>
              <div style={{display:"flex",gap:3}}>{t.assignees?.map(a=><Av key={a} id={a} size={22}/>)}</div>
              <div className="ta" style={{display:"flex",gap:4,opacity:0,transition:"opacity .15s"}}>
                <button className="bg" onClick={()=>setModal({type:"editTask",pid:p.id,task:t})} style={{background:g3,border:`1px solid ${bd}`,borderRadius:5,padding:"3px 8px",fontSize:11,color:tx2}}>Edit</button>
                <button onClick={()=>dlT(p.id,t.id)} style={{background:"none",border:"none",color:"#EF444466",fontSize:14}}>✕</button>
              </div>
            </div>
          ))}
          {p.tasks.filter(t=>tf==="all"||t.status===tf).length===0&&<div style={{textAlign:"center",color:tx3,fontSize:13,padding:"32px 0"}}>No tasks here.</div>}
        </div>
      </div>}

      {tab==="milestones"&&<div>
        <div style={{display:"flex",justifyContent:"flex-end",marginBottom:14}}>
          <button onClick={()=>setModal({type:"newMilestone",pid:p.id})} style={{background:acc,border:"none",borderRadius:7,padding:"7px 16px",color:"#fff",fontSize:12,fontWeight:600}}>+ Add Milestone</button>
        </div>
        <div style={{position:"relative",paddingLeft:28}}>
          <div style={{position:"absolute",left:9,top:0,bottom:0,width:2,background:bd,borderRadius:1}}/>
          {[...p.milestones].sort((a,b)=>new Date(a.date)-new Date(b.date)).map(m=>(
            <div key={m.id} style={{display:"flex",alignItems:"center",gap:12,marginBottom:16,position:"relative"}}>
              <div onClick={()=>tgM(p.id,m.id)} style={{position:"absolute",left:-28,width:20,height:20,borderRadius:"50%",background:m.done?p.color:g2,border:`2px solid ${m.done?p.color:bd2}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:"#fff",cursor:"pointer",transition:"all .15s"}}>{m.done?"✓":""}</div>
              <div style={{background:g2,border:`1px solid ${m.done?p.color+"44":bd}`,borderRadius:10,padding:"12px 16px",flex:1}}>
                <div style={{fontSize:13,fontWeight:600,color:m.done?tx3:tx,textDecoration:m.done?"line-through":"none"}}>{m.title}</div>
                <div style={{fontSize:11,color:tx3,marginTop:3}}>{fmt(m.date)}</div>
              </div>
              <button onClick={()=>dlM(p.id,m.id)} style={{background:"none",border:"none",color:"#EF444455",fontSize:14}}>✕</button>
            </div>
          ))}
          {p.milestones.length===0&&<div style={{color:tx3,fontSize:13}}>No milestones yet.</div>}
        </div>
      </div>}

      {tab==="notes"&&<div>
        <textarea value={nt} onChange={e=>setNt(e.target.value)} onBlur={()=>upP(p.id,{notes:nt})} placeholder="Project notes, decisions, links…" style={{width:"100%",minHeight:300,background:g2,border:`1px solid ${bd}`,borderRadius:10,padding:16,fontSize:14,color:tx,lineHeight:1.7,fontFamily:"'DM Sans',sans-serif",resize:"vertical"}}/>
        <div style={{fontSize:11,color:tx3,marginTop:6}}>Auto-saved on blur</div>
      </div>}
    </div>
  }

  // ── KANBAN ────────────────────────────────────────────────────────────────
  function Kanban({p}){
    useEffect(()=>{},[p.id]);
    return<div>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20,flexWrap:"wrap"}}>
        <div style={{width:10,height:10,borderRadius:"50%",background:p.color}}/>
        <h2 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:18,color:tx}}>{p.name} — Kanban</h2>
        <button onClick={()=>setModal({type:"newTask",pid:p.id})} style={{marginLeft:"auto",background:acc,border:"none",borderRadius:7,padding:"7px 16px",color:"#fff",fontSize:12,fontWeight:600}}>+ Add Task</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14,alignItems:"start"}} className="mob-stack">
        {STAT.map(s=>{const tasks=p.tasks.filter(t=>t.status===s);return(
          <div key={s} style={{background:g2,border:`1px solid ${bd}`,borderRadius:12,padding:14}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
              <div style={{width:8,height:8,borderRadius:"50%",background:SC[s]}}/>
              <span style={{fontSize:11,fontWeight:700,color:SC[s],textTransform:"uppercase",letterSpacing:"0.8px"}}>{s}</span>
              <span style={{marginLeft:"auto",fontSize:11,background:g3,color:tx2,padding:"2px 8px",borderRadius:10}}>{tasks.length}</span>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {tasks.map(t=><div key={t.id} className="ch" onClick={()=>setModal({type:"editTask",pid:p.id,task:t})} style={{background:g3,border:`1px solid ${bd}`,borderRadius:9,padding:"12px 13px",cursor:"pointer",transition:"all .2s"}}>
                <div style={{fontSize:13,fontWeight:500,marginBottom:8,color:tx}}>{t.title}</div>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
                  <span style={{fontSize:10,padding:"2px 7px",borderRadius:20,background:PC[t.priority]+"25",color:PC[t.priority]}}>{t.priority}</span>
                  <span style={{fontSize:10,color:over(t.due)?"#EF4444":tx3}}>{fmt(t.due)}</span>
                </div>
                <div style={{display:"flex",gap:3}}>{t.assignees?.map(a=><Av key={a} id={a} size={20}/>)}</div>
              </div>)}
              {tasks.length===0&&<div style={{fontSize:12,color:tx3,textAlign:"center",padding:"20px 0"}}>Empty</div>}
            </div>
          </div>
        )})}
      </div>
    </div>
  }

  // ── TIMELINE ──────────────────────────────────────────────────────────────
  function Timeline(){
    const now=new Date();
    const sm=new Date(now.getFullYear(),now.getMonth()-1,1);
    const months=Array.from({length:8},(_,i)=>new Date(sm.getFullYear(),sm.getMonth()+i,1));
    const td=(months[months.length-1]-sm)/86400000;
    const pct=d=>{const x=new Date(d);return Math.max(0,Math.min(100,((x-sm)/86400000/td)*100))};
    const wd=(s,e)=>{const a=Math.max(0,(new Date(s)-sm)/86400000);const b=Math.min(td,(new Date(e)-sm)/86400000);return Math.max(1,((b-a)/td)*100)};
    return<div>
      <h2 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:18,marginBottom:20,color:tx}}>Timeline</h2>
      <div style={{overflowX:"auto"}}>
        <div style={{minWidth:600}}>
          <div style={{marginLeft:160,display:"flex",marginBottom:8}}>
            {months.map((m,i)=><div key={i} style={{flex:1,fontSize:10,color:tx2,textAlign:"center",fontWeight:600}}>{MO[m.getMonth()]} '{String(m.getFullYear()).slice(2)}</div>)}
          </div>
          <div style={{position:"relative"}}>
            <div style={{position:"absolute",left:`calc(160px + ${pct(now)}% * (100% - 160px) / 100)`,top:0,bottom:0,width:2,background:acc+"66",zIndex:5,pointerEvents:"none"}}/>
            {data.projects.map(p=>(
              <div key={p.id} style={{display:"flex",alignItems:"center",marginBottom:10}}>
                <div style={{width:160,flexShrink:0,display:"flex",alignItems:"center",gap:7,paddingRight:10}}>
                  <div style={{width:7,height:7,borderRadius:"50%",background:p.color}}/>
                  <span style={{fontSize:11,fontWeight:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",color:tx}}>{p.name}</span>
                </div>
                <div style={{flex:1,position:"relative",height:28,background:g2,borderRadius:5,border:`1px solid ${bd}`}}>
                  {months.map((_,i)=><div key={i} style={{position:"absolute",left:`${(i/months.length)*100}%`,top:0,bottom:0,width:1,background:bd}}/>)}
                  {p.startDate&&p.endDate&&<div onClick={()=>{setAp(p.id);setView("proj")}} style={{position:"absolute",top:4,height:20,borderRadius:4,left:`${pct(p.startDate)}%`,width:`${wd(p.startDate,p.endDate)}%`,background:p.color+"44",border:`1px solid ${p.color}`,cursor:"pointer",display:"flex",alignItems:"center",paddingLeft:6}}><span style={{fontSize:10,color:p.color,fontWeight:600,whiteSpace:"nowrap",overflow:"hidden"}}>{p.client}</span></div>}
                  {p.milestones.map(m=><div key={m.id} title={`${m.title} — ${fmt(m.date)}`} style={{position:"absolute",top:4,left:`calc(${pct(m.date)}% - 5px)`,width:10,height:20,display:"flex",alignItems:"center",justifyContent:"center",zIndex:2}}><div style={{width:9,height:9,transform:"rotate(45deg)",background:m.done?p.color:g3,border:`1.5px solid ${p.color}`}}/></div>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  }

  // ── KPI TRACKER ───────────────────────────────────────────────────────────
  function KPIs(){
    const[sw,setSw]=useState(wkey());
    const[nt,setNt]=useState("");
    const[nc,setNc]=useState("Client");
    const[sa,setSa]=useState(false);
    const[selMember,setSelMember]=useState("charlie");// who is ticking

    const wd=kpi.weeks[sw]||{};
    const tot=kpi.kpis.length;
    const tk=kpi.kpis.filter(k=>wd[k.id]?.done).length;
    const pct=tot?Math.round(tk/tot*100):0;
    const rw=Array.from({length:5},(_,i)=>{const d=new Date();d.setDate(d.getDate()-i*7);return wkey(d)}).reverse();

    // 4-week avg
    const avg4=Math.round(rw.slice(-4).reduce((s,wk)=>{const x=kpi.weeks[wk]||{};return s+(kpi.kpis.filter(k=>x[k.id]?.done).length/Math.max(tot,1))},0)/4*100);

    // streak
    let streak=0;
    for(let i=rw.length-1;i>=0;i--){const x=kpi.weeks[rw[i]]||{};if(kpi.kpis.filter(k=>x[k.id]?.done).length===tot&&tot>0)streak++;else break;}

    const pctColor=pct===100?"#10B981":pct>=75?"#F59E0B":pct>=50?"#F59E0B":"#EF4444";

    return<div>
      {/* Summary cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:22}} className="mob-grid2">
        <div style={{background:g2,border:`2px solid ${pctColor}44`,borderRadius:12,padding:"18px 20px"}}>
          <div style={{fontSize:10,color:tx3,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:8}}>This Week</div>
          <div style={{fontSize:36,fontWeight:800,fontFamily:"'Syne',sans-serif",color:pctColor,lineHeight:1}}>{pct}%</div>
          <div style={{fontSize:12,color:tx2,marginTop:6}}>{tk} of {tot} completed</div>
          <div style={{marginTop:10,height:6,background:g3,borderRadius:3,overflow:"hidden"}}>
            <div style={{height:"100%",width:pct+"%",background:pctColor,borderRadius:3,transition:"width .4s"}}/>
          </div>
        </div>
        <div style={{background:g2,border:`1px solid ${bd}`,borderRadius:12,padding:"18px 20px"}}>
          <div style={{fontSize:10,color:tx3,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:8}}>4-Week Avg</div>
          <div style={{fontSize:36,fontWeight:800,fontFamily:"'Syne',sans-serif",color:acc,lineHeight:1}}>{avg4}%</div>
          <div style={{fontSize:12,color:tx2,marginTop:6}}>rolling average</div>
        </div>
        <div style={{background:g2,border:`1px solid ${bd}`,borderRadius:12,padding:"18px 20px"}}>
          <div style={{fontSize:10,color:tx3,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:8}}>Streak 🔥</div>
          <div style={{fontSize:36,fontWeight:800,fontFamily:"'Syne',sans-serif",color:streak>0?"#F59E0B":tx3,lineHeight:1}}>{streak}</div>
          <div style={{fontSize:12,color:tx2,marginTop:6}}>perfect weeks</div>
        </div>
      </div>

      {/* Week selector */}
      <div style={{display:"flex",gap:8,marginBottom:20,alignItems:"center",flexWrap:"wrap"}}>
        <span style={{fontSize:11,color:tx3,textTransform:"uppercase",letterSpacing:"1px",flexShrink:0}}>Week of</span>
        {rw.map(wk=>{
          const x=kpi.weeks[wk]||{};
          const dn=kpi.kpis.filter(k=>x[k.id]?.done).length;
          const ia=wk===sw;
          return<button key={wk} onClick={()=>setSw(wk)} style={{background:ia?acc+"22":"transparent",border:`1px solid ${ia?acc:bd}`,borderRadius:8,padding:"6px 13px",fontSize:12,color:ia?acc:tx2,cursor:"pointer",transition:"all .15s",display:"flex",flexDirection:"column",alignItems:"center",gap:1}}>
            <span>{wlbl(wk)}</span>
            {dn>0&&<span style={{fontSize:9,color:dn===tot?"#10B981":"#F59E0B"}}>{dn===tot?"✓ all":`${dn}/${tot}`}</span>}
          </button>
        })}
      </div>

      {/* Who is ticking picker */}
      <div style={{background:g2,border:`1px solid ${bd}`,borderRadius:10,padding:"12px 16px",marginBottom:16,display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"}}>
        <span style={{fontSize:12,color:tx2,fontWeight:500}}>Ticking as:</span>
        {T.map(u=><div key={u.id} onClick={()=>setSelMember(u.id)} style={{display:"flex",alignItems:"center",gap:6,padding:"5px 12px",borderRadius:20,cursor:"pointer",border:`2px solid ${selMember===u.id?u.color:bd}`,background:selMember===u.id?u.color+"20":"transparent",transition:"all .15s"}}>
          <Av id={u.id} size={20}/>
          <span style={{fontSize:12,fontWeight:selMember===u.id?600:400,color:selMember===u.id?u.color:tx2}}>{u.name}</span>
        </div>)}
      </div>

      {/* KPIs by category */}
      <div style={{display:"flex",flexDirection:"column",gap:16,marginBottom:16}}>
        {CATS.map(cat=>{
          const ck=kpi.kpis.filter(k=>k.category===cat);
          if(!ck.length)return null;
          const cd=ck.filter(k=>wd[k.id]?.done).length;
          const cc=CC[cat]||acc;
          return<div key={cat} style={{background:g2,border:`1px solid ${bd}`,borderRadius:12,overflow:"hidden"}}>
            {/* Category header */}
            <div style={{padding:"12px 18px",borderBottom:`1px solid ${bd}`,display:"flex",alignItems:"center",justifyContent:"space-between",background:g3}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:8,height:8,borderRadius:"50%",background:cc}}/>
                <span style={{fontSize:12,fontWeight:700,color:cc,textTransform:"uppercase",letterSpacing:"1px"}}>{cat}</span>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:80,height:5,background:bd,borderRadius:3,overflow:"hidden"}}>
                  <div style={{height:"100%",width:(cd/ck.length*100)+"%",background:cc,borderRadius:3,transition:"width .4s"}}/>
                </div>
                <span style={{fontSize:12,color:tx2,fontWeight:500}}>{cd}/{ck.length}</span>
              </div>
            </div>
            {/* KPI rows */}
            {ck.map((k,i)=>{
              const entry=wd[k.id];
              const done=!!entry?.done;
              const doneBy=done?T.find(t=>t.id===entry.by):null;
              return<div key={k.id} onClick={()=>tgK(sw,k.id,selMember)} className="nr" style={{display:"flex",alignItems:"center",gap:12,padding:"14px 18px",borderBottom:i<ck.length-1?`1px solid ${bd}`:"none",cursor:"pointer",background:done?cc+"0A":"transparent",transition:"all .15s"}}>
                {/* Checkbox */}
                <div style={{width:22,height:22,borderRadius:6,flexShrink:0,background:done?cc:"transparent",border:`2px solid ${done?cc:bd2}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:"#fff",transition:"all .15s"}}>{done?"✓":""}</div>
                {/* Title */}
                <span style={{flex:1,fontSize:13,color:done?tx3:tx,textDecoration:done?"line-through":"none",lineHeight:1.4}}>{k.title}</span>
                {/* Done by */}
                {done&&doneBy&&<div style={{display:"flex",alignItems:"center",gap:5,flexShrink:0}}>
                  <Av id={doneBy.id} size={20}/>
                  <span style={{fontSize:11,color:tx3}}>{doneBy.name}</span>
                </div>}
                {/* Delete - always visible */}
                <button onClick={e=>{e.stopPropagation();dlK(k.id)}} style={{background:"none",border:"none",color:"#EF444466",fontSize:14,flexShrink:0,padding:"2px 4px",lineHeight:1}}>✕</button>
              </div>
            })}
          </div>
        })}
      </div>

      {/* Add KPI */}
      <div style={{background:g2,border:`1px solid ${bd}`,borderRadius:12,padding:18}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:sa?14:0}}>
          <span style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,color:tx}}>Manage KPIs</span>
          <button onClick={()=>setSa(!sa)} style={{background:acc,border:"none",borderRadius:7,padding:"6px 14px",color:"#fff",fontSize:12,fontWeight:600}}>{sa?"Cancel":"+ Add KPI"}</button>
        </div>
        {sa&&<div style={{display:"flex",gap:8,alignItems:"flex-end",flexWrap:"wrap"}}>
          <input value={nt} onChange={e=>setNt(e.target.value)} placeholder="KPI description…" style={{flex:1,minWidth:200,background:g3,border:`1px solid ${bd2}`,borderRadius:7,padding:"9px 12px",fontSize:13}}/>
          <select value={nc} onChange={e=>setNc(e.target.value)} style={{background:g3,border:`1px solid ${bd2}`,borderRadius:7,padding:"9px 12px",fontSize:13}}>{CATS.map(c=><option key={c}>{c}</option>)}</select>
          <button onClick={()=>{if(nt.trim()){adK({title:nt.trim(),category:nc});setNt("");setSa(false)}}} style={{background:acc,border:"none",borderRadius:7,padding:"9px 16px",color:"#fff",fontSize:13,fontWeight:600}}>Add</button>
        </div>}
      </div>
    </div>
  }

  // ── CRM ───────────────────────────────────────────────────────────────────
  function CRMView(){
    const[ct,setCt]=useState("pipeline");
    const[se,setSe]=useState("");
    const contacts=crm?.contacts||[];
    const fl=contacts.filter(c=>!se||c.name.toLowerCase().includes(se.toLowerCase())||c.company.toLowerCase().includes(se.toLowerCase()));
    const tv=contacts.filter(c=>c.stage==="Won").reduce((s,c)=>s+(c.value||0),0);
    const pv=contacts.filter(c=>!["Won","Lost"].includes(c.stage)).reduce((s,c)=>s+(c.value||0),0);
    function fv(v){if(!v)return"—";if(v>=1e6)return`£${(v/1e6).toFixed(1)}M`;return`£${(v/1000).toFixed(0)}k`}
    if(ac){const ct2=contacts.find(c=>c.id===ac);if(!ct2)return null;return<CDetail ct={ct2} fv={fv}/>}
    return<div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:22}} className="mob-grid2">
        {[{l:"Contacts",v:contacts.length,c:acc},{l:"Pipeline",v:fv(pv),c:"#F59E0B"},{l:"Won Revenue",v:fv(tv),c:"#10B981"},{l:"Active Deals",v:contacts.filter(c=>!["Won","Lost","Lead"].includes(c.stage)).length,c:"#0EA5E9"}].map(s=>(
          <div key={s.l} className="ch" style={{background:g2,border:`1px solid ${bd}`,borderRadius:12,padding:"16px 18px",transition:"all .2s"}}>
            <div style={{fontSize:11,color:tx3,textTransform:"uppercase",letterSpacing:"1px",marginBottom:6}}>{s.l}</div>
            <div style={{fontSize:26,fontWeight:800,fontFamily:"'Syne',sans-serif",color:s.c}}>{s.v}</div>
          </div>
        ))}
      </div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14,flexWrap:"wrap",gap:8}}>
        <div style={{display:"flex",gap:3}}>{["pipeline","contacts"].map(tb=><button key={tb} onClick={()=>setCt(tb)} style={{background:"none",border:"none",padding:"8px 16px",fontSize:13,color:ct===tb?acc:tx2,fontWeight:ct===tb?600:400,borderBottom:ct===tb?`2px solid ${acc}`:"2px solid transparent",textTransform:"capitalize"}}>{tb}</button>)}</div>
        <div style={{display:"flex",gap:8}}>
          <input value={se} onChange={e=>setSe(e.target.value)} placeholder="Search…" style={{background:g3,border:`1px solid ${bd}`,borderRadius:7,padding:"7px 12px",fontSize:12,width:160}}/>
          <button onClick={()=>setModal({type:"newContact"})} style={{background:acc,border:"none",borderRadius:7,padding:"7px 14px",color:"#fff",fontSize:12,fontWeight:600}}>+ Add</button>
        </div>
      </div>
      {ct==="pipeline"&&<div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:10,alignItems:"start",overflowX:"auto"}} className="mob-stack">
        {PS.map(stage=>{const cols=fl.filter(c=>c.stage===stage);const sv=cols.reduce((s,c)=>s+(c.value||0),0);return(
          <div key={stage} style={{background:g2,border:`1px solid ${bd}`,borderRadius:11,padding:12,minWidth:120}}>
            <div style={{marginBottom:10}}>
              <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:3}}><div style={{width:7,height:7,borderRadius:"50%",background:PSC[stage]}}/><span style={{fontSize:10,fontWeight:700,color:PSC[stage],textTransform:"uppercase"}}>{stage}</span></div>
              <div style={{fontSize:11,color:tx3}}>{fv(sv)}</div>
            </div>
            {cols.map(c=><div key={c.id} className="ch" onClick={()=>setAc(c.id)} style={{background:g3,border:`1px solid ${bd}`,borderRadius:8,padding:"10px 11px",cursor:"pointer",marginBottom:7,transition:"all .2s"}}>
              <div style={{fontSize:12,fontWeight:600,marginBottom:3,color:tx}}>{c.name}</div>
              <div style={{fontSize:11,color:tx2,marginBottom:7}}>{c.company}</div>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}><span style={{fontSize:11,fontWeight:600,color:PSC[stage]}}>{fv(c.value)}</span><Av id={c.owner} size={18}/></div>
            </div>)}
            {cols.length===0&&<div style={{fontSize:11,color:tx3,textAlign:"center",padding:"12px 0"}}>Empty</div>}
          </div>
        )})}
      </div>}
      {ct==="contacts"&&<div style={{background:g2,border:`1px solid ${bd}`,borderRadius:12,overflow:"hidden"}}>
        <div style={{display:"grid",gridTemplateColumns:"2fr 1.5fr 1fr 1fr 1fr auto",padding:"9px 14px",borderBottom:`1px solid ${bd}`,fontSize:10,color:tx3,textTransform:"uppercase",letterSpacing:"0.8px"}}>
          <span>Contact</span><span>Company</span><span>Stage</span><span>Value</span><span>Owner</span><span/>
        </div>
        {fl.map(c=>(
          <div key={c.id} className="tr nr" style={{display:"grid",gridTemplateColumns:"2fr 1.5fr 1fr 1fr 1fr auto",padding:"11px 14px",borderBottom:`1px solid ${bd}`,alignItems:"center",transition:"all .15s"}}>
            <div onClick={()=>setAc(c.id)} style={{cursor:"pointer"}}><div style={{fontSize:13,fontWeight:600,color:tx}}>{c.name}</div><div style={{fontSize:11,color:tx3}}>{c.email}</div></div>
            <div><div style={{fontSize:13,color:tx}}>{c.company}</div><div style={{fontSize:11,color:tx3}}>{c.role}</div></div>
            <span style={{fontSize:11,padding:"2px 8px",borderRadius:20,background:PSC[c.stage]+"25",color:PSC[c.stage],width:"fit-content"}}>{c.stage}</span>
            <span style={{fontSize:13,fontWeight:600,color:tx}}>{fv(c.value)}</span>
            <Av id={c.owner} size={24}/>
            <div className="ta" style={{opacity:0,transition:"opacity .15s"}}><button onClick={()=>dlC(c.id)} style={{background:"none",border:"none",color:"#EF444466",fontSize:13}}>✕</button></div>
          </div>
        ))}
      </div>}
    </div>
  }

  function CDetail({ct,fv}){
    const[sf,setSf]=useState(false);
    const[inf,setInf]=useState({type:"Call",date:new Date().toISOString().slice(0,10),summary:"",by:"charlie"});
    const IT=["Call","Email","Meeting","Note"];
    return<div>
      <button className="bg" onClick={()=>setAc(null)} style={{background:g3,border:`1px solid ${bd}`,borderRadius:7,color:tx2,fontSize:12,padding:"6px 12px",marginBottom:18}}>← Contacts</button>
      <div style={{display:"grid",gridTemplateColumns:"1fr 280px",gap:16}} className="mob-stack mob-grid1">
        <div>
          <div style={{background:g2,border:`1px solid ${bd}`,borderRadius:12,padding:20,marginBottom:14}}>
            <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:16,flexWrap:"wrap",gap:8}}>
              <div><h2 style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:18,marginBottom:4,color:tx}}>{ct.name}</h2><div style={{fontSize:13,color:tx2}}>{ct.role} · {ct.company}</div></div>
              <div style={{display:"flex",gap:7,alignItems:"center"}}><span style={{fontSize:11,padding:"3px 10px",borderRadius:20,background:PSC[ct.stage]+"25",color:PSC[ct.stage]}}>{ct.stage}</span><button onClick={()=>setModal({type:"editContact",contact:ct})} style={{background:g3,border:`1px solid ${bd}`,borderRadius:7,color:tx2,fontSize:12,padding:"5px 10px"}}>Edit</button></div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}} className="mob-grid1">
              {[{l:"Email",v:ct.email},{l:"Phone",v:ct.phone||"—"},{l:"Value",v:fv(ct.value)}].map(f=><div key={f.l}><div style={{fontSize:10,color:tx3,textTransform:"uppercase",letterSpacing:"1px",marginBottom:4}}>{f.l}</div><div style={{fontSize:13,color:tx}}>{f.v}</div></div>)}
            </div>
            {ct.notes&&<div style={{marginTop:14,background:g3,borderRadius:8,padding:"10px 13px",fontSize:13,color:tx2,lineHeight:1.6}}>{ct.notes}</div>}
          </div>
          <div style={{background:g2,border:`1px solid ${bd}`,borderRadius:12,padding:20}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
              <span style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,color:tx}}>Interaction History</span>
              <button onClick={()=>setSf(!sf)} style={{background:acc,border:"none",borderRadius:7,padding:"5px 12px",color:"#fff",fontSize:12,fontWeight:600}}>+ Log</button>
            </div>
            {sf&&<div style={{background:g3,borderRadius:9,padding:14,marginBottom:14,border:`1px solid ${bd}`}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:8}} className="mob-stack">
                <select value={inf.type} onChange={e=>setInf(f=>({...f,type:e.target.value}))} style={{background:g,border:`1px solid ${bd}`,borderRadius:6,padding:"8px 10px",fontSize:12}}>{IT.map(t=><option key={t}>{t}</option>)}</select>
                <input type="date" value={inf.date} onChange={e=>setInf(f=>({...f,date:e.target.value}))} style={{background:g,border:`1px solid ${bd}`,borderRadius:6,padding:"8px 10px",fontSize:12}}/>
                <select value={inf.by} onChange={e=>setInf(f=>({...f,by:e.target.value}))} style={{background:g,border:`1px solid ${bd}`,borderRadius:6,padding:"8px 10px",fontSize:12}}>{T.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select>
              </div>
              <textarea value={inf.summary} onChange={e=>setInf(f=>({...f,summary:e.target.value}))} placeholder="Summary…" rows={2} style={{width:"100%",background:g,border:`1px solid ${bd}`,borderRadius:6,padding:"8px 10px",fontSize:12,fontFamily:"inherit",resize:"vertical",marginBottom:8}}/>
              <div style={{display:"flex",gap:7}}>
                <button onClick={()=>{if(inf.summary.trim()){adI(ct.id,inf);setInf({type:"Call",date:new Date().toISOString().slice(0,10),summary:"",by:"charlie"});setSf(false)}}} style={{background:acc,border:"none",borderRadius:6,padding:"7px 14px",color:"#fff",fontSize:12,fontWeight:600}}>Save</button>
                <button onClick={()=>setSf(false)} className="bg" style={{background:g3,border:`1px solid ${bd}`,borderRadius:6,padding:"7px 12px",color:tx2,fontSize:12}}>Cancel</button>
              </div>
            </div>}
            {[...ct.interactions].sort((a,b)=>new Date(b.date)-new Date(a.date)).map(i=>(
              <div key={i.id} className="tr" style={{display:"flex",gap:10,padding:"10px 0",borderBottom:`1px solid ${bd}`}}>
                <div style={{width:36,flexShrink:0,textAlign:"center"}}><div style={{fontSize:16}}>{{Call:"📞",Email:"📧",Meeting:"🤝",Note:"📝"}[i.type]||"💬"}</div><div style={{fontSize:9,color:tx3,textTransform:"uppercase"}}>{i.type}</div></div>
                <div style={{flex:1}}>
                  <div style={{display:"flex",gap:7,alignItems:"center",marginBottom:3}}><span style={{fontSize:11,color:tx3}}>{fmt(i.date)}</span><Av id={i.by} size={16}/><span style={{fontSize:11,color:tx3}}>{T.find(t=>t.id===i.by)?.name}</span></div>
                  <div style={{fontSize:13,color:tx2,lineHeight:1.5}}>{i.summary}</div>
                </div>
                <button onClick={()=>dlI(ct.id,i.id)} className="ta" style={{background:"none",border:"none",color:"#EF444444",fontSize:13,opacity:0,alignSelf:"flex-start"}}>✕</button>
              </div>
            ))}
            {ct.interactions.length===0&&<div style={{color:tx3,fontSize:13,padding:"16px 0",textAlign:"center"}}>No interactions yet.</div>}
          </div>
        </div>
        <div>
          <div style={{background:g2,border:`1px solid ${bd}`,borderRadius:12,padding:16,marginBottom:14}}>
            <div style={{fontSize:10,color:tx3,textTransform:"uppercase",letterSpacing:"1px",marginBottom:10}}>Move Stage</div>
            {PS.map(stage=><button key={stage} onClick={()=>upC(ct.id,{stage})} style={{width:"100%",background:ct.stage===stage?PSC[stage]+"25":"transparent",border:`1px solid ${ct.stage===stage?PSC[stage]:bd}`,borderRadius:7,padding:"8px 12px",color:ct.stage===stage?PSC[stage]:tx2,fontSize:12,fontWeight:ct.stage===stage?600:400,textAlign:"left",display:"flex",alignItems:"center",gap:7,marginBottom:5,transition:"all .15s"}}><div style={{width:6,height:6,borderRadius:"50%",background:PSC[stage],flexShrink:0}}/>{stage}</button>)}
          </div>
          <div style={{background:g2,border:`1px solid ${bd}`,borderRadius:12,padding:16}}>
            <div style={{fontSize:10,color:tx3,textTransform:"uppercase",letterSpacing:"1px",marginBottom:10}}>Linked Projects</div>
            {data.projects.filter(p=>p.client===ct.company).map(p=><div key={p.id} className="nr" onClick={()=>{setAc(null);setAp(p.id);setView("proj")}} style={{padding:"9px",borderRadius:7,cursor:"pointer",marginBottom:5,display:"flex",alignItems:"center",gap:7,transition:"all .15s"}}><div style={{width:7,height:7,borderRadius:"50%",background:p.color}}/><div><div style={{fontSize:12,fontWeight:600,color:tx}}>{p.name}</div><div style={{fontSize:11,color:tx3}}>{p.status}</div></div></div>)}
            {data.projects.filter(p=>p.client===ct.company).length===0&&<div style={{fontSize:12,color:tx3}}>No linked projects.</div>}
          </div>
        </div>
      </div>
    </div>
  }

  // ── MODAL ─────────────────────────────────────────────────────────────────
  function Modal(){
    const m=modal;
    const init=
      m.type==="editTask"?{...m.task,assignees:[...(m.task.assignees||[])]}:
      m.type==="newTask"?{title:"",status:"To Do",priority:"Medium",assignees:[],due:"",notes:""}:
      m.type==="newMilestone"?{title:"",date:"",done:false}:
      m.type==="newProject"?{name:"",client:"",color:acc,status:"To Do",startDate:"",endDate:"",description:""}:
      m.type==="newContact"?{name:"",company:"",role:"",email:"",phone:"",stage:"Lead",value:"",owner:"charlie",notes:""}:
      m.type==="editContact"?{...m.contact}:{};
    const[form,setForm]=useState(init);

    function sub(){
      if((m.type==="newTask"||m.type==="editTask")&&!form.title?.trim())return;
      if(m.type==="newTask")adT(m.pid,form);
      else if(m.type==="editTask")upT(m.pid,m.task.id,form);
      else if(m.type==="newMilestone")adM(m.pid,form);
      else if(m.type==="newProject")adP(form);
      else if(m.type==="newContact")adC({...form,value:Number(form.value)||0});
      else if(m.type==="editContact")upC(m.contact.id,{...form,value:Number(form.value)||0});
      setModal(null);
    }

    const lb=t=><div style={{fontSize:11,color:tx3,textTransform:"uppercase",letterSpacing:"0.8px",marginTop:14,marginBottom:5}}>{t}</div>;
    const inp=(k,type="text",ph="")=><input type={type} placeholder={ph} value={form[k]||""} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} style={{width:"100%",background:g3,border:`1px solid ${bd2}`,borderRadius:7,padding:"9px 12px",fontSize:13}}/>;
    const sel=(k,opts)=><select value={form[k]||""} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} style={{width:"100%",background:g3,border:`1px solid ${bd2}`,borderRadius:7,padding:"9px 12px",fontSize:13}}>{opts.map(o=><option key={o}>{o}</option>)}</select>;
    const titles={newTask:"New Task",editTask:"Edit Task",newMilestone:"New Milestone",newProject:"New Project",newContact:"New Contact",editContact:"Edit Contact"};

    return<div onClick={()=>setModal(null)} style={{position:"fixed",inset:0,background:"#00000066",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div onClick={e=>e.stopPropagation()} style={{background:g2,border:`1px solid ${bd2}`,borderRadius:14,padding:24,width:"100%",maxWidth:440,maxHeight:"90vh",overflow:"auto"}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:16,marginBottom:4,color:tx}}>{titles[m.type]}</div>

        {(m.type==="newTask"||m.type==="editTask")&&<>
          {lb("Title")}
          <input placeholder="Task title" value={form.title||""} onChange={e=>setForm(f=>({...f,title:e.target.value}))} style={{width:"100%",background:g3,border:`1px solid ${bd2}`,borderRadius:7,padding:"9px 12px",fontSize:13}}/>
          {lb("Status")}{sel("status",STAT)}
          {lb("Priority")}{sel("priority",["High","Medium","Low"])}
          {lb("Due Date")}{inp("due","date")}
          {lb("Assignees")}
          <div style={{display:"flex",gap:8,marginTop:6,flexWrap:"wrap"}}>
            {T.map(u=>{const s=(form.assignees||[]).includes(u.id);return<div key={u.id} onClick={()=>setForm(f=>{const a=f.assignees||[];return{...f,assignees:s?a.filter(x=>x!==u.id):[...a,u.id]}})} style={{display:"flex",alignItems:"center",gap:6,padding:"5px 12px",borderRadius:20,cursor:"pointer",border:`2px solid ${s?u.color:bd2}`,background:s?u.color+"20":"transparent",transition:"all .15s"}}><Av id={u.id} size={18}/><span style={{fontSize:12,color:s?u.color:tx2}}>{u.name}</span></div>})}
          </div>
          {lb("Notes")}
          <textarea value={form.notes||""} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} rows={3} style={{width:"100%",background:g3,border:`1px solid ${bd2}`,borderRadius:7,padding:"9px 12px",fontSize:13,fontFamily:"inherit",resize:"vertical"}}/>
        </>}

        {m.type==="newMilestone"&&<>{lb("Title")}{inp("title","text","Milestone name")}{lb("Date")}{inp("date","date")}</>}

        {m.type==="newProject"&&<>
          {lb("Project Name")}{inp("name","text","Project name")}
          {lb("Client")}{inp("client","text","Client name")}
          {lb("Description")}{inp("description","text","Brief description")}
          {lb("Status")}{sel("status",STAT)}
          {lb("Start Date")}{inp("startDate","date")}
          {lb("End Date")}{inp("endDate","date")}
          {lb("Colour")}
          <div style={{display:"flex",gap:8,marginTop:6,flexWrap:"wrap"}}>{["#6366F1","#0EA5E9","#F59E0B","#EF4444","#10B981","#8B5CF6","#EC4899","#3B82F6"].map(c=><div key={c} onClick={()=>setForm(f=>({...f,color:c}))} style={{width:26,height:26,borderRadius:"50%",background:c,cursor:"pointer",border:form.color===c?"3px solid #fff":"3px solid transparent",transition:"all .15s"}}/>)}</div>
        </>}

        {(m.type==="newContact"||m.type==="editContact")&&<>
          {lb("Full Name")}{inp("name","text","Name")}
          {lb("Company")}{inp("company","text","Company")}
          {lb("Role")}{inp("role","text","Job title")}
          {lb("Email")}{inp("email","email","email@co.com")}
          {lb("Phone")}{inp("phone","text","+44...")}
          {lb("Deal Value (£)")}<input type="number" value={form.value||""} onChange={e=>setForm(f=>({...f,value:e.target.value}))} style={{width:"100%",background:g3,border:`1px solid ${bd2}`,borderRadius:7,padding:"9px 12px",fontSize:13}}/>
          {lb("Stage")}{sel("stage",PS)}
          {lb("Owner")}{sel("owner",T.map(t=>t.id))}
          {lb("Notes")}<textarea value={form.notes||""} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} rows={2} style={{width:"100%",background:g3,border:`1px solid ${bd2}`,borderRadius:7,padding:"9px 12px",fontSize:13,fontFamily:"inherit",resize:"vertical"}}/>
        </>}

        <div style={{display:"flex",gap:8,marginTop:20}}>
          <button onClick={sub} style={{flex:1,background:acc,border:"none",borderRadius:8,padding:"11px",color:"#fff",fontWeight:600,fontSize:13}}>{m.type.startsWith("edit")?"Save Changes":"Create"}</button>
          <button onClick={()=>setModal(null)} className="bg" style={{background:g3,border:`1px solid ${bd}`,borderRadius:8,padding:"11px 16px",color:tx2,fontSize:13}}>Cancel</button>
        </div>
      </div>
    </div>
  }

  // ── LAYOUT ────────────────────────────────────────────────────────────────
  const viewTitle={
    dash:"Dashboard",
    proj:proj?.name||"Project",
    kanban:proj?`${proj.name} — Kanban`:"Kanban",
    timeline:"Timeline",
    crm:ac?(crm?.contacts.find(c=>c.id===ac)?.name||"Contact"):"CRM",
    kpi:"Weekly KPIs"
  };

  return<div style={{display:"flex",height:"100vh",background:g,fontFamily:"'DM Sans',sans-serif",color:tx,overflow:"hidden"}}>
    <style>{css}</style>

    {/* Mobile overlay */}
    {navOpen&&<div onClick={()=>setNavOpen(false)} style={{position:"fixed",inset:0,background:"#00000055",zIndex:99,display:"none"}} className="mob-show"/>}

    {/* Sidebar */}
    <nav style={{width:220,background:g2,borderRight:`1px solid ${bd}`,display:"flex",flexDirection:"column",flexShrink:0,zIndex:100,transition:"transform .25s"}} className={navOpen?"mob-show":"mob-hide"}>
      <div style={{padding:"20px 16px 12px",borderBottom:`1px solid ${bd}`}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:17,color:tx}}>Next Up<span style={{color:acc}}> Co</span></div>
        <div style={{fontSize:9,color:tx3,marginTop:2,textTransform:"uppercase",letterSpacing:"1.5px"}}>Project Hub</div>
      </div>
      <div style={{padding:"8px 0",overflowY:"auto",flex:1}}>
        <NI icon="◈" label="Dashboard" active={view==="dash"} onClick={()=>{setAp(null);setAc(null);setView("dash")}}/>
        <NI icon="⊟" label="Timeline" active={view==="timeline"} onClick={()=>{setAp(null);setAc(null);setView("timeline")}}/>
        <NI icon="◉" label="CRM" active={view==="crm"} onClick={()=>{setAp(null);setView("crm")}}/>
        <NI icon="✦" label="Weekly KPIs" active={view==="kpi"} onClick={()=>{setAp(null);setAc(null);setView("kpi")}}/>
        <div style={{margin:"8px 0 4px",padding:"6px 22px 2px",fontSize:9,color:tx3,textTransform:"uppercase",letterSpacing:"1.5px",fontWeight:700,borderTop:`1px solid ${bd}`}}>Projects</div>
        {data.projects.map(p=><NI key={p.id} icon={<span style={{display:"inline-block",width:7,height:7,borderRadius:"50%",background:p.color}}/>} label={p.client} active={ap===p.id&&(view==="proj"||view==="kanban")} onClick={()=>{setAp(p.id);setView("proj")}}/>)}
        <div onClick={()=>setModal({type:"newProject"})} className="ni" style={{display:"flex",alignItems:"center",gap:10,padding:"9px 14px",margin:"2px 8px",borderRadius:8,cursor:"pointer",color:tx3,fontSize:13,borderLeft:"3px solid transparent"}}>
          <span style={{fontSize:16,width:20,textAlign:"center"}}>+</span>New project
        </div>
      </div>
      <div style={{padding:"12px 16px 16px",borderTop:`1px solid ${bd}`}}>
        <div style={{fontSize:9,color:tx3,marginBottom:8,textTransform:"uppercase",letterSpacing:"1.5px",fontWeight:700}}>Team</div>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{T.map(u=><Av key={u.id} id={u.id} size={28}/>)}</div>
      </div>
    </nav>

    {/* Main content */}
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",minWidth:0}}>
      {/* Topbar */}
      <div style={{padding:"12px 20px",borderBottom:`1px solid ${bd}`,display:"flex",alignItems:"center",justifyContent:"space-between",background:g2,flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          {/* Mobile menu button */}
          <button onClick={()=>setNavOpen(!navOpen)} className="mob-show" style={{display:"none",background:"none",border:"none",color:tx2,fontSize:20,padding:0,lineHeight:1}}>☰</button>
          <div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15,color:tx}}>{viewTitle[view]}</div>
            {view==="proj"&&proj&&<div style={{fontSize:11,color:tx3,marginTop:1}}>{proj.client}</div>}
          </div>
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          {view!=="dash"&&<button className="bg" onClick={()=>{setAp(null);setAc(null);setView("dash")}} style={{background:g3,border:`1px solid ${bd}`,borderRadius:7,color:tx2,fontSize:12,padding:"6px 12px"}}>← Dashboard</button>}
          {ovT.length>0&&<div style={{fontSize:11,padding:"4px 10px",borderRadius:20,background:"#EF444420",color:"#EF4444",border:"1px solid #EF444430"}}>{ovT.length} overdue</div>}
        </div>
      </div>

      {/* Content */}
      <div style={{flex:1,overflow:"auto",padding:20}} className="mob-p">
        {view==="dash"&&<Dash/>}
        {view==="proj"&&proj&&<ProjDetail key={proj.id} p={proj}/>}
        {view==="kanban"&&proj&&<Kanban key={proj.id+"k"} p={proj}/>}
        {view==="timeline"&&<Timeline/>}
        {view==="crm"&&crm&&<CRMView/>}
        {view==="kpi"&&kpi&&<KPIs/>}
      </div>
    </div>

    {modal&&<Modal/>}
  </div>
}
