function paceMs(){
  const v = +paceEl.value;
  return v===1 ? 320 : v===2 ? 150 : 55;
}

function logLine(text, cls){
  const d = document.createElement('div');
  if(cls) d.className = cls;
  d.textContent = text;
  logEl.appendChild(d);
  logEl.scrollTop = logEl.scrollHeight;
}

function renderQueue(list){
  if(!list || !list.length){
    queueEl.innerHTML = `<div class="queue-empty">${t('queueEmptyDone')}</div>`;
    return;
  }
  queueEl.innerHTML = list.map((q,i) => `<span class="chip${i===0?' top':''}">(${q.r},${q.c}) · ${q.d}</span>`).join('');
}

function applyStep(step){
  const el = cellEls[cellKey(step.r, step.c)];
  const role = pointRole(step.r, step.c);
  el.className = 'cell current';
  el.textContent = role ? role.label : step.d;
  el.classList.add('ping');

  setTimeout(()=>{
    if(el.classList.contains('current')){
      el.classList.remove('current','ping');
      el.classList.add('visited');
      if(role){ el.classList.add(role.cls); el.textContent = role.label; }
    }
  }, Math.min(paceMs()*0.8, 260));

  const segTag = step.segCount>1 ? t('segmentTag', {i: step.segIndex+1, n: step.segCount}) : '';
  explainBox.innerHTML = segTag + t('examining', {r: step.r, c: step.c, d: step.d});
  const logPrefix = step.segCount>1 ? t('logSegment', {i: step.segIndex+1}) : '';
  logLine(logPrefix + t('logConfirm', {r: step.r, c: step.c, d: step.d}));
  renderQueue(step.queue);
}

function finishRun(result){
  algorithmDone = true;
  if(result.found){
    result.path.forEach(([r,c], i)=>{
      setTimeout(()=>{
        const el = cellEls[cellKey(r,c)];
        const role = pointRole(r,c);
        el.className = 'cell path';
        if(role) el.textContent = role.label;
      }, i*40);
    });
    const nodesVisited = result.steps.length;
    const totalOpen = ROWS*COLS;
    const segCount = waypoints.length + 1;
    setTimeout(()=>{
      explainBox.classList.add('result-box');
      explainBox.innerHTML = segCount>1
        ? t('resultMulti', {n: segCount, cost: result.finalDist, visited: nodesVisited})
        : t('resultSingle', {cost: result.finalDist, visited: nodesVisited, total: totalOpen});
      logLine(t('logDone', {cost: result.finalDist}), 'done');
    }, result.path.length*40 + 150);
  } else {
    explainBox.classList.add('result-box');
    explainBox.innerHTML = t('resultNotFound');
    logLine(t('logNotFound'), 'done');
  }
}

function updateRunButton(){
  if(isPlaying){ runBtn.textContent = t('pauseBtn'); }
  else if(stepIndex > 0 && stepIndex < steps.length){ runBtn.textContent = t('resumeBtn'); }
  else{ runBtn.textContent = t('runBtn'); }
  stepBtn.disabled = isPlaying;
  const locked = isPlaying || algorithmDone || steps.length>0;
  addWpBtn.disabled = locked || waypoints.length >= MAX_WAYPOINTS;
  removeWpBtn.disabled = locked || waypoints.length === 0;
}

function startRun(){
  if(!resultCache) resultCache = computeAllSteps();
  steps = resultCache.steps;
  if(stepIndex >= steps.length){ finishRun(resultCache); return; }
  isPlaying = true;
  updateRunButton();
  clearInterval(playTimer);
  playTimer = setInterval(()=>{
    if(stepIndex >= steps.length){
      clearInterval(playTimer);
      isPlaying = false;
      updateRunButton();
      finishRun(resultCache);
      return;
    }
    applyStep(steps[stepIndex]);
    stepIndex++;
  }, paceMs());
}

function pauseRun(){
  clearInterval(playTimer);
  isPlaying = false;
  updateRunButton();
}

function stepOnce(){
  if(isPlaying) return;
  if(!resultCache) resultCache = computeAllSteps();
  steps = resultCache.steps;
  if(stepIndex >= steps.length){ finishRun(resultCache); return; }
  applyStep(steps[stepIndex]);
  stepIndex++;
  if(stepIndex >= steps.length){ finishRun(resultCache); }
  updateRunButton();
}

function resetAlgorithm(){
  clearInterval(playTimer);
  steps = [];
  stepIndex = 0;
  resultCache = null;
  algorithmDone = false;
  isPlaying = false;
  explainBox.classList.remove('result-box');
  explainBox.innerHTML = t('readyText');
  logEl.innerHTML = '';
  queueEl.innerHTML = `<div class="queue-empty">${t('queueEmptyStart')}</div>`;
  updateRunButton();
  render();
}
