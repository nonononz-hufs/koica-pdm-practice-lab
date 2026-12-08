const STORAGE_KEY = 'koica-pdm-lab-v1';
const SKILLS = ['문제 분석','사업 목표 설정','성과지표 작성','가정 및 위험요인 검토'];

const seedCases = [
  {
    id:'case-jordan-livelihood', week:1, title:'요르단 북부 난민 여성 생계 회복', skill:'문제 분석', stage:'사업 발굴', region:'요르단 북부 시리아 난민 수용 지역', theme:'난민 지원',
    brief:'시리아 난민 여성과 취약한 지역사회 여성의 안정적인 소득 활동 참여가 제한되어 있다. 단기 직업훈련은 있었으나 훈련 이후 실제 소득 창출로 이어지는 경로와 지역 시장의 수요가 충분히 확인되지 않았다.',
    stakeholders:['시리아 난민 여성','요르단 지역사회 여성','지방정부','현지 직업훈련기관','고용주·소상공인','난민 지원 국제기구'],
    confirmed:['여성 대상 생계 지원 수요가 제기됨','기존 직업훈련 경험이 존재함','난민과 수용 지역사회 간 형평성을 함께 고려해야 함'],
    unknowns:['대상자 규모','직종별 노동시장 수요','합법적 취업·창업 관련 최신 규정','기존 훈련 수료자의 취·창업률','사업 기간 및 예산'],
    task:'핵심문제 1개를 중심으로 직접 원인 3개, 직접 결과 3개를 작성하고, 각 항목에 추가로 확인할 근거를 표시하세요.',
    answer:'핵심문제: 난민 여성과 취약 지역사회 여성의 지속가능한 소득 활동 참여가 제한됨.\n\n직접 원인 예시\n1. 지역 노동시장 수요와 훈련 과정의 연계 부족\n2. 취업·창업에 필요한 제도, 이동, 돌봄 장벽\n3. 훈련 이후 고용주·금융·판로와의 연계 부족\n\n직접 결과 예시\n1. 가구의 소득 불안정 지속\n2. 부정적 대응전략 의존 위험 증가\n3. 난민·수용 지역사회 간 지원 형평성 인식 악화 가능성\n\n주의: 원인별 중요도와 인과관계는 노동시장 조사, 성별·신분별 면담, 제도 검토 후 확정해야 한다.',
    tips:['문제나무에는 해결책이 아니라 현재의 부정적 상태를 씁니다.','난민 여성만 보지 말고 수용 지역사회 여성과의 형평성도 분석합니다.','취업 제한 규정과 허용 직종은 최신 공식 자료로 확인합니다.'], createdAt:'2026-11-16'
  },
  {
    id:'case-iraq-school', week:2, title:'이라크 귀환 지역 학교 기능 회복', skill:'사업 목표 설정', stage:'예비조사', region:'이라크 북부 분쟁 피해 귀환 지역', theme:'전후 복구',
    brief:'분쟁 피해 지역에서 학교 시설 일부가 손상되었고 교원과 학습 자료가 부족하다는 보고가 있다. 시설 복구만으로 학습이 정상화되는지, 귀환 가정 아동에게 어떤 추가 장벽이 있는지는 확인이 필요하다.',
    stakeholders:['귀환 아동과 보호자','교원·학교 운영위원회','지방 교육청','중앙 교육 당국','지역 건설업체','아동보호 기관'],
    confirmed:['교육 서비스 기능 회복 필요가 제기됨','시설과 비시설 요인을 함께 검토해야 함','아동보호와 접근성 기준 고려 필요'],
    unknowns:['학교별 피해 수준','학령기 아동 수와 미취학률','교원 배치 현황','안전성 평가 결과','학사 일정·복구 일정','사업 예산'],
    task:'문제 상태를 긍정적 상태로 전환해 상위목표, 사업목적, 산출물 3개를 작성하고 수단-목적 관계를 점검하세요.',
    answer:'상위목표 예시: 분쟁 피해 귀환 지역 아동의 포용적이고 안전한 기초교육 접근성이 향상된다.\n\n사업목적 예시: 대상 학교가 안전하고 지속가능한 학습 서비스를 제공할 수 있는 기능을 회복한다.\n\n산출물 예시\n1. 안전성·접근성 기준을 충족한 교육 공간이 복구된다.\n2. 교원에게 학습회복 및 심리사회적 지원 역량 강화가 제공된다.\n3. 학교 기반 출석 모니터링과 취약아동 연계 체계가 마련된다.\n\n대상 학교 수, 기간, 달성 수준은 조사 전이므로 미확인이다.',
    tips:['시설 준공 자체를 사업목적으로 두지 말고 서비스 기능의 변화를 표현합니다.','상위목표는 사업 하나만으로 전부 달성할 수 없는 장기 변화입니다.','산출물 사이에 시설, 인력, 운영체계의 균형을 둡니다.'], createdAt:'2026-11-16'
  },
  {
    id:'case-lebanon-health', week:3, title:'레바논 난민·수용 지역사회 1차 보건 접근성', skill:'성과지표 작성', stage:'사업 기획', region:'레바논 내 난민 밀집 수용 지역', theme:'난민 지원',
    brief:'난민과 저소득 수용 지역사회 주민이 비용, 정보 부족, 의료기관 과부하로 1차 보건 서비스를 적시에 이용하기 어렵다는 가설이 제기되었다. 성별·연령·장애 여부에 따른 접근성 차이도 점검해야 한다.',
    stakeholders:['난민·수용 지역사회 주민','1차 보건의료기관','보건 당국','지방자치단체','지역 NGO','보건 분야 국제기구'],
    confirmed:['난민과 수용 지역사회를 함께 고려할 필요가 있음','접근성은 이용량뿐 아니라 비용·거리·대기시간·수용성을 포함함','개인정보와 보건정보 보호가 필요함'],
    unknowns:['기초선 이용률','대상 인구 규모','평균 본인부담금','의료기관별 대기시간','사업 목표치','자료 수집 주기'],
    task:'사업목적 수준 지표 2개와 산출물 수준 지표 2개를 작성하세요. 각 지표에 정의, 분해 기준, 자료원, 측정 주기를 붙이고 미확인 값은 명시하세요.',
    answer:'사업목적 지표 예시\n1. 지난 3개월 내 필요 시 1차 보건 서비스를 이용했다고 응답한 대상자 비율(성별·연령·장애·난민/수용 지역사회별 분해). 기초선·목표치: 미확인. 자료원: 가구 설문. 주기: 조사 설계 후 확정.\n2. 대상 의료기관 이용자의 서비스 접근성 만족도. 측정 도구·기초선·목표치: 미확인. 자료원: 익명 이용자 조사.\n\n산출물 지표 예시\n1. 합의된 최소 서비스 기준을 충족한 참여 1차 보건기관 수. 목표 기관 수: 미확인. 자료원: 시설 점검표.\n2. 표준 절차에 따라 취약 이용자를 의뢰·추적한 사례의 비율. 목표치: 미확인. 자료원: 비식별 의뢰 기록.',
    tips:['인원 수만 세지 말고 접근성의 질적 변화를 함께 측정합니다.','분자·분모, 대상 범위, 기간을 지표 정의에 포함합니다.','확인 전 기초선과 목표치를 임의로 만들지 않습니다.'], createdAt:'2026-11-16'
  },
  {
    id:'case-yemen-water', week:4, title:'예멘 분쟁 피해 지역 급수체계 복구', skill:'가정 및 위험요인 검토', stage:'집행 준비', region:'예멘 내 분쟁 피해 지역', theme:'전후 복구',
    brief:'파손된 급수시설을 복구하고 지역 운영체계를 다시 세우는 사업이 검토되고 있다. 접근 제한, 부품 조달, 에너지 공급, 기관 간 역할 중복과 지역 내 갈등이 사업성과의 지속가능성에 영향을 줄 수 있다.',
    stakeholders:['지역 주민·국내실향민','물 이용자 위원회','지방 물관리 기관','보건기관','시공·부품 공급업체','인도적 지원 기관'],
    confirmed:['시설 복구와 운영·유지관리 체계를 함께 설계해야 함','분쟁 민감성과 접근 안전을 검토해야 함','수질과 급수 지속성 모두 중요함'],
    unknowns:['시설 손상도와 위치별 접근성','전력 공급 상황','부품 조달 기간','운영비 부담 주체','수원별 수질','사업 일정과 예산'],
    task:'외부 가정 4개와 내부 위험 4개를 구분하고, 발생가능성·영향도·조기경보 신호·대응전략을 작성하세요.',
    answer:'외부 가정 예시: 대상 지역 접근이 가능하다, 핵심 부품의 반입이 허용된다, 수원이 계절적으로 필요한 수준을 유지한다, 주요 이해관계자가 합의된 역할을 수행한다.\n\n내부 위험 예시: 유지관리 예산 과소산정, 특정 집단의 의사결정 배제, 시공 품질관리 미흡, 수질 모니터링 체계 부재.\n\n대응 예시: 대체 조달경로 사전 검토, 단계별 접근성 재평가, 여성·국내실향민을 포함한 운영위원회 구성, 제3자 품질검증, 운영비 시나리오 작성. 발생가능성과 영향도는 현장 자료 확보 전 미확인으로 두고 공동 위험 워크숍에서 평가한다.',
    tips:['사업팀이 통제할 수 없는 조건은 가정, 통제 가능한 설계·집행 문제는 내부 위험으로 구분합니다.','위험 문구만 쓰지 말고 감시 신호와 책임 주체를 연결합니다.','갈등 지역에서는 위해방지와 분쟁 민감성 검토를 별도로 둡니다.'], createdAt:'2026-11-16'
  }
];

