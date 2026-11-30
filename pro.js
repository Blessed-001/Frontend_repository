const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

function addTask(){
  // ... your code
}
const jobs = [
  {id:1, company:"Photosnap", logo:"P", color:"#e67e22", title:"Senior Frontend Developer", isNew:true, featured:true, posted:"1d ago", contract:"Full Time", location:"USA Only", role:"Frontend", level:"Senior", languages:["HTML","CSS","JavaScript"], tools:[], desc:"Lead frontend team. Build fast, accessible UI with HTML, CSS, JS. Salary: $90k - $120k. Remote friendly."},
  {id:2, company:"Manage", logo:"M", color:"#2c3a3a", title:"Fullstack Developer", isNew:true, featured:true, posted:"1d ago", contract:"Part Time", location:"Remote", role:"Fullstack", level:"Midweight", languages:["Python"], tools:["React"], desc:"Build fullstack features with Python + React. Work with product team. Salary: $70k - $95k."},
  {id:3, company:"Account", logo:"A", color:"#8e44ad", title:"Junior Frontend Developer", isNew:true, featured:false, posted:"2d ago", contract:"Part Time", location:"USA Only", role:"Frontend", level:"Junior", languages:["JavaScript"], tools:["React","Sass"], desc:"Great for beginners. Learn React + Sass in real team. Mentorship provided."},
  {id:4, company:"MyHome", logo:"H", color:"#e74c3c", title:"Junior Frontend Developer", isNew:false, featured:false, posted:"5d ago", contract:"Contract", location:"USA Only", role:"Frontend", level:"Junior", languages:["CSS","JavaScript"], tools:[], desc:"Contract role. Build landing pages and UI components."},
  {id:5, company:"Loop Studios", logo:"L", color:"#3498db", title:"Software Engineer", isNew:false, featured:false, posted:"1w ago", contract:"Full Time", location:"Worldwide", role:"Fullstack", level:"Midweight", languages:["JavaScript","Ruby"], tools:["Sass"], desc:"Build software for studios worldwide. JS + Ruby stack."},
  {id:6, company:"FaceIt", logo:"F", color:"#f1c40f", title:"Junior Backend Developer", isNew:false, featured:false, posted:"2w ago", contract:"Full Time", location:"UK Only", role:"Backend", level:"Junior", languages:["Ruby"], tools:["RoR"], desc:"Backend role with Ruby on Rails. Learn API design."},
  {id:7, company:"Shortly", logo:"S", color:"#1abc9c", title:"Junior Developer", isNew:false, featured:false, posted:"2w ago", contract:"Full Time", location:"Worldwide", role:"Frontend", level:"Junior", languages:["HTML","JavaScript"], tools:["Sass"], desc:"Junior dev role, worldwide remote. HTML, JS, Sass."},
  {id:8, company:"Insure", logo:"I", color:"#34495e", title:"Junior Frontend Developer", isNew:false, featured:false, posted:"2w ago", contract:"Full Time", location:"USA Only", role:"Frontend", level:"Junior", languages:["JavaScript"], tools:["Vue","Sass"], desc:"Vue.js frontend role for insurance product."},
  {id:9, company:"Eyecam Co.", logo:"E", color:"#d35400", title:"Full Stack Engineer", isNew:false, featured:false, posted:"3w ago", contract:"Full Time", location:"Worldwide", role:"Fullstack", level:"Midweight", languages:["JavaScript","Python"], tools:["Django"], desc:"Fullstack with Django + JS. Camera tech product."},
  {id:10, company:"The Air Filter Company", logo:"T", color:"#7f8c8d", title:"Front-end Dev", isNew:false, featured:false, posted:"1mo ago", contract:"Part Time", location:"Worldwide", role:"Frontend", level:"Junior", languages:["JavaScript"], tools:["React","Sass"], desc:"Part-time frontend. React + Sass."},
];
let activeFilters = [];
let searchText = "";
let locationFilter = "";
let sortBy = "newest";
let saved = JSON.parse(localStorage.getItem("savedJobs") || "[]");

function getTags(job){ return [job.role, job.level, ...job.languages, ...job.tools]; }

