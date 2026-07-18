const translations = {
  en: {
    pageTitle: "Dijkstra's Algorithm — Interactive Visualizer",
    title: "Dijkstra's Algorithm",
    subtitle: "An interactive, step-by-step visualization of how Dijkstra's algorithm finds the shortest path between two points.",
    howTitle: "How this simulation works",
    step1: "Select a drawing mode below, then <b>click a cell</b> to place a <b>wall</b> (blocks the path) or <b>water</b> (higher movement cost). Drag the <b>🚩 / 🏆 / numbered</b> markers to reposition them. Click <b>+ Waypoint</b> to add an intermediate stop.",
    step2: "Press <b>Run</b> to watch the algorithm execute automatically, or <b>Step</b> to advance one step at a time.",
    step3: "Watch the orange cell being examined — it is always the <b>closest unvisited cell</b> to the current starting point.",
    legendStart: "Start",
    legendEnd: "Finish",
    legendWaypoint: "Waypoint",
    legendWall: "Wall (blocked)",
    legendWater: "Water (slower)",
    legendCurrent: "Being examined",
    legendVisited: "Visited",
    legendPath: "Shortest path",
    editMapTitle: "Edit the grid",
    modeWall: "Wall",
    modeWater: "Water",
    modeErase: "Erase",
    mazeBtn: "Random maze",
    clearBtn: "Clear grid",
    addWpBtn: "+ Waypoint",
    removeWpBtn: "− Waypoint",
    paceSlow: "Slow",
    paceFast: "Fast",
    runBtn: "Run",
    pauseBtn: "Pause",
    resumeBtn: "Resume",
    stepBtn: "Step",
    resetBtn: "Reset",
    activityTitle: "What's happening?",
    readyText: "Ready. Press <b>Run</b> or <b>Step</b> to begin.",
    queueTitle: "Cells waiting to be examined (closest first)",
    queueEmptyStart: "Not started yet",
    queueEmptyDone: "No cells left to examine",
    whySummary: "Why does the algorithm do this?",
    why1: "<strong>Closest cell first</strong> — like water spreading outward, the lowest point floods first.",
    why2: "<strong>Update neighbors</strong> — if reaching a neighbor through the current cell is shorter than before, its distance is updated.",
    why3: "<strong>Why is this always correct?</strong> Because the closest cell is always examined first, the first time the finish is reached, that distance is already the shortest possible one.",
    segmentTag: "Segment {i}/{n} — ",
    examining: "Examining cell <b>({r}, {c})</b> — the <b>closest unvisited cell</b>, with distance <b>{d}</b>.",
    logSegment: "[Segment {i}] ",
    logConfirm: "→ confirmed cell ({r}, {c}) — shortest distance: {d}",
    resultMulti: "Shortest path found across all {n} segments. Total cost: <b>{cost}</b> — {visited} cells examined.",
    resultSingle: "Shortest path found. Total cost: <b>{cost}</b> — {visited}/{total} cells examined.",
    resultNotFound: "No path found — a segment is completely blocked by walls.",
    logDone: "Done — shortest path has total cost {cost}",
    logNotFound: "A segment has no path — stopped"
  },
  vi: {
    pageTitle: "Thuật toán Dijkstra — Trình mô phỏng trực quan",
    title: "Thuật toán Dijkstra",
    subtitle: "Trình mô phỏng trực quan, từng bước, cho thấy thuật toán Dijkstra tìm đường đi ngắn nhất giữa hai điểm như thế nào.",
    howTitle: "Cách mô phỏng này hoạt động",
    step1: "Chọn chế độ vẽ bên dưới, rồi <b>nhấp vào ô</b> để tạo <b>tường</b> (chặn đường) hoặc <b>nước</b> (chi phí di chuyển cao hơn). Kéo các điểm <b>🚩 / 🏆 / số</b> để đổi vị trí. Bấm <b>+ Điểm dừng</b> để thêm một chặng trung gian.",
    step2: "Nhấn <b>Chạy</b> để xem thuật toán tự thực thi, hoặc <b>Từng bước</b> để tiến từng bước một.",
    step3: "Theo dõi ô màu cam đang được xét — đó luôn là <b>ô chưa duyệt gần nhất</b> tính từ điểm bắt đầu hiện tại.",
    legendStart: "Bắt đầu",
    legendEnd: "Kết thúc",
    legendWaypoint: "Điểm dừng",
    legendWall: "Tường (chặn)",
    legendWater: "Nước (chậm hơn)",
    legendCurrent: "Đang xét",
    legendVisited: "Đã duyệt",
    legendPath: "Đường đi ngắn nhất",
    editMapTitle: "Chỉnh sửa lưới",
    modeWall: "Tường",
    modeWater: "Nước",
    modeErase: "Xóa ô",
    mazeBtn: "Mê cung ngẫu nhiên",
    clearBtn: "Xóa lưới",
    addWpBtn: "+ Điểm dừng",
    removeWpBtn: "− Điểm dừng",
    paceSlow: "Chậm",
    paceFast: "Nhanh",
    runBtn: "Chạy",
    pauseBtn: "Tạm dừng",
    resumeBtn: "Tiếp tục",
    stepBtn: "Từng bước",
    resetBtn: "Làm lại",
    activityTitle: "Đang diễn ra điều gì?",
    readyText: "Sẵn sàng. Nhấn <b>Chạy</b> hoặc <b>Từng bước</b> để bắt đầu.",
    queueTitle: "Các ô đang chờ xét (gần nhất trước)",
    queueEmptyStart: "Chưa bắt đầu",
    queueEmptyDone: "Không còn ô nào để xét",
    whySummary: "Vì sao thuật toán làm vậy?",
    why1: "<strong>Chọn ô gần nhất trước</strong> — giống nước loang dần, chỗ thấp nhất ngập trước.",
    why2: "<strong>Cập nhật hàng xóm</strong> — nếu đi qua ô đang xét mà đến gần hơn đường cũ, khoảng cách sẽ được cập nhật lại.",
    why3: "<strong>Vì sao luôn đúng?</strong> Vì luôn xét ô gần nhất trước, nên lần đầu tiên chạm tới đích, khoảng cách đó chắc chắn là ngắn nhất.",
    segmentTag: "Chặng {i}/{n} — ",
    examining: "Đang xét ô <b>({r}, {c})</b> — <b>ô chưa duyệt gần nhất</b>, với khoảng cách <b>{d}</b>.",
    logSegment: "[Chặng {i}] ",
    logConfirm: "→ xác nhận ô ({r}, {c}) — khoảng cách ngắn nhất: {d}",
    resultMulti: "Đã tìm ra đường đi ngắn nhất qua cả {n} chặng. Tổng chi phí: <b>{cost}</b> — đã xét {visited} ô.",
    resultSingle: "Đã tìm ra đường đi ngắn nhất. Tổng chi phí: <b>{cost}</b> — đã xét {visited}/{total} ô.",
    resultNotFound: "Không tìm được đường đi — một chặng bị chặn hoàn toàn bởi tường.",
    logDone: "Hoàn tất — đường đi ngắn nhất có tổng chi phí {cost}",
    logNotFound: "Có chặng không tìm được đường — dừng lại"
  }
};

let currentLang = 'en';

function t(key, params){
  const dict = translations[currentLang] || translations.en;
  let str = dict[key] != null ? dict[key] : key;
  if(params){
    Object.keys(params).forEach(p=>{
      str = str.replace(new RegExp('\\{'+p+'\\}', 'g'), params[p]);
    });
  }
  return str;
}

function applyLanguage(lang){
  currentLang = translations[lang] ? lang : 'en';
  document.documentElement.lang = currentLang;
  document.title = t('pageTitle');
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    el.innerHTML = t(el.dataset.i18n);
  });
  document.querySelectorAll('.lang-switch button').forEach(btn=>{
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}