function initialState(){return {cases:seedCases,attempts:{},activeCaseId:seedCases[0].id,activeView:'dashboard'};}
let state = load();
function load(){try{const saved=JSON.parse(localStorage.getItem(STORAGE_KEY));return saved&&saved.cases?{...initialState(),...saved}:initialState()}catch{return initialState()}}
function persist(message='자동 저장됨'){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));const el=document.querySelector('#save-state');if(el)el.innerHTML='<i></i> '+message;setTimeout(()=>{if(el)el.innerHTML='<i></i> 자동 저장됨'},1300)}
function esc(v=''){return String(v).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
function lines(v){return Array.isArray(v)?v:String(v||'').split('\n').map(x=>x.trim()).filter(Boolean)}
function attempt(id){return state.attempts[id]||{answer:'',date:'',completed:false,difficult:[],next:'',revealed:false,updatedAt:''}}
function doneCount(){return Object.values(state.attempts).filter(a=>a.completed).length}
function reviewItems(){return state.cases.flatMap(c=>{const a=attempt(c.id);return (a.difficult||[]).map(d=>({caseId:c.id,title:c.title,skill:d,next:a.next||'모범 답안과 비교해 한 번 더 작성하기'}))})}
function skillRate(skill){const cs=state.cases.filter(c=>c.skill===skill), done=cs.filter(c=>attempt(c.id).completed).length;return cs.length?Math.round(done/cs.length*100):0}
function currentCase(){return state.cases.find(c=>c.id===state.activeCaseId)||state.cases[0]}
function tagClass(skill){return skill==='성과지표 작성'?'blue':skill==='가정 및 위험요인 검토'?'amber':''}
function unknown(v){return v&&String(v).trim()?esc(v):'<span class="unknown-chip">미확인</span>'}
function toast(msg){const t=document.querySelector('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}

function renderDashboard(){
 const c=currentCase(), total=state.cases.length, completed=doneCount(), progress=total?Math.round(completed/total*100):0, reviews=reviewItems();
 document.querySelector('#dashboard').innerHTML=`
  <div class="grid stats-grid">
   <div class="stat-card"><span>누적 사례</span><strong>${total}</strong><small>직접 추가 가능</small></div>
   <div class="stat-card"><span>완료한 연습</span><strong>${completed}</strong><small>${total-completed}개 남음</small></div>
   <div class="stat-card"><span>복습 대기</span><strong>${reviews.length}</strong><small>취약 항목 자동 연결</small></div>
   <div class="stat-card"><span>이번 주 영역</span><strong style="font-size:18px">${esc(c.skill)}</strong><small>${esc(c.stage)}</small></div>
  </div>
  <div class="grid dashboard-grid">
   <article class="card hero-case">
    <div class="section-head"><div><p class="eyebrow">THIS WEEK'S FIELD CASE</p><h2>이번 주 현장 사례</h2></div><span class="tag ${tagClass(c.skill)}">${esc(c.skill)}</span></div>
    <h3 class="case-title">${esc(c.title)}</h3><p class="case-summary">${esc(c.brief)}</p>
    <div class="meta-row"><span class="meta">사업 단계 · ${esc(c.stage)}</span><span class="meta">대상 지역 · ${unknown(c.region)}</span><span class="meta">${esc(c.theme)}</span></div>
    <button class="btn primary" data-open-case="${c.id}">이번 주 연습 시작 →</button>
   </article>
   <aside class="card">
    <div class="section-head"><div><p class="eyebrow">MY PROGRESS</p><h2>학습 현황</h2></div></div>
    <div class="progress-wrap"><div class="progress-ring" style="--p:${progress}"><strong>${progress}%</strong></div><div class="progress-copy"><h3>${completed?completed+'회 완료':'첫 연습을 시작해 보세요'}</h3><p>완료 기록과 취약 항목을 기준으로<br>다음 복습을 연결합니다.</p></div></div>
    <div class="skill-bars">${SKILLS.map(s=>`<div class="skill-bar"><header><span>${s}</span><b>${skillRate(s)}%</b></header><div class="bar"><i style="width:${skillRate(s)}%"></i></div></div>`).join('')}</div>
    <div class="review-preview"><h3>다음 복습</h3>${reviews.length?reviews.slice(0,2).map(r=>`<div class="review-item"><b>${esc(r.skill)}</b><span>${esc(r.title)}</span></div>`).join(''):'<div class="review-item"><b>아직 복습 항목이 없어요</b><span>연습 후 어려웠던 부분을 체크해 주세요.</span></div>'}</div>
   </aside>
  </div>`;
}

function caseList(){return `<div class="card case-list"><input class="search" id="case-search" placeholder="사례 검색"><div id="case-list-items">${state.cases.map(c=>`<button class="case-list-item ${c.id===state.activeCaseId?'active':''}" data-select-case="${c.id}"><span class="tag ${tagClass(c.skill)}">${esc(c.skill)}</span><strong>${esc(c.title)}</strong><small>${esc(c.stage)} · ${esc(c.region||'미확인')}</small></button>`).join('')}</div></div>`}
function renderPractice(){
 const c=currentCase(), a=attempt(c.id), list=(items,unknownMode=false)=>`<ul>${items.length?items.map(x=>`<li>${esc(x)}</li>`).join(''):`<li>${unknownMode?'<span class="unknown-chip">미확인</span>':'없음'}</li>`}</ul>`;
 document.querySelector('#practice').innerHTML=`<div class="practice-layout">${caseList()}<article class="card practice-card">
  <div class="case-cover"><div class="section-head"><div><span class="tag ${tagClass(c.skill)}">WEEK ${c.week||'+'} · ${esc(c.skill)}</span><h2>${esc(c.title)}</h2></div><button class="btn outline small" data-duplicate="${c.id}">사례 복제</button></div><p class="case-summary">${esc(c.brief)}</p><div class="meta-row"><span class="meta">사업 단계 · ${esc(c.stage)}</span><span class="meta">대상 지역 · ${c.region?esc(c.region):'<b>미확인</b>'}</span><span class="meta">이해관계자 · ${c.stakeholders.length}개 그룹</span></div></div>
  <div class="content-pad">
   <div class="grid info-grid">
    <div class="info-box"><h3>주요 이해관계자</h3>${list(c.stakeholders)}</div>
    <div class="info-box"><h3>확인된 정보</h3>${list(c.confirmed)}</div>
    <div class="info-box unknown"><h3>확인이 필요한 정보</h3>${list(c.unknowns,true)}</div>
    <div class="info-box unknown"><h3>일정·수치 검증 상태</h3><ul><li>사업 기간 · <span class="unknown-chip">미확인</span></li><li>예산 · <span class="unknown-chip">미확인</span></li><li>기초선·목표치 · <span class="unknown-chip">미확인</span></li></ul></div>
   </div>
   <div class="task-box"><h3>이번 회차 과제</h3><p>${esc(c.task)}</p></div>
   <div class="answer-area"><label for="practice-answer">내 실무 답안</label><textarea id="practice-answer" rows="12" placeholder="현장조사에서 확인할 근거와 미확인 사항까지 함께 작성해 보세요.">${esc(a.answer)}</textarea><div class="answer-tools"><span class="char-count"><b id="char-count">${a.answer.length}</b>자 작성</span><button class="btn outline" id="reveal-answer">${a.revealed?'모범 답안 숨기기':'모범 답안 비교'}</button></div></div>
   <div class="model-answer" id="model-answer" ${a.revealed?'':'hidden'}><h3>모범 답안 · 유일한 정답이 아닌 검토 기준입니다</h3><p>${esc(c.answer||'미확인')}</p><div class="tips">${c.tips.map((t,i)=>`<div class="tip"><span>0${i+1}</span>${esc(t)}</div>`).join('')}</div></div>
   <div class="reflection"><div class="section-head"><div><p class="eyebrow">FIELD NOTE</p><h2>연습 기록</h2></div></div>
    <div class="reflection-grid"><label>연습 날짜<input type="date" id="practice-date" value="${esc(a.date)}"></label><label>완료 상태<select id="practice-completed"><option value="false" ${!a.completed?'selected':''}>작성 중</option><option value="true" ${a.completed?'selected':''}>완료</option></select></label></div>
    <label style="margin-top:15px">어려웠던 부분 · 다음 회차 복습 큐에 자동 연결됩니다</label><div class="check-row">${SKILLS.map(s=>`<label class="check-chip"><input type="checkbox" value="${s}" ${a.difficult.includes(s)?'checked':''}><span>${s}</span></label>`).join('')}</div>
    <label style="margin-top:15px" for="next-note">다음 보완점</label><textarea id="next-note" rows="3" placeholder="다음에는 무엇을 더 확인하거나 다르게 작성할지 적어 주세요.">${esc(a.next)}</textarea>
    <div style="display:flex;justify-content:flex-end;margin-top:12px"><button class="btn primary" id="save-attempt">연습 기록 저장</button></div>
   </div>
  </div></article></div>`;
 wirePractice();
}

function renderLibrary(){
 document.querySelector('#library').innerHTML=`<div class="section-head"><div><p class="eyebrow">CASE LIBRARY</p><h2>사례 보관함</h2><p>사례·과제·모범 답안·실무 유의점을 저장하고 반복 활용하세요.</p></div><button class="btn primary" data-add-case>＋ 새 사례</button></div>
 <div class="library-tools"><input class="search" id="library-search" placeholder="지역, 단계, 연습 영역으로 검색"><select class="search" id="skill-filter" style="max-width:210px"><option value="">모든 연습 영역</option>${SKILLS.map(s=>`<option>${s}</option>`).join('')}</select></div>
 <div class="grid library-grid" id="library-grid">${libraryCards(state.cases)}</div>`;
 document.querySelector('#library-search').addEventListener('input',filterLibrary);document.querySelector('#skill-filter').addEventListener('change',filterLibrary);
}
function libraryCards(cases){return cases.map(c=>`<article class="card library-card"><div><span class="tag ${tagClass(c.skill)}">${esc(c.skill)}</span><h3>${esc(c.title)}</h3><p>${esc(c.brief.slice(0,105))}${c.brief.length>105?'…':''}</p></div><div class="meta-row"><span class="meta">${esc(c.stage)}</span><span class="meta">${esc(c.theme)}</span></div><footer><button class="btn ghost small" data-open-case="${c.id}">열기</button><div><button class="btn outline small" data-duplicate="${c.id}">복제</button>${!c.id.startsWith('case-')?`<button class="danger-link" data-delete="${c.id}">삭제</button>`:''}</div></footer></article>`).join('')||'<div class="empty"><strong>검색 결과가 없습니다</strong>다른 키워드를 입력해 보세요.</div>'}
function filterLibrary(){const q=document.querySelector('#library-search').value.toLowerCase(),s=document.querySelector('#skill-filter').value;const cs=state.cases.filter(c=>(!s||c.skill===s)&&JSON.stringify(c).toLowerCase().includes(q));document.querySelector('#library-grid').innerHTML=libraryCards(cs)}

function renderReview(){const items=reviewItems();document.querySelector('#review').innerHTML=`<div class="section-head"><div><p class="eyebrow">REVIEW QUEUE</p><h2>지난 취약 항목을 다음 연습으로</h2><p>‘어려웠던 부분’으로 체크한 항목을 해당 사례와 함께 다시 제시합니다.</p></div></div>${items.length?items.map(r=>`<article class="card review-card"><div class="review-accent"></div><div><span class="tag ${tagClass(r.skill)}">${esc(r.skill)}</span><h3>${esc(r.title)}</h3><p>다음 보완점 · ${esc(r.next)}</p></div><button class="btn outline small" data-open-case="${r.caseId}">복습하기 →</button></article>`).join(''):`<div class="card empty"><strong>복습 큐가 비어 있습니다</strong>연습 기록에서 어려웠던 부분을 선택하면 이곳에 연결됩니다.</div>`}`}
function renderRecords(){const rows=state.cases.map(c=>({c,a:attempt(c.id)})).filter(x=>x.a.answer||x.a.date||x.a.completed);document.querySelector('#records').innerHTML=`<div class="section-head"><div><p class="eyebrow">PRACTICE LOG</p><h2>연습 기록</h2><p>날짜, 완료 여부, 취약 항목과 다음 보완점을 한눈에 확인하세요.</p></div></div><div class="card"><table class="list-table"><thead><tr><th>연습 날짜</th><th>사례</th><th>연습 영역</th><th>상태</th><th>어려웠던 부분</th><th>다음 보완점</th></tr></thead><tbody>${rows.length?rows.sort((x,y)=>(y.a.date||'').localeCompare(x.a.date||'')).map(({c,a})=>`<tr><td>${a.date||'<span class="unknown-chip">미확인</span>'}</td><td><button class="danger-link" style="color:var(--ink);text-align:left" data-open-case="${c.id}">${esc(c.title)}</button></td><td>${esc(c.skill)}</td><td class="${a.completed?'status-done':'status-open'}">${a.completed?'완료':'작성 중'}</td><td>${a.difficult.length?a.difficult.map(x=>`<span class="tag">${esc(x)}</span>`).join(' '):'—'}</td><td>${esc(a.next||'—')}</td></tr>`).join(''):'<tr><td colspan="6" class="empty"><strong>아직 기록이 없습니다</strong>첫 연습을 시작해 보세요.</td></tr>'}</tbody></table></div>`}

function renderAll(){renderDashboard();renderPractice();renderLibrary();renderReview();renderRecords();document.querySelector('#review-count').textContent=reviewItems().length;showView(state.activeView,false)}
function showView(id,save=true){state.activeView=id;document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===id));document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.view===id));const titles={dashboard:['WEEKLY PRACTICE','실무 감각을 쌓는 한 주'],practice:['PDM WORKBENCH','이번 주 연습'],library:['CASE ARCHIVE','사례 보관함'],review:['WEAKNESS TO PRACTICE','복습 큐'],records:['LEARNING LOG','연습 기록']};document.querySelector('#page-kicker').textContent=titles[id][0];document.querySelector('#page-title').textContent=titles[id][1];if(save)persist()}
function openCase(id){state.activeCaseId=id;state.activeView='practice';persist();renderAll();window.scrollTo({top:0,behavior:'smooth'})}
function duplicateCase(id){const src=state.cases.find(c=>c.id===id);if(!src)return;const copy={...JSON.parse(JSON.stringify(src)),id:'custom-'+Date.now(),week:state.cases.length+1,title:src.title+' · 복사본',createdAt:new Date().toISOString().slice(0,10)};state.cases.push(copy);state.activeCaseId=copy.id;persist('사례가 복제됨');renderAll();toast('사례를 복제했습니다')}
function wirePractice(){const c=currentCase();document.querySelector('#practice-answer')?.addEventListener('input',e=>{const a=attempt(c.id);a.answer=e.target.value;a.updatedAt=new Date().toISOString();state.attempts[c.id]=a;document.querySelector('#char-count').textContent=e.target.value.length;persist()});document.querySelector('#case-search')?.addEventListener('input',e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('.case-list-item').forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(q))});document.querySelector('#reveal-answer')?.addEventListener('click',()=>{const a=attempt(c.id);a.revealed=!a.revealed;state.attempts[c.id]=a;persist();renderPractice()});document.querySelector('#save-attempt')?.addEventListener('click',()=>{const a=attempt(c.id);a.answer=document.querySelector('#practice-answer').value;a.date=document.querySelector('#practice-date').value;a.completed=document.querySelector('#practice-completed').value==='true';a.difficult=[...document.querySelectorAll('.check-chip input:checked')].map(x=>x.value);a.next=document.querySelector('#next-note').value.trim();a.updatedAt=new Date().toISOString();state.attempts[c.id]=a;persist('연습 기록 저장됨');renderAll();toast(a.completed?'연습을 완료했습니다':'작성 중으로 저장했습니다')})}

