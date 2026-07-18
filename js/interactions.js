function applyMode(r,c){
  if(algorithmDone || steps.length) return;
  if(isReserved(r,c)) return;
  if(mode==='wall') grid[r][c] = (grid[r][c]==='wall') ? 'empty' : 'wall';
  else if(mode==='water') grid[r][c] = (grid[r][c]==='water') ? 'empty' : 'water';
  else if(mode==='erase') grid[r][c] = 'empty';
  render();
}

function cellAt(x,y){
  const el = document.elementFromPoint(x,y);
  return el && el.closest ? el.closest('.cell') : null;
}

function clearDropTarget(){
  document.querySelectorAll('.cell.drop-target').forEach(x=>x.classList.remove('drop-target'));
}

gridEl.addEventListener('pointerdown', (e)=>{
  const cell = e.target.closest('.cell');
  if(!cell) return;
  const r = +cell.dataset.r, c = +cell.dataset.c;
  if(algorithmDone || steps.length) return;
  if(r===start.r && c===start.c){ dragging='start'; return; }
  if(r===end.r && c===end.c){ dragging='end'; return; }
  const wi = waypoints.findIndex(w=>w.r===r && w.c===c);
  if(wi!==-1){ dragging={type:'waypoint', idx:wi}; return; }
  painting = true;
  applyMode(r,c);
});

gridEl.addEventListener('pointermove', (e)=>{
  if(dragging){
    clearDropTarget();
    const cell = cellAt(e.clientX, e.clientY);
    if(cell) cell.classList.add('drop-target');
    return;
  }
  if(!painting || e.pointerType === 'touch') return;
  const cell = cellAt(e.clientX, e.clientY);
  if(!cell) return;
  if(mode==='wall' || mode==='water' || mode==='erase'){
    applyMode(+cell.dataset.r, +cell.dataset.c);
  }
});

window.addEventListener('pointerup', (e)=>{
  painting = false;
  if(dragging){
    clearDropTarget();
    const cell = cellAt(e.clientX, e.clientY);
    if(cell && !(algorithmDone || steps.length)){
      const r = +cell.dataset.r, c = +cell.dataset.c;
      if(grid[r][c] !== 'wall'){
        if(dragging==='start' && !(r===end.r && c===end.c) && !waypoints.some(w=>w.r===r&&w.c===c)) start = {r,c};
        else if(dragging==='end' && !(r===start.r && c===start.c) && !waypoints.some(w=>w.r===r&&w.c===c)) end = {r,c};
        else if(dragging && dragging.type==='waypoint'){
          const collide = (r===start.r&&c===start.c) || (r===end.r&&c===end.c) ||
            waypoints.some((w,i)=> i!==dragging.idx && w.r===r && w.c===c);
          if(!collide) waypoints[dragging.idx] = {r,c};
        }
        render();
      }
    }
    dragging = null;
  }
});

document.querySelectorAll('.modes button[data-mode]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.modes button[data-mode]').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    mode = btn.dataset.mode;
  });
});

function generateMaze(){
  if(isPlaying) return;
  resetAlgorithm();
  let attempts = 0;
  do{
    for(let r=0;r<ROWS;r++){
      for(let c=0;c<COLS;c++){
        if(isReserved(r,c)){ grid[r][c]='empty'; continue; }
        const roll = Math.random();
        grid[r][c] = roll < 0.26 ? 'wall' : roll < 0.40 ? 'water' : 'empty';
      }
    }
    attempts++;
  } while(!hasPath() && attempts < 60);
  render();
}

function clearMap(){
  initGrid();
  resetAlgorithm();
}

function addWaypoint(){
  if(algorithmDone || steps.length) return;
  if(waypoints.length >= MAX_WAYPOINTS) return;
  let candidate = null;
  for(let attempt=0; attempt<200 && !candidate; attempt++){
    const r = Math.floor(Math.random()*ROWS);
    const c = Math.floor(Math.random()*COLS);
    if(grid[r][c]!=='wall' && !isReserved(r,c)) candidate = {r,c};
  }
  if(!candidate) return;
  waypoints.push(candidate);
  resetAlgorithm();
}

function removeWaypoint(){
  if(algorithmDone || steps.length) return;
  if(!waypoints.length) return;
  waypoints.pop();
  resetAlgorithm();
}
