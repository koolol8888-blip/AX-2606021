const $=(s,c=document)=>c.querySelector(s);const $$=(s,c=document)=>[...c.querySelectorAll(s)];
const form=$('#future-form'),questions=$$('.question'),nav=$('#quiz-nav'),prev=$('.prev'),next=$('.next'),toast=$('.toast');let step=1;

const careerGroups={
  medical:['의사','의료 데이터 연구원','임상 연구자','보건의료 정책 전문가','의료 AI 기획자'],
  health:['물리치료사','작업치료사','임상병리사','방사선사','응급구조사','치과위생사','안경사','병원행정 전문가','의료기기 전문가','헬스케어 서비스 기획자'],
  bio:['제약 연구원','바이오 연구원','임상시험 전문가','품질관리 전문가','의약품 인허가 전문가','식품 연구개발자','바이오 데이터 분석가'],
  tech:['AI 엔지니어','데이터 분석가','소프트웨어 개발자','정보보안 전문가','반도체 엔지니어','드론 시스템 전문가','항공 모빌리티 전문가','IT 서비스 기획자','재난안전 전문가'],
  military:['군 장교','국방 정책 전문가','방위산업 프로젝트 매니저','국방 기술 전문가','안보 분석가','리더십 교육 전문가'],
  people:['사회복지사','상담심리 전문가','청소년 상담사','교육 프로그램 기획자','아동교육 전문가','공공서비스 기획자'],
  business:['브랜드 마케터','금융 전문가','세무 전문가','글로벌 비즈니스 매니저','호텔 서비스 기획자','의료관광 코디네이터','헬스케어 비즈니스 기획자','창업가'],
  creative:['콘텐츠 기획자','시각 디자이너','UX/UI 디자이너','공간 디자이너','문화산업 기획자','뷰티 브랜드 기획자','스포츠과학 전문가','영상 콘텐츠 제작자']
};
const deptCategory={
  '의학과':'medical','데이터의학과':'medical','간호학과':'health','물리치료학과':'health','작업치료학과':'health','병원경영학과':'health','안경광학과':'health','임상병리학과':'health','방사선학과':'health','치위생학과':'health','응급구조학과':'health','의공학과':'health','의료IT공학과':'tech','재활퍼스널트레이닝학과':'health',
  '의약바이오학과':'bio','임상의약바이오학과':'bio','임상의약학과':'bio','제약생명공학과':'bio','식품생명공학과':'bio','의료신소재학과':'bio','인공지능학과':'tech','융합IT학과':'tech','스마트보안학과':'tech','국방반도체공학과':'tech','드론기계학과':'tech','유무인항공학과':'tech','방위산업공학부 방위산업공학전공':'tech','방위산업공학부 재난안전소방학전공':'tech','군사학과':'military','국제군사학과':'military',
  '사회복지학과':'people','심리상담치료학과':'people','아동교육학과':'people','글로벌경영학과':'business','마케팅비즈니스학과':'business','금융학과':'business','세무학과':'business','호텔관광학과':'business','국제의료관광학과':'business','글로벌헬스케어서비스학과':'business','글로벌프론티어학과':'business','K-문화산업학과':'creative','디지털콘텐츠학과':'creative','시각디자인학과':'creative','융합디자인학과':'creative','의료공간디자인학과':'creative','휴먼사이언스학부 글로벌의료뷰티학전공':'creative','휴먼사이언스학부 스포츠의학전공':'creative'
};
const categoryText={
  medical:{identity:'근거와 책임으로 생명의 다음 장면을 설계하는 전문가',core:'복잡한 의료 문제를 정확히 읽고 사람의 삶에 직접적인 변화를 만드는 분야에 마음이 향합니다.',path:'전문지식과 임상적 판단을 함께 키우는 과정이 중요합니다.'},
  health:{identity:'전문성과 공감으로 회복의 과정을 연결하는 전문가',core:'사람의 상태를 세심하게 관찰하고 더 나은 일상으로 돌아가는 과정을 돕는 데 강점이 있습니다.',path:'현장 실습에서 작은 변화를 포착하고 설명하는 연습이 성장의 기반이 됩니다.'},
  bio:{identity:'보이지 않는 가능성을 연구해 새로운 해답을 만드는 탐구자',core:'생명과 물질의 원리를 깊이 파고들어 아직 해결되지 않은 문제에 새로운 근거를 제시하는 미래가 어울립니다.',path:'실험 설계, 데이터 해석, 꾸준한 기록을 연결하는 역량이 중요합니다.'},
  tech:{identity:'기술을 사람의 문제와 연결하는 미래 설계자',core:'새로운 기술 자체보다 그것이 어떤 문제를 풀고 누구의 삶을 바꾸는지에 관심을 두는 유형입니다.',path:'작게 구현하고 검증하며 개선하는 프로젝트 경험이 큰 자산이 됩니다.'},
  military:{identity:'판단과 책임으로 현장을 이끄는 전략적 리더',core:'예측하기 어려운 상황에서 우선순위를 세우고 공동의 목표를 향해 사람을 이끄는 잠재력이 있습니다.',path:'체력, 소통, 상황판단과 공공적 책임감을 균형 있게 성장시키는 것이 핵심입니다.'},
  people:{identity:'사람의 이야기를 듣고 변화의 계기를 만드는 동행자',core:'정답을 먼저 제시하기보다 상대의 맥락을 이해하고 스스로 변화할 힘을 찾도록 돕는 미래에 가깝습니다.',path:'경청과 기록, 프로그램 설계, 현장 경험을 차근차근 쌓아보세요.'},
  business:{identity:'사람과 시장의 흐름을 읽어 기회를 만드는 기획자',core:'서로 다른 요구를 연결하고 가치가 이동하는 흐름을 발견해 실행 가능한 계획으로 바꾸는 데 흥미가 있습니다.',path:'데이터와 고객 경험을 함께 읽는 프로젝트가 진로의 폭을 넓혀 줍니다.'},
  creative:{identity:'관점과 감각으로 새로운 경험을 만드는 크리에이터',core:'익숙한 것을 다르게 보고 사람에게 오래 남을 메시지와 경험으로 표현하는 미래가 어울립니다.',path:'관찰, 시도, 피드백을 반복하며 자신만의 포트폴리오를 쌓는 과정이 중요합니다.'}
};
const styleText={people:{heading:'대화 속에서 단서를 찾고 관계를 움직입니다.',body:'당신은 혼자 완성한 답보다 여러 사람의 관점을 모아 더 나은 답을 만드는 편입니다. 상대의 말 뒤에 있는 필요를 읽고, 전문적인 내용을 이해하기 쉬운 언어로 전달하는 능력이 미래의 핵심 경쟁력이 됩니다.',tag:'공감형 협업'},analysis:{heading:'근거를 모으고 패턴을 읽어 정확한 답에 가까워집니다.',body:'직관만으로 결정하기보다 자료를 비교하고 원인을 구조화할 때 자신감이 생깁니다. 10년 후에는 복잡한 정보를 판단 가능한 근거로 바꾸고, 중요한 결정을 돕는 역할에서 강점을 발휘할 가능성이 큽니다.',tag:'분석적 사고'},create:{heading:'아직 없는 것을 상상하고 직접 형태로 만듭니다.',body:'정해진 방식에 맞추기보다 새로운 조합과 표현을 시도할 때 에너지가 올라갑니다. 아이디어를 실제 결과물로 구현하고 피드백을 통해 개선하는 힘이 당신의 전문성을 차별화할 것입니다.',tag:'창의적 구현'},action:{heading:'현장에서 빠르게 판단하고 실행하며 배웁니다.',body:'오래 고민하는 것보다 직접 움직여 상황을 파악하고 해결하는 과정에서 강점을 보입니다. 변화가 빠른 현장에서 침착하게 우선순위를 정하고 팀의 실행력을 높이는 역할이 잘 맞습니다.',tag:'현장 실행력'}};
const valueText={impact:{phrase:'누군가의 삶에 실제 변화를 남기는 것',tag:'사회적 영향'},growth:{phrase:'새로운 지식과 역할로 계속 확장되는 것',tag:'지속 성장'},stability:{phrase:'오래 신뢰받는 전문성을 꾸준히 발휘하는 것',tag:'전문적 신뢰'},freedom:{phrase:'자신의 관점으로 방향을 정하고 주도하는 것',tag:'자기주도'}};
const sceneText={care:{place:'사람의 목소리와 표정이 가까이 있는 현장',detail:'상대의 상태를 살피고 전문적인 판단을 따뜻한 소통으로 연결하는 하루'},lab:{place:'데이터와 실험, 기술이 새로운 가능성을 만드는 환경',detail:'가설을 세우고 검증하며 아직 없던 해결책을 구체화하는 하루'},field:{place:'예측하기 어려운 상황이 계속 움직이는 역동적인 현장',detail:'팀과 빠르게 판단하고 책임 있게 실행하며 변화를 만드는 하루'},global:{place:'다양한 문화와 산업, 사람을 연결하는 넓은 무대',detail:'새로운 흐름을 읽고 여러 이해관계자를 연결해 가치를 만드는 하루'}};