function render(){
  let filtered = jobs.filter(job=>{
    const tags = getTags(job);
    const matchFilter = activeFilters.every(f=>tags.includes(f));
    const matchSearch = (job.title+" "+job.company+" "+job.location).toLowerCase().includes(searchText.toLowerCase());
    const matchLoc = locationFilter ? job.location === locationFilter : true;
    return matchFilter && matchSearch && matchLoc;
  });
  if(sortBy==="featured") filtered.sort((a,b)=> (b.featured-a.featured));
  if(sortBy==="title") filtered.sort((a,b)=> a.title.localeCompare(b.title));

  document.getElementById('jobCount').textContent = `(${filtered.length})`;
  document.getElementById('noResult').style.display = filtered.length ? 'none':'block';
  const list = document.getElementById('jobList');
  list.innerHTML = "";
  filtered.forEach(job=>{
    const tags = getTags(job);
    const isSaved = saved.includes(job.id);
    const div = document.createElement('div');
    div.className = 'job'+(job.featured?' featured':'');
    div.innerHTML = `
      <div class="logo" style="background:${job.color}">${job.logo}</div>
      <div class="job-info">
        <div class="top"><span class="company">${job.company}</span>${job.isNew?'<span class="badge new">NEW!</span>':''}${job.featured?'<span class="badge feat">FEATURED</span>':''}</div>
        <h3 onclick="openModal(${job.id})">${job.title}</h3>
        <div class="meta">${job.posted} • ${job.contract} • ${job.location}</div>
      </div>
      <div class="job-tags">${tags.map(t=>`<button class="tag ${activeFilters.includes(t)?'active':''}" onclick="toggleFilter('${t}')">${t}</button>`).join('')}</div>
      <button class="save-btn ${isSaved?'saved':''}" onclick="toggleSave(${job.id})">${isSaved?'♥ Saved':'♡ Save'}</button>
    `;
    list.appendChild(div);
  });

  const bar = document.getElementById('filterBar');
  const wrap = document.getElementById('activeFilters');
  if(activeFilters.length){
    bar.classList.add('active');
    wrap.innerHTML = activeFilters.map(f=>`<span class="filter-tag">${f}<button onclick="toggleFilter('${f}')">✕</button></span>`).join('');
  } else bar.classList.remove('active');
}

function toggleFilter(tag){
  if(activeFilters.includes(tag)) activeFilters = activeFilters.filter(f=>f!==tag);
  else activeFilters.push(tag);
  render();
}
function clearAll(){ activeFilters=[]; searchText=""; locationFilter=""; document.getElementById('search').value=""; document.getElementById('locationFilter').value=""; render(); }
function toggleSave(id){
  if(saved.includes(id)) saved = saved.filter(s=>s!==id);
  else saved.push(id);
  localStorage.setItem("savedJobs", JSON.stringify(saved));
  render();
}
function openModal(id){
  const job = jobs.find(j=>j.id===id);
  document.getElementById('modalContent').innerHTML = `
    <h2>${job.title}</h2>
    <p style="color:#5ba4a4;font-weight:bold;margin:8px 0">${job.company} • ${job.location}</p>
    <p>${job.posted} • ${job.contract} • ${job.role} • ${job.level}</p>
    <p style="margin:15px 0;line-height:1.6">${job.desc}</p>
    <p><b>Tags:</b> ${getTags(job).join(", ")}</p>
    <button class="apply-btn" onclick="alert('Application sent for ${job.title} at ${job.company}! Good luck, Blessed!')">Apply Now →</button>
  `;
  document.getElementById('modal').classList.add('open');
}
function closeModal(){ document.getElementById('modal').classList.remove('open'); }

document.getElementById('search').addEventListener('input', e=>{ searchText=e.target.value; render(); });
document.getElementById('locationFilter').addEventListener('change', e=>{ locationFilter=e.target.value; render(); });
document.getElementById('sortBy').addEventListener('change', e=>{ sortBy=e.target.value; render(); });
document.getElementById('darkBtn').addEventListener('click', ()=>{
  document.body.classList.toggle('dark');
  document.getElementById('darkBtn').textContent = document.body.classList.contains('dark') ? '☀️ Light' : '🌙 Dark';
});
document.getElementById('modal').addEventListener('click', e=>{ if(e.target.id==='modal') closeModal(); });
}