document.addEventListener('click',e=>{const nav=e.target.closest('[data-view]');if(nav)showView(nav.dataset.view);const open=e.target.closest('[data-open-case]');if(open)openCase(open.dataset.openCase);const select=e.target.closest('[data-select-case]');if(select)openCase(select.dataset.selectCase);const dup=e.target.closest('[data-duplicate]');if(dup)duplicateCase(dup.dataset.duplicate);if(e.target.closest('[data-add-case]')||e.target.closest('#add-case-side'))document.querySelector('#case-dialog').showModal();const del=e.target.closest('[data-delete]');if(del&&confirm('이 사용자 사례를 삭제할까요? 연습 기록도 함께 삭제됩니다.')){state.cases=state.cases.filter(c=>c.id!==del.dataset.delete);delete state.attempts[del.dataset.delete];state.activeCaseId=state.cases[0]?.id;persist();renderAll();toast('사례를 삭제했습니다')}});
document.querySelector('#case-form').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),v=n=>String(f.get(n)||'').trim();const c={id:'custom-'+Date.now(),week:state.cases.length+1,title:v('title'),skill:v('skill'),stage:v('stage'),region:v('region'),theme:v('theme'),brief:v('brief'),stakeholders:v('stakeholders')?v('stakeholders').split(',').map(x=>x.trim()).filter(Boolean):[],confirmed:lines(v('confirmed')),unknowns:lines(v('unknowns')),task:v('task'),answer:v('answer')||'미확인',tips:lines(v('tips')),createdAt:new Date().toISOString().slice(0,10)};state.cases.push(c);state.activeCaseId=c.id;persist('새 사례 저장됨');e.target.reset();document.querySelector('#case-dialog').close();renderAll();showView('practice');toast('새 사례를 추가했습니다')});
document.querySelector('#export-btn').addEventListener('click',()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`koica-pdm-lab-${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(a.href);toast('학습 데이터를 내보냈습니다')});
document.querySelector('#import-input').addEventListener('change',e=>{const file=e.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const imported=JSON.parse(reader.result);if(!Array.isArray(imported.cases))throw new Error();state={...initialState(),...imported};persist('데이터 불러옴');renderAll();toast('학습 데이터를 불러왔습니다')}catch{toast('올바른 백업 파일이 아닙니다')}};reader.readAsText(file);e.target.value=''});
renderAll();
