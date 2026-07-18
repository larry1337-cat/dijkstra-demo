const COLS = 14, ROWS = 9;
const MAX_WAYPOINTS = 3;
const wallsInit = [[2,3],[3,3],[4,3],[5,3],[2,7],[2,8],[2,9],[2,10],[4,7],[5,7],[6,7],[6,8],[6,9]];
const waterInit = [[4,10],[4,11],[5,10],[5,11],[3,10],[3,11]];

let start = {r:1,c:1};
let end = {r:7,c:12};
let waypoints = [];

let grid = [];
let mode = 'wall';
let steps = [];
let stepIndex = 0;
let playTimer = null;
let algorithmDone = false;
let isPlaying = false;
let dragging = null;
let painting = false;
let resultCache = null;

const gridEl = document.getElementById('grid');
const explainBox = document.getElementById('explainBox');
const logEl = document.getElementById('log');
const queueEl = document.getElementById('queue');
const paceEl = document.getElementById('pace');
const cellEls = {};

function cellKey(r,c){ return r+'_'+c; }

function pointRole(r,c){
  if(r===start.r && c===start.c) return {cls:'start', label:'🚩'};
  if(r===end.r && c===end.c) return {cls:'end', label:'🏆'};
  const wi = waypoints.findIndex(w=>w.r===r && w.c===c);
  if(wi!==-1) return {cls:'waypoint', label: String(wi+1)};
  return null;
}

function isReserved(r,c){
  return !!pointRole(r,c);
}

function cost(r,c){ return grid[r][c]==='water' ? 4 : 1; }

function neighbors(r,c){
  const out = [];
  [[-1,0],[1,0],[0,-1],[0,1]].forEach(([dr,dc])=>{
    const nr=r+dr, nc=c+dc;
    if(nr>=0&&nr<ROWS&&nc>=0&&nc<COLS&&grid[nr][nc]!=='wall') out.push([nr,nc]);
  });
  return out;
}

function initGrid(){
  grid = Array.from({length:ROWS}, () => Array.from({length:COLS}, () => 'empty'));
  wallsInit.forEach(([r,c]) => grid[r][c] = 'wall');
  waterInit.forEach(([r,c]) => grid[r][c] = 'water');
}

function buildDom(){
  gridEl.innerHTML = '';
  for(let r=0;r<ROWS;r++){
    for(let c=0;c<COLS;c++){
      const d = document.createElement('div');
      d.className = 'cell';
      d.dataset.r = r; d.dataset.c = c;
      gridEl.appendChild(d);
      cellEls[cellKey(r,c)] = d;
    }
  }
  sizeGrid();
}

const GRID_GAP = 3, GRID_PAD = 4;
function sizeGrid(){
  const available = gridEl.clientWidth - GRID_PAD*2;
  if(available <= 0) return;
  const cellSize = Math.floor((available - (COLS-1)*GRID_GAP) / COLS);
  gridEl.style.gridTemplateColumns = `repeat(${COLS}, ${cellSize}px)`;
  gridEl.style.gridTemplateRows = `repeat(${ROWS}, ${cellSize}px)`;
}

let resizeTimer = null;
window.addEventListener('resize', ()=>{
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(sizeGrid, 100);
});

function render(){
  for(let r=0;r<ROWS;r++){
    for(let c=0;c<COLS;c++){
      const el = cellEls[cellKey(r,c)];
      el.className = 'cell ' + grid[r][c];
      el.textContent = '';
      const role = pointRole(r,c);
      if(role){ el.className = 'cell ' + role.cls; el.textContent = role.label; }
    }
  }
}
