const traits=[
 ['겁쟁이','이속 +18% · 근접 피해 −12%','무서우면 같이 뛰자.'],
 ['다혈질','피격 후 4초 공격 +40% · 받는 피해 +9%','내가 앞장설게!'],
 ['먹보','하트 회복 +60% · 이속 −6%','간식은 반씩 나눠 먹자.'],
 ['천재','무기 합성 Lv.2 · 최대 체력 −12','이거 둘을 붙여 볼래?'],
 ['관종','적마다 공격 +2% (최대 26%) · 증원 등장','얘들아! 여기 봐!'],
 ['게으름뱅이','멈추면 공격 +38% · 이동 중 −10%','우리 잠깐 구름 보자.'],
 ['사랑꾼','합체 시간 +4초 · 혼자일 때 공격 −5%','네 옆이 제일 든든해.']
]
const essences=[['불꽃','화상 2초'],['서리','일반 적 발 묶기'],['번개','다른 적에 전류'],['바람','밀어내기 + 추가 피해'],['달빛','체력 흡수'],['중력','주변 적 끌어당기기'],['시간','위험 지대에서 잠깐 무적'],['독잉크','받는 피해 증가']]
const modules3=[['추적','표적에 유도탄'],['분열','세 갈래 파편'],['거대화','충격파 발생'],['복제','약한 지연 공격'],['반사','적 탄환 하나 되쏘기'],['가속','무기 재사용 단축'],['축전','궁극기 충전'],['자석','경험치 회수']]
let persona=6,startKit=[0,0],kitTeam=false,kitWeapon=0,kitDraft=[]
function lobbyPick(){
 return '<div class="kitPick">'+btn('성격 · '+traits[persona][0],'pickTemper()')+btn('조립 · '+essences[startKit[0]][0]+' / '+modules3[startKit[1]][0],'workbench(false)')+'</div>'
}
function pickTemper(){
 page('temper','<div class="stamp">이번 모험의 나</div><h2>어떤 마음으로 떠날까?</h2><div class="traitGrid">'+traits.map(([name,desc,line],i)=>btn('<b>'+name+'</b><small>'+desc+'</small><small>“'+line+'”</small>','setTemper('+i+')',i===persona?'yellow':'')).join('')+'</div>'+btn('주사위 굴리기','setTemper(Math.floor(rand(7)))')+btn('돌아가기','prepare()'),'sheet')
}
function setTemper(i){persona=i;prepare()}
function workbench(team,n){
 kitTeam=team;kitWeapon=team?(n??Number(Object.keys(R.arms)[0])):first
 if(!Number.isInteger(kitWeapon))return say('장착 중인 단일 무기가 필요해요.')
 kitDraft=[...(team?R.mods[kitWeapon]||startKit:startKit)];showKit()
}
function showKit(){
 const n=kitWeapon
 const grid=(data,j)=>'<section class="attach">'+data.map(([name],k)=>btn(name,'kitDraft['+j+']='+k+';showKit()',k===kitDraft[j]?'yellow':'')).join('')+'</section>'
 const a=essences[kitDraft[0]],b=modules3[kitDraft[1]]
 page('parts','<div class="stamp">낙서 공방</div><h2>'+a[0]+' '+gear[n][0]+' · '+b[0]+'</h2>'+(kitTeam?'<div class=row>'+Object.keys(R.arms).map(k=>btn(badge(k)+gear[k][0],'workbench(true,'+k+')',+k===n?'yellow':'')).join('')+'</div>':badge(n))+'<h3>속성</h3>'+grid(essences,0)+'<h3>부품</h3>'+grid(modules3,1)+'<p>'+a[1]+' ＋ '+b[1]+'</p><small>명중 시 무기마다 1.35초에 한 번 발동 · 새 무기는 시작 조합을 물려받아요.</small><div class=row>'+btn('취소',kitTeam?'pauseBack()':'prepare()')+btn('조립하기','saveKit()','yellow')+'</div>','sheet tinkering')
}
function pauseBack(){mode='run';pause()}
function saveKit(){
 if(kitTeam){R.mods[kitWeapon]=[...kitDraft];pauseBack()}
 else{startKit=[...kitDraft];prepare()}
}
function initThird(r){
 Object.assign(r,{nature:persona,mods:{},kit:[...startKit],cd3:{},pathLog:[0],stars:0,companion:0,unions:0,unionEnd:-1,unionRank:0,counters:[0,0,0,0],eventDeck:Phaser.Utils.Array.Shuffle([0,1,2,3,4,5,6]),scars:[],traces:[],promiseCount:0})
 if(persona===0)r.speed*=1.18
 if(persona===2)r.speed*=.94
 if(persona===3)r.hp=r.max-=12
}
function conversation(end){chatOpen(end,end&&!!R.trueEnd)}
function focusPromise(){document.querySelectorAll('.bubble').forEach((el,j)=>el.classList.toggle('chosenTalk',j===2+R.promises[R.zone]))}
const stops3=[
 ['우체국','꽃잎 편지를 받아 보호막 1회'],['별빛 상점','잉크 30을 내고 공격력 +8% · 부족하면 잉크 +25'],
 ['낮잠 숲','최대 체력 +12'],['주사위 극장','반반 확률로 공격력 +14% 또는 이속 +5%'],
 ['보물 해변','다시 뽑기 +2'],['먹구름 고개','다음 장 적 증원 · 궁극기 +60'],
 ['달빛 정원','회복력 +0.45'],['잃어버린 역','다음 장에 친구가 2배 자주 지원']
]
function fork3(){
 const r=R,c=r.cleared
 if(c===2&&!r.companion)return meet3()
 if(![1,3,5,7].includes(c))return advance3(c===9?9:r.pathLog.includes(c)?c-1:c)
 const stops=Phaser.Utils.Array.Shuffle([c-1,c])
 r.stops=stops
 page('crossroad','<div class=stamp>다음 두 장의 순서를 골라요</div><h2>어느 길부터 걸을까?</h2><div class="roadLine">'+Array.from({length:10},(_,i)=>'<i class="'+(i<c?'past':i===c?'ahead':'')+'">'+(i<c?'✓':i+1)+'</i>').join('')+'</div><svg class="branchMap" viewBox="0 0 300 49"><path d="M150 8 C150 36 75 14 75 47 M150 8 C150 36 225 14 225 47" stroke="#97644a" stroke-dasharray="4 4" fill="none" stroke-width="2"/><circle cx="150" cy="10" r="8" fill="#ec7559" stroke="#653a32" stroke-width="2"/></svg><div class="fork3">'+stops.map((id,j)=>btn(plate(c+j)+'<b>'+lands[c+j].title+'</b><small>'+lands[c+j].boss+'</small><strong>'+stops3[id][0]+'</strong><small>'+stops3[id][1]+'</small>','go3('+j+')')).join('')+'</div><small>선택한 쉼터만 들러요. 다른 지역의 보스는 그다음 장에 만나요.</small>','sheet journey3')
}
function go3(j){
 if(mode!=='crossroad')return
 const r=R,id=r.stops[j]
 if(id===0)r.shield=1
 if(id===1){if(r.ink>=30){r.ink-=30;r.damage+=.08}else r.ink+=25}
 if(id===2)r.max+=12
 if(id===3){if(Math.random()<.5)r.damage+=.14;else r.speed*=1.05}
 if(id===4)rerolls+=2
 if(id===5){r.meter=Math.min(100,r.meter+60);r.hill=r.cleared}
 if(id===6)r.regen+=.45
 if(id===7)r.station=r.cleared
 advance3(r.cleared+j)
}
function meet3(){
 page('friend','<div class=stamp>두 번째 장의 끝</div><h2>종이 너머에서 온 답장</h2><div class="twin">'+art(0,R.stage)+art(1,R.stage)+'</div><p>“네가 그린 손이 여기까지 비쳐.”<br>“우리 만날 때까지 그림으로 도와줄게.”</p><small>이제 궁극기를 쓰면 사토끼로 합체해요.<br>두 친구의 약속을 모두 고르고 최종 진화한 뒤 합체하면 비밀 문이 열려요.</small><div class=row>'+btn('같이 공격해 줘','meetPick(1)','yellow')+btn('다치면 돌봐 줘','meetPick(2)')+'</div>','sheet thin')
}
function meetPick(n){if(mode!=='friend')return;R.companion=n;R.meter=100;fork3()}
function secretReady(){return R.unionRank===3}
function hiddenDoor(){
 page('secret','<div class=stamp>열한 번째 장 · 지워진 여백</div>'+cutIcon(10)+'<h2>최초의 지우개</h2><p>“내가 지운 건 다들 버리고 싶은 기억인 줄 알았어.”</p><p>사자　우리 첫 그림도 여기 있을까?<br>토끼　응. 저 아이 손도 같이 잡자.</p><small>10장 완주 기록은 유지돼요.</small><div class=row>'+btn('여백으로 들어가기','enterEraser()','yellow')+btn('책상으로','deskDoor()')+btn('집으로','epilogue()')+'</div>','sheet thin')
}
function enterEraser(){
 if(mode!=='secret')return
 R.rubber=true;onDesk();R.boss.max=R.boss.hp=42700;R.boss.x=0;R.boss.y=-146;R.boss.cool=1.6;R.boss.eraserAt=1;R.meter=100;R.shield=1;say('지우개 가루 사이의 빈칸으로!',2)
}
function credits3(){chatOpen(true,true)}
function seasonGuide(){
 page('guide3','<div class=stamp>시즌 4　·　똑, 똑, 똑</div><h2>우리, 같이 걸을까?</h2>'+cutIcon(11)+'<p>서로 다른 쪽에 갇혀 있어요. 한 장에서 금빛 편지를 3개 모을 때마다 보호막과 기술 충전을 받아요. 한 판에 3개 이상 모으면 쓰러질 때 딱 한 번 손을 잡아 줘요. 청록색 지형은 맵마다 다른 힘을 줘요.</p><p>진화할 때 사자의 약속이 많으면 궁극기 피해가 13% 늘고, 토끼가 많으면 궁극기 무적이 0.38초 길어져요. 동점이면 그 장의 약속이 적용돼요.</p><p>두 번 성장한 뒤 포위망을 뚫고 수문장을 잡으면 보스가 나와요. 홀수 장 수문장은 추가 강화도 줘요. 정지 메뉴에서 보유 무기마다 다시 조립할 수 있어요.</p><p>네 번의 갈림길에서는 먼저 갈 지역과 쉼터를 골라요. 적들은 공격과 이동을 관찰하고 대응해요.</p><p>두 번째 보스 뒤 친구와 만나면 궁극기 Q로 7초간 합체해요. 최종 진화 후엔 천공 방송국으로, 두 사람의 약속을 각각 한 번 이상 골랐다면 하찮음의 신으로 변해요.</p><p>하찮음의 신으로 합체한 판에서 마지막 보스를 이기면 비밀 문이 열려요. 모든 선택과 성장은 이번 판에만 남아요.</p>'+btn('함께 떠나기','menu()','yellow'),'sheet thin')
}

