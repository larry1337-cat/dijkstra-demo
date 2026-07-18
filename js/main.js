const runBtn = document.getElementById('runBtn');
const stepBtn = document.getElementById('stepBtn');
const addWpBtn = document.getElementById('addWpBtn');
const removeWpBtn = document.getElementById('removeWpBtn');

runBtn.addEventListener('click', ()=>{ isPlaying ? pauseRun() : startRun(); });
stepBtn.addEventListener('click', stepOnce);
document.getElementById('resetBtn').addEventListener('click', resetAlgorithm);
document.getElementById('clearBtn').addEventListener('click', clearMap);
document.getElementById('mazeBtn').addEventListener('click', generateMaze);
addWpBtn.addEventListener('click', addWaypoint);
removeWpBtn.addEventListener('click', removeWaypoint);

document.querySelectorAll('.lang-switch button').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    applyLanguage(btn.dataset.lang);
    resetAlgorithm();
  });
});

applyLanguage('en');
initGrid();
buildDom();
render();
updateRunButton();