function category(){return deptCategory[$('#department').value]||'business'}
function showToast(msg){toast.textContent=msg;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1800)}
function updateProgress(){const shown=Math.min(step,5);$('#progress-label').textContent=String(shown).padStart(2,'0')+' / 05';$('#progress-bar').style.width=(shown*20)+'%';prev.disabled=step===1;nav.style.display=step===6?'none':'flex'}
function showStep(n){questions.forEach(q=>q.classList.toggle('active',+q.dataset.step===n));step=n;updateProgress();if(n===6)buildResult();$('#quiz').scrollIntoView({behavior:'smooth',block:'start'})}
function validStep(){if(step===1&&!$('#student-name').value.trim()){showToast('이름을 입력해 주세요.');$('#student-name').focus();return false}if(step===2&&(!$('#department').value||!$('#future-job').value.trim())){showToast('관심 학과와 희망 진로를 입력해 주세요.');return false}if(step>=3&&step<=5&&!$(`input[name="${step===3?'style':step===4?'value':'scene'}"]:checked`)){showToast('가장 가까운 답변 하나를 선택해 주세요.');return false}return true}
next.addEventListener('click',()=>{if(validStep())showStep(step+1)});prev.addEventListener('click',()=>showStep(Math.max(1,step-1)));
$('#department').addEventListener('change',()=>{const jobs=careerGroups[category()];$('#career-list').innerHTML=jobs.map(j=>`<option value="${j}">`).join('');$('#career-suggestions').innerHTML=jobs.slice(0,6).map(j=>`<button type="button">${j}</button>`).join('');$$('#career-suggestions button').forEach(b=>b.addEventListener('click',()=>{$('#future-job').value=b.textContent}))});
$$('.choice-grid input,.scene-grid input').forEach(el=>el.addEventListener('change',()=>setTimeout(()=>{if(step<5)showStep(step+1)},220)));
form.addEventListener('submit',e=>e.preventDefault());
$('.restart').addEventListener('click',()=>{form.reset();$('#career-suggestions').innerHTML='<p>학과를 선택하면 관련 진로가 표시됩니다.</p>';showStep(1)});

