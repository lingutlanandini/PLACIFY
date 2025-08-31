const drives = [
  { c: 'TCS', e: 'NQT', d: '2025-07-15T09:00:00'},
  { c: 'Infosys', e: 'Off-Campus', d: '2025-07-25T10:00:00'},
  { c: 'Wipro', e: 'Turbo', d: '2025-08-05T11:00:00'},
];

function initDrives() {
  const container = document.getElementById('live-cards');
  drives.forEach((x,i) => {
    const col = document.createElement('div'); col.className='col-md-4';
    col.innerHTML = `<div class="card p-3 text-center h-100">
      <h5>${x.c} – ${x.e}</h5>
      <p>Date: ${new Date(x.d).toLocaleDateString()}</p>
      <p class="countdown" id="cd-${i}"></p>
      <a href="#" class="btn btn-primary">Apply Now</a>
    </div>`;
    container.appendChild(col);
    startCountdown(new Date(x.d), `cd-${i}`);
  });
}

function startCountdown(to, id) {
  const el = ()=>document.getElementById(id);
  function upd(){
    const diff = to - new Date();
    if(diff<=0) return el().innerText='Live now!';
    const days = Math.floor(diff/(1000*60*60*24));
    el().innerText = `${days} days left`;
  }
  upd(); setInterval(upd,3600000);
}

function initCheat() {
  const list = document.getElementById('question-list');
  const topics = ['Arrays','Strings','Trees','Graphs','DP'];
  topics.forEach(t => {
    for(let i=1;i<=20;i++){
      const li = document.createElement('li');
      li.className='list-group-item';
      li.innerText = `${t} – Day #?: Problem #${i}`;
      list.appendChild(li);
    }
  });
}

function toggleTheme() {
  const btn = document.getElementById('toggle-theme');
  btn.onclick = ()=>{
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'whiteblue' ? 'whiteblack' : 'whiteblue';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };
}

window.onload = () => {
  initDrives();
  initCheat();
  toggleTheme();
  const saved = localStorage.getItem('theme');
  if(saved) document.documentElement.setAttribute('data-theme', saved);
};
