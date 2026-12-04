const STORAGE_KEY='infinite_dimension_v1_data';
const seedCharacters=[
{id:'ell',name:'컨텐츠의 마왕',subtitle:'KUNTENTSU ELL',tag:'백령룡',summary:'인간과 고룡의 혼혈에서 시작하여 상실의 고룡을 거쳐 현재 백령룡의 모습을 지닌 존재.',profile:'인간과 고룡의 혼혈에서 시작해 상실의 고룡을 거쳐 현재 백령룡의 모습을 지닌 존재다. 과거의 강대한 힘을 스스로 봉인한 은퇴자이며, 독특한 존재적 위치와 과거를 지닌다.',background:'과거의 강대한 힘을 스스로 봉인한 은퇴자다.',abilities:'자료에 구체적인 능력 목록은 제시되어 있지 않다. 세부 능력은 추후 공식 설정을 추가할 수 있다.',relations:'칠대죄와 가까운 관계를 맺고 있다.',image:''},
{id:'dopamine',name:'도파민',subtitle:'DOPAMINE',tag:'향락의 악마',summary:'향락과 관련된 악마적 존재이자 9대죄의 구성과 연결되는 인물.',profile:'향락과 관련된 악마적 존재 및 9대죄의 구성과 연결되는 인물이다. 과거와 현재를 아우르는 다양한 관계와 설정을 지닌다.',background:'일반적인 인간의 기준으로 설명하기 어려운 존재적 특성을 가지고 있다.',abilities:'제공된 자료에는 구체적인 전투 기술이 명시되어 있지 않다.',relations:'스텔라(시트리에)와 계약을 맺었다.',image:''},
{id:'limonice',name:'리몬이스',subtitle:'LIMONICE',tag:'반신반룡',summary:'반신반룡의 특성을 지니며 경계와 관련된 사도적 설정을 보유한다.',profile:'반신반룡의 특성을 지닌 존재로, 경계와 관련된 사도적 설정을 보유한다.',background:'드로잉과 깊은 관계를 맺고 있다.',abilities:'독자적인 능력과 존재적 특성을 지닌다. 구체적인 능력 상세는 추후 추가한다.',relations:'드로잉과 깊은 관계를 맺고 있다.',image:''},
{id:'drawing',name:'드로잉',subtitle:'DRAWING',tag:'슬라임 마녀',summary:'슬라임 마녀의 특성을 지니며 지식과 관련된 사도적 설정을 보유한다.',profile:'슬라임 마녀의 특성을 지닌 존재로, 지식과 관련된 사도적 설정을 보유한다.',background:'리몬이스와 서로 깊은 관계를 맺고 있다.',abilities:'일반적인 생명체와는 구분되는 구조와 특성을 지닌다.',relations:'리몬이스와 깊은 관계를 맺고 있다.',image:''},
{id:'rellua',name:'렐루아',subtitle:'RELLUA',tag:'무장 운용자',summary:'수천만에 달하는 무장을 축소하여 운용하는 전투적 특성을 지닌 주인공.',profile:'다수의 무장과 전투 능력을 활용하는 독특한 전투 방식을 지닌다.',background:'주요 과거 및 성격 정보는 추후 추가한다.',abilities:'수천만에 달하는 무장을 축소하여 운용하는 능력을 특징으로 한다.',relations:'주요 관계 정보는 추후 추가한다.',image:''},
{id:'flavor',name:'곡물쿠키',subtitle:'FLAVOR',tag:'플레버',summary:'자캐 플레버와 연결된 주인공.',profile:'자캐 플레버와 연결된 주인공이다.',background:'대격변 이후 기존의 신체와 자캐의 신체 및 존재적 특성이 연결되는 경험을 겪는다.',abilities:'세부 능력은 추후 공식 설정을 추가한다.',relations:'다른 주인공들과 함께 변화한 현실 속에서 활동한다.',image:''},
{id:'iserehu',name:'이세레후',subtitle:'ISEREHU',tag:'저격수',summary:'게임과 이세계적 요소가 결합된 캐릭터 설정을 기반으로 하는 주인공.',profile:'게임과 이세계적 요소가 결합된 캐릭터 설정을 기반으로 한다.',background:'독자적인 캐릭터 구성과 능력 구조를 보유한다.',abilities:'저격을 중심으로 한 전투 특성을 지닌다.',relations:'주요 관계 정보는 추후 추가한다.',image:''},
{id:'kartit',name:'카르팃',subtitle:'KARTIT',tag:'타제국의 공주',summary:'타제국의 공주라는 캐릭터 설정을 기반으로 하는 주인공.',profile:'타제국의 공주라는 캐릭터 설정을 기반으로 한다.',background:'주요 과거 및 성격 정보는 추후 추가한다.',abilities:'강력한 신체 능력과 다양한 무기를 다루는 웨폰 마스터적 특성을 지닌다.',relations:'주요 관계 정보는 추후 추가한다.',image:''},
{id:'seven-sins',name:'칠대죄',subtitle:'SEVEN SINS',tag:'일곱 대죄',summary:'일곱 대죄와 관련된 특성을 지닌 독립적인 존재.',profile:'일곱 대죄와 관련된 특성을 지닌 독립적인 존재다.',background:'컨텐츠 엘과 가까운 관계를 맺고 있다.',abilities:'자동 반격과 풀 카운터 등 독특한 전투 구조를 보유한다.',relations:'컨텐츠의 마왕과 가까운 관계를 맺고 있다.',image:''},
{id:'stella',name:'스텔라',subtitle:'SITRIE',tag:'타락한 수녀',summary:'수녀라는 배경에서 출발해 도파민과 계약을 맺은 시트리에와 연결된 주인공.',profile:'자캐 시트리에와 연결된 주인공이다.',background:'수녀라는 배경에서 출발했으나 신앙과 기도의 반복에 지루함을 느끼고 타락하여 도파민과 계약을 맺었다.',abilities:'도파민의 힘을 활용하면서도 독자적인 능력 운용을 보여준다.',relations:'도파민과 계약을 맺었다.',image:''},
{id:'admin-boundary',name:'경계',subtitle:'BOUNDARY',tag:'경계의 관리자',summary:'무한 차원의 관리자 중 하나. 상세 설정은 추후 공개된다.',profile:'경계의 관리자. 상세 프로필은 추후 공식 설정을 추가한다.',background:'과거와 구원 서사는 추후 추가한다.',abilities:'권능과 능력은 추후 추가한다.',relations:'관계 및 기타 설정은 추후 추가한다.',image:''},
{id:'admin-knowledge',name:'지식',subtitle:'KNOWLEDGE',tag:'지식의 관리자',summary:'무한 차원의 관리자 중 하나. 상세 설정은 추후 공개된다.',profile:'지식의 관리자. 상세 프로필은 추후 공식 설정을 추가한다.',background:'과거와 구원 서사는 추후 추가한다.',abilities:'권능과 능력은 추후 추가한다.',relations:'관계 및 기타 설정은 추후 추가한다.',image:''},
{id:'admin-nothingness',name:'허무',subtitle:'NIHILITY',tag:'허무의 관리자',summary:'무한 차원의 관리자 중 하나. 상세 설정은 추후 공개된다.',profile:'허무의 관리자. 상세 프로필은 추후 공식 설정을 추가한다.',background:'과거와 구원 서사는 추후 추가한다.',abilities:'권능과 능력은 추후 추가한다.',relations:'관계 및 기타 설정은 추후 추가한다.',image:''},
{id:'admin-abyss',name:'심연',subtitle:'ABYSS',tag:'심연의 관리자',summary:'무한 차원의 관리자 중 하나. 상세 설정은 추후 공개된다.',profile:'심연의 관리자. 상세 프로필은 추후 공식 설정을 추가한다.',background:'과거와 구원 서사는 추후 추가한다.',abilities:'권능과 능력은 추후 추가한다.',relations:'관계 및 기타 설정은 추후 추가한다.',image:''},
{id:'admin-void',name:'공허',subtitle:'VOID',tag:'공허의 관리자',summary:'무한 차원의 관리자 중 하나. 상세 설정은 추후 공개된다.',profile:'공허의 관리자. 상세 프로필은 추후 공식 설정을 추가한다.',background:'과거와 구원 서사는 추후 추가한다.',abilities:'권능과 능력은 추후 추가한다.',relations:'관계 및 기타 설정은 추후 추가한다.',image:''},
{id:'admin-loss',name:'상실',subtitle:'LOSS',tag:'상실의 관리자',summary:'무한 차원의 관리자 중 하나. 상세 설정은 추후 공개된다.',profile:'상실의 관리자. 상세 프로필은 추후 공식 설정을 추가한다.',background:'과거와 구원 서사는 추후 추가한다.',abilities:'권능과 능력은 추후 추가한다.',relations:'관계 및 기타 설정은 추후 추가한다.',image:''}
];
const seedWorld=[
{id:'infinite',title:'무한 차원의 정의',category:'우주 구조',content:'무한 차원이란 단순히 수많은 우주나 세계가 모여 있는 공간이 아니다. 세계, 우주, 은하, 행성, 시간선 등의 모든 개념을 포함하며, 그 바깥과 내부에 또 다른 차원과 세계가 끝없이 존재하는 초월적인 총체이다.\n\n그 안에는 서로 다른 법칙과 질서, 역사, 생명체, 문명, 개념을 지닌 수많은 세계가 존재한다.'},
{id:'structure',title:'무한 차원의 구조',category:'우주 구조',content:'무한 차원은 모든 구조와 영역을 포괄하는 최상위의 거대한 범위다.\n\n세계는 독립적인 법칙과 역사, 존재 및 질서를 지닌 영역이다. 멀티버스는 서로 다른 세계와 우주, 가능성 등이 복합적으로 연결되거나 분리되어 구성된 영역이다. 차원은 공간적 규모뿐 아니라 존재의 형태와 법칙, 인식의 범위 등이 서로 다른 영역을 의미한다.\n\n우주는 물리적 공간과 시간, 물질 및 에너지 등이 구성되는 거대한 단위이며, 은하와 행성은 그 안의 천문학적 구조다.'},
{id:'causality',title:'시간선과 인과율',category:'시간 구조',content:'시간선은 주로 행성 및 그에 연관된 세계의 역사와 사건을 기준으로 분기한다. 하나의 사건, 선택, 변수 또는 인과관계의 변화에 따라 기존의 역사에서 새로운 시간선이 파생될 수 있다.\n\n동일한 세계와 인물, 사건을 공유하면서도 서로 다른 결과를 지닌 시간선들이 형성될 수 있다.'},
{id:'variety',title:'세계의 다양성',category:'세계 구조',content:'무한 차원에는 마법과 초능력이 존재하는 세계, 신화와 종교가 현실이 된 세계, 기계와 과학이 극단적으로 발전한 세계, 생명체가 존재하지 않는 세계, 시간과 공간의 개념이 정상적으로 적용되지 않는 세계 등 다양한 형태의 영역이 존재한다.\n\n각 세계는 자신만의 규칙과 질서를 유지하며, 그 규칙은 다른 세계의 존재에게 반드시 동일하게 적용되는 것은 아니다.'},
{id:'limits',title:'무한 차원의 규모와 한계',category:'세계 구조',content:'무한 차원은 일반적인 측정이나 수치로 그 규모를 표현할 수 없다. 그 안에 존재하는 세계와 차원, 우주 및 시간선은 셀 수 없을 정도로 방대하다.\n\n거대한 규모를 지닌 존재라 하더라도 그것이 곧 모든 영역에 대한 지배권이나 절대적인 권능을 의미하지는 않는다. 크기와 존재 규모, 권능, 영향력은 서로 별개의 개념이다.'},
{id:'character-world',title:'캐릭터 세계관',category:'세계 구조',content:'캐릭터 세계관은 무한 차원 내부에 존재하는 다양한 세계 중 특정한 인물과 이야기, 설정 및 창작적 요소를 중심으로 구성되거나 형성된 세계를 의미한다.\n\n그 내부에는 독립적인 역사와 사회, 문명, 법칙, 인과관계, 생명체 및 사건들이 존재한다. 캐릭터 세계관은 단순한 이야기의 배경이 아니라 하나의 현실로 구성될 수 있다.'},
{id:'world-elements',title:'캐릭터 세계관의 구성',category:'세계 구조',content:'캐릭터 세계관은 캐릭터, 역사, 문명, 법칙, 환경, 사건, 관계 등의 요소를 포함한다. 이러한 요소들은 서로 영향을 주고받으며 세계의 현실성을 형성한다.'},
{id:'world-timelines',title:'캐릭터 세계관 내부의 시간선',category:'시간 구조',content:'캐릭터 세계관 내부에서도 행성 단위의 시간선 분기가 발생할 수 있다. 사건과 선택, 변수 및 인과관계의 변화에 따라 새로운 역사와 결과가 형성된다.\n\n동일한 캐릭터와 세계를 기반으로 하더라도 서로 다른 사건과 결말을 가진 여러 시간선이 존재할 수 있다.'},
{id:'world-types',title:'캐릭터 세계관의 유형',category:'세계 구조',content:'판타지 세계관, 현대 세계관, 현대 판타지 세계관, SF 세계관, 종말 세계관, 초월적 세계관 등 다양한 형태가 존재한다. 하나의 세계관이 여러 유형을 동시에 포함할 수도 있다.'},
{id:'independence',title:'세계와 캐릭터의 독립성',category:'핵심 원칙',content:'캐릭터 세계관은 특정 캐릭터가 존재한다는 이유만으로 그 캐릭터에게 세계 전체의 권한이 부여되는 구조가 아니다.\n\n캐릭터와 세계는 서로 연결되어 있을 수 있지만, 세계의 법칙과 역사, 인과관계는 개별 캐릭터의 존재와 별개로 유지될 수도 있다. 세계 자체의 구조와 캐릭터의 능력 및 권능은 서로 구분되는 요소다.'}
];
const CONFIG_KEY='infinite_dimension_v1_supabase_config';
let data=loadData(), selectedCharacter=data.characters[0]?.id||null, selectedWorld=data.world[0]?.id||null;
let supabaseClient=null, currentUser=null, isAdmin=false, remoteMode=false;
function clone(x){return JSON.parse(JSON.stringify(x))}
const CHARACTER_PORTRAITS={
  rellua:'assets/characters/rellua.webp',
  iserehu:'assets/characters/iserehu.webp',
  'seven-sins':'assets/characters/seven-sins.webp',
  flavor:'assets/characters/flavor.webp',
  stella:'assets/characters/stella.webp'
};
function applyCharacterPortraits(characters){
  for(const [id,image] of Object.entries(CHARACTER_PORTRAITS)){
    let character=characters.find(item=>item.id===id);
    if(!character){
      const seed=seedCharacters.find(item=>item.id===id);
      if(seed){character=clone(seed);characters.push(character);}
    }
    if(character)character.image=image;
  }
  return characters;
}
function mergeSeedRecords(records,seeds){const list=Array.isArray(records)?records:[];const ids=new Set(list.map(x=>String(x.id)));return [...list,...seeds.filter(x=>!ids.has(String(x.id))).map(clone)]}
function loadData(){try{const d=JSON.parse(localStorage.getItem(STORAGE_KEY));if(d&&Array.isArray(d.characters)&&Array.isArray(d.world)){d.characters=applyCharacterPortraits(mergeSeedRecords(d.characters,seedCharacters));d.world=mergeSeedRecords(d.world,seedWorld);return d}}catch(e){}return {characters:applyCharacterPortraits(clone(seedCharacters)),world:clone(seedWorld)}}
function setStatus(message){const el=document.getElementById('dataStatus');if(el)el.textContent=message}
function getConfig(){try{return JSON.parse(localStorage.getItem(CONFIG_KEY)||'{}')}catch(e){return {}}}
function createSupabaseClient(){const cfg=getConfig();if(!cfg.url||!cfg.key||!window.supabase?.createClient){supabaseClient=null;return null}try{supabaseClient=window.supabase.createClient(cfg.url.trim(),cfg.key.trim());return supabaseClient}catch(e){supabaseClient=null;setStatus('연결 설정 오류: '+e.message);return null}}
function saveLocalData(){localStorage.setItem(STORAGE_KEY,JSON.stringify(data))}
function friendlyError(e){const msg=e?.message||String(e);if(/row-level security|permission denied/i.test(msg))return msg+' · admin_users 등록과 RLS 정책을 확인하세요.';if(/relation .* does not exist|could not find the table/i.test(msg))return msg+' · SQL Editor에서 supabase-schema.sql을 먼저 실행하세요.';return msg}
async function persistAllData(){const chars=data.characters.map(({id,name,subtitle,tag,summary,profile,background,abilities,relations,image})=>({id,name,subtitle,tag,summary,profile,background,abilities,relations,image,updated_at:new Date().toISOString()}));const worlds=data.world.map(({id,title,category,content})=>({id,title,category,content,updated_at:new Date().toISOString()}));const [c,w]=await Promise.all([supabaseClient.from('characters').upsert(chars),supabaseClient.from('world_documents').upsert(worlds)]);if(c.error)throw c.error;if(w.error)throw w.error}
async function saveData(){saveLocalData();renderAll();if(remoteMode){if(!isAdmin){setStatus('로컬에만 저장됨: Supabase 관리자 로그인이 필요합니다.');return false}try{await persistAllData();setStatus('저장 완료: 로컬 및 Supabase 서버에 반영했습니다.');return true}catch(e){setStatus('서버 저장 실패: '+friendlyError(e));alert('서버 저장 실패: '+friendlyError(e));return false}}setStatus('로컬 브라우저에 저장했습니다. Supabase 연결 후 서버에 공유할 수 있습니다.');return true}
async function loadRemoteData(){
const [c,w]=await Promise.all([supabaseClient.from('characters').select('*').order('name'),supabaseClient.from('world_documents').select('*').order('title')]);
if(c.error)throw c.error;if(w.error)throw w.error;
if(c.data?.length||w.data?.length){
  const remoteCharacters=c.data||[];
  const requestedIds=new Set(remoteCharacters.map(x=>x.id));
  const requestedAdditions=seedCharacters.filter(x=>['drawing','kartit','rellua','iserehu','seven-sins','flavor','stella'].includes(x.id)&&!requestedIds.has(x.id));
  data={characters:applyCharacterPortraits(mergeSeedRecords(remoteCharacters,seedCharacters)),world:mergeSeedRecords(w.data||[],seedWorld)};
  saveLocalData();selectedCharacter=data.characters[0]?.id||null;selectedWorld=data.world[0]?.id||null;renderAll();
}
remoteMode=true;setStatus(`Supabase 읽기 완료 · 캐릭터 ${data.characters.length}명 / 세계관 ${data.world.length}개`)
}
async function refreshAuthState(){if(!supabaseClient){currentUser=null;isAdmin=false;const a=document.getElementById('authState');if(a)a.textContent='Supabase 미연결';return}const {data:sd}=await supabaseClient.auth.getSession();currentUser=sd.session?.user||null;isAdmin=false;if(currentUser){const {data:row,error}=await supabaseClient.from('admin_users').select('user_id').eq('user_id',currentUser.id).maybeSingle();isAdmin=!!row&&!error}const a=document.getElementById('authState');if(a)a.textContent=currentUser?(isAdmin?`관리자 로그인: ${currentUser.email}`:`관리자 권한 없음: ${currentUser.email}`):'로그아웃 상태'}
async function connectAndLoad(){createSupabaseClient();if(!supabaseClient){setStatus('Supabase JS 라이브러리 또는 연결 설정을 확인하세요.');return}try{const {error}=await supabaseClient.from('characters').select('id').limit(1);if(error)throw error;remoteMode=true;await refreshAuthState();await loadRemoteData();setStatus('Supabase 연결 성공 · 공개 데이터 읽기 가능')}catch(e){setStatus('연결 실패: '+friendlyError(e));alert('Supabase 연결 실패: '+friendlyError(e))}}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function art(c,cls=''){
const portraitMap={
  ell:'assets/characters/content-ell.webp','컨텐츠의 마왕':'assets/characters/content-ell.webp','KUNTENTSU ELL':'assets/characters/content-ell.webp',
  dopamine:'assets/characters/dopamine.webp','도파민':'assets/characters/dopamine.webp','DOPAMINE':'assets/characters/dopamine.webp',
  limonice:'assets/characters/limonice.webp','리몬이스':'assets/characters/limonice.webp','LIMONICE':'assets/characters/limonice.webp',
  drawing:'assets/characters/drawing.webp','드로잉':'assets/characters/drawing.webp','DRAWING':'assets/characters/drawing.webp',
  kartit:'assets/characters/kartit.webp','카르팃':'assets/characters/kartit.webp','KARTIT':'assets/characters/kartit.webp'
};
const keys=[c.id,c.name,c.subtitle].filter(Boolean).map(v=>String(v).trim());
const image=CHARACTER_PORTRAITS[c.id]||keys.map(k=>portraitMap[k]).find(Boolean)||c.image;
if(!image)return `<div class="${cls}"><span class="placeholder">✧</span></div>`;
return `<div class="${cls}"><img src="${esc(image)}" alt="${esc(c.name)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.parentElement.classList.add('image-missing');this.remove()"></div>`;
}
function card(c){return `<article class="character-card" data-character="${esc(c.id)}">${art(c,'character-art')}<div class="character-info"><small>${esc(c.subtitle||'CHARACTER')}</small><h3>${esc(c.name)}</h3><p>${esc(c.tag||c.summary||'')}</p></div></article>`}
function renderCards(){const grid=document.getElementById('characterGrid'),adminGrid=document.getElementById('administratorGrid'),featured=document.getElementById('featuredCharacters');if(!grid)return;const q=(document.getElementById('characterSearch')?.value||'').trim().toLowerCase();const matches=c=>[c.name,c.subtitle,c.tag,c.summary].filter(Boolean).join(' ').toLowerCase().includes(q);const isAdministrator=c=>String(c.id).startsWith('admin-');const characters=data.characters.filter(c=>!isAdministrator(c)&&matches(c));const administrators=data.characters.filter(c=>isAdministrator(c)&&matches(c));grid.innerHTML=characters.map(card).join('')||'<p class="muted">검색 결과가 없습니다.</p>';if(adminGrid)adminGrid.innerHTML=administrators.map(card).join('')||'<p class="muted">검색 결과가 없습니다.</p>';if(featured)featured.innerHTML=data.characters.filter(c=>!isAdministrator(c)).slice(0,5).map(card).join('');const count=document.getElementById('characterCount');if(count)count.textContent=`/ ${data.characters.filter(c=>!isAdministrator(c)).length}`;const adminCount=document.getElementById('administratorCount');if(adminCount)adminCount.textContent=`/ ${data.characters.filter(isAdministrator).length}`;}
function showCharacter(id){const c=data.characters.find(x=>x.id===id);if(!c)return;selectedCharacter=id;document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));document.getElementById('characterDetail').classList.add('active');document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.dataset.nav==='characters'));document.getElementById('characterDetailContent').innerHTML=`<div class="detail-hero">${art(c,'detail-art')}<div class="detail-copy"><div class="section-kicker">CHARACTER FILE / ${String(data.characters.indexOf(c)+1).padStart(3,'0')}</div><div class="subtitle">${esc(c.subtitle)}</div><h1>${esc(c.name)}</h1><span class="detail-tag">${esc(c.tag)}</span><p>${esc(c.summary)}</p></div></div><div class="detail-sections"><section class="detail-box"><h3>01 / PROFILE</h3><p>${esc(c.profile)}</p></section><section class="detail-box"><h3>02 / BACKGROUND</h3><p>${esc(c.background)}</p></section><section class="detail-box"><h3>03 / ABILITIES</h3><p>${esc(c.abilities)}</p></section><section class="detail-box"><h3>04 / RELATIONS & NOTES</h3><p>${esc(c.relations)}</p></section></div>`;history.replaceState(null,'',`#character/${encodeURIComponent(id)}`);window.scrollTo(0,0)}
function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));const page=document.getElementById(id);if(page)page.classList.add('active');document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.dataset.nav===id));document.getElementById('mainNav').classList.remove('open');window.scrollTo(0,0);if(id==='admin')renderAdmin()}
function route(){const hash=location.hash.slice(1)||'home';if(hash.startsWith('character/'))showCharacter(decodeURIComponent(hash.split('/')[1]));else showPage(['home','characters','world','about','admin'].includes(hash)?hash:'home')}
function renderAdmin(){const list=document.getElementById('adminCharacterList');if(!list)return;list.innerHTML=data.characters.map(c=>`<button class="${c.id===selectedCharacter?'selected':''}" data-edit-char="${esc(c.id)}">${esc(c.name)}</button>`).join('');list.querySelectorAll('[data-edit-char]').forEach(b=>b.onclick=()=>selectCharacter(b.dataset.editChar));if(selectedCharacter&&data.characters.some(c=>c.id===selectedCharacter))fillCharacterForm(selectedCharacter);renderWorldEditors()}
function fillCharacterForm(id){const c=data.characters.find(x=>x.id===id);if(!c)return;selectedCharacter=id;const f=document.getElementById('characterForm');Object.keys(c).forEach(k=>{if(f.elements[k])f.elements[k].value=c[k]||''});document.querySelectorAll('[data-edit-char]').forEach(b=>b.classList.toggle('selected',b.dataset.editChar===id))}
function selectCharacter(id){fillCharacterForm(id)}
function renderWorldEditors(){const box=document.getElementById('worldEditorList');box.innerHTML=data.world.map(w=>`<button data-edit-world="${esc(w.id)}"><b>${esc(w.title)}</b><br><small>${esc(w.category||'문서')}</small></button>`).join('');box.querySelectorAll('[data-edit-world]').forEach(b=>b.onclick=()=>{const w=data.world.find(x=>x.id===b.dataset.editWorld);selectedWorld=w.id;const f=document.getElementById('worldForm');f.elements.title.value=w.title;f.elements.category.value=w.category||'';f.elements.content.value=w.content})}
function renderWorldDocuments(){const box=document.getElementById('worldDocuments');if(!box)return;box.innerHTML=data.world.map((w,i)=>`<article class="world-card world-document"><span class="number">${String(i+1).padStart(2,'0')} / ${esc(w.category||'DOCUMENT')}</span><h3>${esc(w.title)}</h3><p>${esc(w.content||'').replace(/\n/g,'<br>')}</p></article>`).join('')||'<p class="muted">등록된 세계관 문서가 없습니다.</p>'}
function renderAll(){renderCards();renderWorldDocuments();if(document.getElementById('admin')?.classList.contains('active'))renderAdmin()}
document.getElementById('characterSearch')?.addEventListener('input',renderCards);
document.getElementById('backCharacters').onclick=()=>{location.hash='#characters'};
document.getElementById('mobileMenu').onclick=()=>document.getElementById('mainNav').classList.toggle('open');

