function createProductFilters(trigger, onApply) {
  const groupIds = key => ingredientGroups[key][2];
  const boosters = [673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,698,700,701];
  const groups = [
    ['피부 고민 / 효과', {
      '미백·피부 톤':[661,662,663,666,675,676,678,682,683,684,700],
      '탄력':[661,522,15,662,664,668,669,673,675,679,680,681,685,686,687,695],
      '보습·수분':[522,15,662,663,664,525,665,670,671,672,681,688,701,692,693],
      '광채':[661,522,15,662,663,673,675,676,679,680,681,682,688,701],
      '진정·회복':[664,525,665,17,688,698,701,693],
      '장벽 강화':[665,683], '모공·각질':[667,668,17,699],
      '유수분 밸런스':[671,672,17,690,691], '애프터 케어':[664,525,665,693],
      '눈가 케어':[695], '두피·모발':[674,677,698], '바디·라인':[685,686,687]
    }],
    ['성분 / 기술', {
      '엑소좀':groupIds('exosome'), 'PDRN':groupIds('pdrn'), 'NMN':groupIds('nmn'), 'DNA':[681],
      '스피큘':[668,669,699], 'LHA':[667], '히알루론산':[15,679,680,681,688,695,696,694],
      '콜라겐':[15,668,669,695], '비타민 K':groupIds('vitak'),
      '펩타이드':[15,669,676,677,678,681,683,684,685,695,698],
      '글루타티온':[679,681,682,683,684], 'PN':[695]
    }],
    ['사용 목적 / 대상', {
      '홈케어':[661,522,15,662,663,664,525,665,666,667,668,669,670,671,672,17,700,701,697,690,691,692,693,689],
      '집중 케어':[661,15,663,664,525,666,667,668,669,17,...boosters,695,699],
      '에스테틱':[672,691,692,693,689,699,...boosters.filter(id=>id!==700&&id!==701)],
      '전문의·시술용':[695,696,694], '모든 피부용':[692,693,689],
      '지성 피부':[671,672,17,690,691], '애프터 케어':[664,525,665,693], '세트 구성':[662,667]
    }],
    ['제품 유형', {
      '세럼 / 앰플':[661,15,668,662,670,17], '크림':[522,662,666,669,665,671,672],
      '마스크':[663,664,525], '스킨부스터':boosters, '선세럼 / 선케어':[670],
      '필링':[667,699], '클렌징':[690,691,692,689], '기타':[693,697,695,696,694]
    }]
  ];
  const dialog = document.querySelector('#facet-panel');
  const body = dialog.querySelector('.facet-body');
  const total = dialog.querySelector('output');
  const apply = dialog.querySelector('.facet-apply');
  const summary = document.querySelector('#applied-filters');
  const choices = [];
  const selected = new Set();
  let draft = new Set();
  groups.forEach(([heading,options],index)=>{
    const section=document.createElement('section');
    section.setAttribute('aria-labelledby','facet-title-'+index);
    section.innerHTML='<h3 id="facet-title-'+index+'">'+heading+'</h3><div></div>';
    for (const [name,ids] of Object.entries(options)){
      const check=index===3;
      const control=document.createElement(check?'label':'button');
      if(check) control.innerHTML='<input type="checkbox">';
      control.append(name);
      const item={name,heading,index,ids,control,check};
      choices.push(item);
      control.addEventListener(check?'change':'click',()=>{
        if(draft.has(item))draft.delete(item);else draft.add(item);
        update();
      });
      section.lastChild.append(control);
    }
    body.append(section);
  });
  function update(){
    choices.forEach(({control,check},i)=>{
      const active=draft.has(choices[i]);
      if(check)control.firstChild.checked=active;
      else control.setAttribute('aria-pressed',String(active));
    });
    total.textContent=draft.size?draft.size+'개':'';
    apply.classList.toggle('chosen',draft.size>0);
  }
  function commit(){
    summary.replaceChildren();
    selected.forEach(item=>{
      const chip=document.createElement('button');
      chip.textContent=item.name+' ×';
      chip.setAttribute('aria-label',item.heading+' '+item.name+' 삭제');
      chip.onclick=()=>{selected.delete(item);commit();trigger.focus({preventScroll:true})};
      summary.append(chip);
    });
    if(selected.size){
      const reset=document.createElement('button');
      reset.type='button';
      reset.className='clear-filters';
      reset.textContent='초기화';
      reset.setAttribute('aria-label','선택한 필터 전체 초기화');
      reset.onclick=()=>{
        selected.clear();
        commit();
        trigger.focus({preventScroll:true});
      };
      summary.append(reset);
    }
    trigger.classList.toggle('applied',selected.size>0);
    onApply();
  }
  const preview = new URLSearchParams(location.search).get('motion') === 'slide';
  dialog.classList.toggle('motion-preview',preview);
  let closing=false, frame, fallback;
  function finishClose(){
    if(!closing)return;
    clearTimeout(fallback);
    dialog.close();
    closing=false;
    dialog.inert=false;
    trigger.setAttribute('aria-expanded','false');
  }
  function dismiss(){
    if(closing || !dialog.open)return;
    cancelAnimationFrame(frame);
    closing=true;
    const visible=dialog.classList.contains('in-view');
    dialog.classList.remove('in-view');
    if(!visible || parseFloat(getComputedStyle(dialog).transitionDuration)===0){
      finishClose();
      return;
    }
    dialog.inert=true;
    fallback=setTimeout(finishClose,450);
  }
  dialog.addEventListener('transitionend',event=>{
    if(event.target===dialog && event.propertyName==='transform')finishClose();
  });
  trigger.onclick=()=>{
    if(dialog.open || closing)return;
    draft=new Set(selected);
    update();
    dialog.showModal();
    body.scrollTop=0;
    trigger.setAttribute('aria-expanded','true');
    frame=requestAnimationFrame(()=>{
      frame=requestAnimationFrame(()=>dialog.classList.add('in-view'));
    });
  };
  dialog.oncancel=e=>{e.preventDefault();dismiss()};
  dialog.onclick=e=>{if(e.target===dialog && e.clientX<dialog.getBoundingClientRect().left)dismiss()};
  dialog.querySelector('.facet-close').onclick=dismiss;
  dialog.querySelector('.facet-reset').onclick=()=>{draft.clear();update()};
  apply.onclick=()=>{
    selected.clear();
    draft.forEach(item=>selected.add(item));
    dismiss();
    commit();
  };
  return id=>groups.every((_,i)=>{
    const criteria=[...selected].filter(item=>item.index===i);
    return !criteria.length || criteria.some(item=>item.ids.includes(id));
  });
}
