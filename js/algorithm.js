function computeSegment(fromPt, toPt){
  const dist = Array.from({length:ROWS}, ()=>Array(COLS).fill(Infinity));
  const visited = Array.from({length:ROWS}, ()=>Array(COLS).fill(false));
  const prev = {};
  dist[fromPt.r][fromPt.c] = 0;
  const localSteps = [];
  let found = false;

  while(true){
    let best=null, bestDist=Infinity;
    for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){
      if(!visited[r][c] && dist[r][c]<bestDist){ bestDist=dist[r][c]; best=[r,c]; }
    }
    if(!best) break;
    const [r,c] = best;
    visited[r][c]=true;

    const queueSnap = [];
    for(let rr=0;rr<ROWS;rr++) for(let cc=0;cc<COLS;cc++){
      if(!visited[rr][cc] && dist[rr][cc]<Infinity) queueSnap.push({r:rr,c:cc,d:dist[rr][cc]});
    }
    queueSnap.sort((a,b)=>a.d-b.d);

    localSteps.push({type:'visit', r, c, d:dist[r][c], queue: queueSnap.slice(0,8)});

    if(r===toPt.r && c===toPt.c){ found = true; break; }

    neighbors(r,c).forEach(([nr,nc])=>{
      if(visited[nr][nc]) return;
      const nd = dist[r][c] + cost(nr,nc);
      if(nd < dist[nr][nc]){
        dist[nr][nc] = nd;
        prev[cellKey(nr,nc)] = [r,c];
      }
    });
  }

  let path = [];
  if(found){
    let cur = [toPt.r,toPt.c];
    while(cur){
      path.push(cur);
      const k = cellKey(cur[0],cur[1]);
      cur = prev[k] || null;
    }
    path.reverse();
  }
  return {steps: localSteps, found, path, finalDist: dist[toPt.r][toPt.c]};
}

function computeAllSteps(){
  const points = [start, ...waypoints, end];
  const segCount = points.length - 1;
  let allSteps = [], fullPath = [], totalDist = 0, found = true;
  for(let i=0;i<segCount;i++){
    const seg = computeSegment(points[i], points[i+1]);
    seg.steps.forEach(s=>{ s.segIndex=i; s.segFrom=points[i]; s.segTo=points[i+1]; s.segCount=segCount; });
    allSteps.push(...seg.steps);
    if(!seg.found){ found=false; break; }
    totalDist += seg.finalDist;
    fullPath.push(...(i===0 ? seg.path : seg.path.slice(1)));
  }
  return {steps: allSteps, found, path: fullPath, finalDist: totalDist};
}

function bfsConnected(a, b){
  const seen = Array.from({length:ROWS}, ()=>Array(COLS).fill(false));
  const q = [[a.r,a.c]];
  seen[a.r][a.c] = true;
  while(q.length){
    const [r,c] = q.shift();
    if(r===b.r && c===b.c) return true;
    neighbors(r,c).forEach(([nr,nc])=>{
      if(!seen[nr][nc]){ seen[nr][nc]=true; q.push([nr,nc]); }
    });
  }
  return false;
}

function hasPath(){
  const points = [start, ...waypoints, end];
  for(let i=0;i<points.length-1;i++){
    if(!bfsConnected(points[i], points[i+1])) return false;
  }
  return true;
}