document.getElementById('supabaseConfigForm').onsubmit=e=>{e.preventDefault();const f=e.currentTarget;localStorage.setItem(CONFIG_KEY,JSON.stringify({url:f.elements.url.value.trim(),key:f.elements.key.value.trim()}));createSupabaseClient();setStatus('연결 설정을 이 브라우저에 저장했습니다. 연결 테스트를 눌러 확인하세요.');refreshAuthState()};
document.getElementById('connectSupabase').onclick=connectAndLoad;
document.getElementById('adminLoginForm').onsubmit=async e=>{e.preventDefault();if(!supabaseClient){alert('먼저 Supabase URL과 anon/publishable 키를 저장하고 연결 테스트를 해 줘.');return}const f=e.currentTarget;const {error}=await supabaseClient.auth.signInWithPassword({email:f.elements.email.value.trim(),password:f.elements.password.value});if(error){setStatus('로그인 실패: '+friendlyError(error));alert('로그인 실패: '+friendlyError(error));return}await refreshAuthState();if(!isAdmin){await supabaseClient.auth.signOut();await refreshAuthState();alert('이 계정은 관리자 권한이 없습니다. admin_users 등록을 확인하세요.');return}setStatus('관리자 인증 완료. 콘텐츠를 서버에 저장할 수 있습니다.')};
document.getElementById('adminLogout').onclick=async()=>{if(supabaseClient)await supabaseClient.auth.signOut();await refreshAuthState();setStatus('로그아웃했습니다.')};
document.getElementById('syncFromSupabase').onclick=connectAndLoad;
document.getElementById('uploadSeedData').onclick=async()=>{if(!supabaseClient){alert('먼저 Supabase에 연결해 줘.');return}await refreshAuthState();if(!isAdmin){alert('초기 자료 등록은 관리자 로그인 후 가능합니다.');return}if(!confirm('현재 화면의 캐릭터와 세계관 초기 자료를 Supabase에 등록할까? 같은 ID의 서버 자료는 업데이트됩니다.'))return;try{await persistAllData();await loadRemoteData();setStatus('초기 자료를 Supabase에 등록했습니다.')}catch(e){setStatus('등록 실패: '+friendlyError(e));alert(friendlyError(e))}};
document.getElementById('mainNav')?.addEventListener('click',e=>{const link=e.target.closest('a[data-nav]');if(!link)return;e.preventDefault();const id=link.dataset.nav;if(location.hash!=='#'+id)history.pushState(null,'','#'+id);route()});
window.addEventListener('hashchange',route);window.addEventListener('popstate',route);
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tab,.admin-panel').forEach(x=>x.classList.remove('active'));t.classList.add('active');document.getElementById(t.dataset.tab).classList.add('active')});
document.getElementById('addCharacter').onclick=()=>{if(remoteMode&&!isAdmin){alert('Supabase 관리자 로그인 후 이용할 수 있어.');return}const id='new-'+Date.now();data.characters.push({id,name:'새 캐릭터',subtitle:'NEW CHARACTER',tag:'설정 입력 필요',summary:'소개를 입력하세요.',profile:'',background:'',abilities:'',relations:'',image:''});selectedCharacter=id;saveData();fillCharacterForm(id)};
document.getElementById('characterForm').onsubmit=async e=>{e.preventDefault();const f=e.currentTarget,c=data.characters.find(x=>x.id===selectedCharacter);if(!c)return;if(remoteMode&&!isAdmin){alert('Supabase 관리자 로그인 후 이용할 수 있어.');return}['name','subtitle','tag','image','summary','profile','background','abilities','relations'].forEach(k=>c[k]=f.elements[k].value.trim());await saveData();alert('캐릭터 설정 저장을 처리했어.')};
document.getElementById('deleteCharacter').onclick=async()=>{if(remoteMode&&!isAdmin){alert('Supabase 관리자 로그인 후 이용할 수 있어.');return}if(!selectedCharacter||!confirm('이 캐릭터를 삭제할까?'))return;const deletedId=selectedCharacter;data.characters=data.characters.filter(c=>c.id!==selectedCharacter);if(remoteMode&&isAdmin){const {error}=await supabaseClient.from('characters').delete().eq('id',deletedId);if(error){alert('서버 삭제 실패: '+friendlyError(error));return}}selectedCharacter=data.characters[0]?.id||null;saveData();renderAdmin()};
document.getElementById('worldForm').onsubmit=async e=>{e.preventDefault();const f=e.currentTarget;if(remoteMode&&!isAdmin){alert('Supabase 관리자 로그인 후 이용할 수 있어.');return}const obj={id:selectedWorld||'world-'+Date.now(),title:f.elements.title.value.trim(),category:f.elements.category.value.trim(),content:f.elements.content.value.trim()};const i=data.world.findIndex(w=>w.id===obj.id);if(i>=0)data.world[i]=obj;else data.world.push(obj);selectedWorld=obj.id;await saveData();alert('세계관 문서 저장을 처리했어.')};
document.getElementById('exportData').onclick=()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='infinite-dimension-backup.json';a.click();URL.revokeObjectURL(url)};
document.getElementById('importData').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{const d=JSON.parse(await file.text());if(!Array.isArray(d.characters)||!Array.isArray(d.world))throw Error('형식이 올바르지 않습니다.');data=d;selectedCharacter=data.characters[0]?.id||null;saveData();alert('백업을 가져왔어.')}catch(err){alert('백업 파일을 읽지 못했어: '+err.message)}e.target.value=''};
document.getElementById('resetData').onclick=()=>{if(!confirm('현재 브라우저의 데이터를 초기 설정으로 되돌릴까?'))return;data={characters:clone(seedCharacters),world:clone(seedWorld)};selectedCharacter=data.characters[0].id;saveData();document.getElementById('dataStatus').textContent='초기 데이터로 복원 완료'};
route();renderCards();