function buildResult(){const name=$('#student-name').value.trim(),dept=$('#department').value,job=$('#future-job').value.trim(),cat=category(),c=categoryText[cat],style=styleText[$('input[name="style"]:checked').value],value=valueText[$('input[name="value"]:checked').value],scene=sceneText[$('input[name="scene"]:checked').value];
  $('#result-name').textContent=name;$('#result-title').textContent=c.identity;$('#mini-name').textContent=name;$('#mini-dept').textContent=dept;$('#mini-job').textContent=job;$('#result-code').textContent=`${cat.toUpperCase()} / ${style.tag.split(' ')[0]}`;
  $('#core-heading').textContent=`${name}님은 ${value.phrase}을 중요하게 여기는 사람입니다.`;$('#core-text').textContent=`${c.core} 특히 ${style.body.split('.')[0]}는 점이 ${dept}에서 쌓을 전문성과 만났을 때 뚜렷한 강점이 됩니다. 당신에게 직업은 단순히 역할을 수행하는 일이 아니라, ${value.phrase}을 자기 방식으로 증명해 가는 과정에 가깝습니다.`;
  $('#work-heading').textContent=style.heading;$('#work-text').textContent=`${style.body} ${c.path} 처음부터 완벽한 진로를 결정하려 하기보다, 수업과 실습에서 어떤 과제에 몰입하는지 기록하면 ${job}이라는 목표를 더 구체적인 역량으로 바꿀 수 있습니다.`;
  $('#future-scene-text').textContent=`2036년의 당신은 ${scene.place}에서 ${job}(으)로 일하고 있습니다. 하루는 ${scene.detail}에 가깝습니다. 동료들은 당신을 ‘${style.tag}을 바탕으로 믿을 수 있는 방향을 제시하는 사람’으로 기억합니다. 예상치 못한 문제 앞에서도 ${value.tag}이라는 기준을 놓치지 않고, 배운 지식을 실제 변화로 연결합니다.`;
  const keys=[style.tag,value.tag,dept.replace('학과',''),cat==='creative'?'감각적 표현':cat==='tech'?'문제 해결':cat==='health'?'세심한 관찰':cat==='military'?'책임감':'전문성','협업과 소통'];$('#keyword-list').innerHTML=keys.map(k=>`<span>${k}</span>`).join('');
  const paths=[job,...careerGroups[cat].filter(x=>x!==job).slice(0,3)];$('#related-paths').innerHTML=paths.map((p,i)=>`<span>${String(i+1).padStart(2,'0')} ${p}</span>`).join('');
  $('#next-action-text').textContent=`${dept}의 교육과정에서 ${style.tag}을 발휘할 수 있는 수업과 실습을 찾아보세요. 그다음 ${job}에게 필요한 역량 세 가지를 적고, 캠퍼스 투어나 상담에서 실제 재학생에게 질문해 보는 것이 좋은 첫걸음입니다.`;
  const sig=$$('#color-signature i');const vals=[name.length*11,dept.length*7,job.length*9,style.tag.length*13,value.tag.length*10];sig.forEach((el,i)=>el.style.setProperty('--h',(45+(vals[i]%55))+'%'));
}
updateProgress();
