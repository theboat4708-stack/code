(() => {
  const form = document.getElementById("brief-form");
  if (!form) return;
  const steps = [...document.querySelectorAll(".brief-step")];
  const rails = [...document.querySelectorAll(".step-rail li")];
  const review = document.getElementById("review-step");
  const prev = document.getElementById("prev-step");
  const next = document.getElementById("next-step");
  const fields = [...form.elements];
  let current = 0;
  const $ = id => document.getElementById(id);
  const text = id => ($(id)?.value || "").trim();
  const checked = name => [...form.querySelectorAll(`[name="${name}"]:checked`)].map(x => x.value);
  const selected = name => form.querySelector(`[name="${name}"]:checked`)?.value || "";
  const safe = value => String(value || "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const setText = (id, value, fallback) => { const el=$(id); if(el) el.textContent=value || fallback; };

  function getData() {
    return {
      challenge:text("challenge"), triggers:checked("trigger"), notworking:text("notworking"),
      audience:text("audience"), roles:checked("roles"), current:text("current"),
      outcomes:text("outcomes"), change:checked("change"), success:text("success"),
      status:selected("status"), resources:text("resources"), support:checked("support"),
      deadline:text("deadline"), org:text("org"), projectTitle:text("project-title")
    };
  }
  const sections = [
    ["THE CHALLENGE", d => [["The challenge",d.challenge],["What prompted the project",d.triggers.join(", ")],["What is not working",d.notworking]]],
    ["THE PEOPLE", d => [["Audience",d.audience],["Roles and groups",d.roles.join(", ")],["Current knowledge and practice",d.current]]],
    ["THE CHANGE", d => [["Desired learning and actions",d.outcomes],["Priority change",d.change.join(", ")],["What success looks like",d.success]]],
    ["THE STARTING POINT", d => [["Project status",d.status],["Existing resources",d.resources],["Support requested from Co:De",d.support.join(", ")],["Timescale or deadline",d.deadline]]]
  ];
  function updatePreview() {
    const d=getData();
    setText("preview-title",d.projectTitle || "Your learning challenge","Your learning challenge");
    setText("preview-description",d.challenge,"Your answers will begin to shape a clear project brief here as you go.");
    setText("preview-audience",d.audience || d.roles.join(", "),"Audience to be defined");
    setText("preview-outcomes",d.outcomes || d.change.join(", "),"Desired outcomes to be explored");
    setText("preview-support",d.support.join(", ") || d.resources || d.deadline,"Resources and support to be discussed");
  }
  function progress() {
    const total=current+1;
    $("step-count").textContent=current<4?`STEP 0${total} / 04`:"REVIEW YOUR BRIEF";
    $("progress-percent").textContent=current<4?`${Math.round(total/4*100)}%`:"100%";
    $("progress-fill").style.width=current<4?`${total/4*100}%`:"100%";
    rails.forEach((li,i)=>{li.classList.toggle("active",i===current);li.classList.toggle("done",i<current);});
  }
  function showStep(index) {
    current=Math.max(0,Math.min(4,index));
    steps.forEach((s,i)=>s.classList.toggle("active",i===current && current<4));
    form.hidden=current===4; review.hidden=current!==4;
    prev.disabled=current===0;
    next.textContent=current===3?"Review your brief →":"Next step →";
    progress(); updatePreview();
    if(current===4) renderReview();
    document.querySelector(".question-panel").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
  }
  function renderReview() {
    const d=getData();
    const title=d.projectTitle || (d.challenge ? d.challenge.split(/[.!?]/)[0].slice(0,70) : "Learning project brief");
    const markup=`<div class="doc-brand">Co<span>:</span>De<span style="color:#c8e85b">.</span></div>
      <h4 class="doc-heading">${safe(title)}</h4><p class="doc-sub">PROJECT BRIEF · PREPARED ${new Date().toLocaleDateString("en-GB")}${d.org?" · "+safe(d.org):""}</p>
      ${sections.map(([heading,fn])=>`<section class="doc-section"><h5>${heading}</h5>${fn(d).map(([label,value])=>`<p><strong>${safe(label)}:</strong> <span class="${value?"":"empty"}">${safe(value||"To be explored")}</span></p>`).join("")}</section>`).join("")}`;
    $("brief-document").innerHTML=markup;
    $("brief-payload").value=plainTextBrief(d);
  }
  function plainTextBrief(d) {
    return ["Co:De — PROJECT BRIEF",`Prepared: ${new Date().toLocaleDateString("en-GB")}`,`Organisation: ${d.org||"Not provided"}`,`Project title: ${d.projectTitle||"Not provided"}`,"",
      ...sections.flatMap(([h,fn])=>[h,...fn(d).map(([k,v])=>`${k}: ${v||"To be explored"}`),""])].join("\n");
  }
  function downloadPDF() {
    const d=getData(), title=d.projectTitle || "CoDe-project-brief";
    const lines=plainTextBrief(d).split("\n");
    const esc=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
    const html=`<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>
      @page{size:A4;margin:20mm}body{font:12px/1.55 Arial,sans-serif;color:#203c31}header{border-bottom:5px solid #c8e85b;padding-bottom:14px;margin-bottom:24px}h1{font-size:26px;margin:0}h2{font-size:12px;letter-spacing:2px;color:#6b7b6e;margin:23px 0 8px;border-top:1px solid #ccd5ca;padding-top:12px}p{margin:4px 0;white-space:pre-wrap}.brand{font-size:22px;font-weight:bold;color:#173d32;margin-bottom:12px}.brand span{color:#f17d69}.muted{color:#748276;font-size:10px}@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}</style></head><body><header><div class="brand">Co<span>:</span>De.</div><h1>${esc(title)}</h1><p class="muted">PROJECT BRIEF · ${new Date().toLocaleDateString("en-GB")}</p></header>${sections.map(([h,fn])=>`<h2>${h}</h2>${fn(d).map(([k,v])=>`<p><b>${esc(k)}:</b> ${esc(v||"To be explored")}</p>`).join("")}`).join("")}<p class="muted" style="margin-top:35px">Co:De · hello@co-de.co.uk · Working project brief</p><script>window.onload=()=>window.print()<\/script></body></html>`;
    const blob=new Blob([html],{type:"text/html"});
    const url=URL.createObjectURL(blob), win=window.open(url,"_blank");
    if(!win){const a=document.createElement("a");a.href=url;a.download="CoDe-project-brief.html";a.click();}
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  next.addEventListener("click",()=>showStep(current===3?4:current+1));
  prev.addEventListener("click",()=>showStep(current-1));
  fields.forEach(el=>{el.addEventListener("input",updatePreview);el.addEventListener("change",updatePreview);});
  rails.forEach((li,i)=>li.addEventListener("click",()=>{if(i<4)showStep(i);else if(current===4)showStep(4);}));
  $("download-pdf").addEventListener("click",downloadPDF);
  $("restart-brief").addEventListener("click",()=>{if(confirm("Start again and clear all your answers?")){form.reset();showStep(0);}});
  const sendForm=$("send-brief-form"), status=$("brief-status"), sendButton=$("send-brief-button");
  sendForm.addEventListener("submit",async e=>{
    e.preventDefault();if(!sendForm.reportValidity())return;
    $("brief-payload").value=plainTextBrief(getData());
    const original=sendButton.innerHTML;sendButton.disabled=true;sendButton.textContent="Sending…";status.textContent="";status.className="form-status";
    try{
      const res=await fetch(sendForm.action,{method:"POST",body:new FormData(sendForm),headers:{Accept:"application/json"}});
      if(!res.ok)throw new Error("Form submission failed");
      status.textContent="Thank you — your brief has been sent to Co:De. We’ll be in touch.";sendForm.reset();
    }catch(_){status.textContent="Sorry, we couldn’t send your brief just now. Please try again or email hello@co-de.co.uk.";status.classList.add("error");}
    finally{sendButton.disabled=false;sendButton.innerHTML=original;}
  });
  $("year").textContent=new Date().getFullYear();
  showStep(0);
})();