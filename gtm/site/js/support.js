(() => {
  const tools = document.querySelector('.faq-tools');
  if (tools) {
    const buttons = [...tools.querySelectorAll('button')];
    const search = tools.querySelector('input');
    const questions = [...document.querySelectorAll('.questions details')];
    let topic = 0;
    const normalize = value => value.toLowerCase().replace(/\s/g,'');
    function filter() {
      const query = normalize(search.value);
      questions.forEach(item=>{
        item.hidden = (topic !== 0 && +item.dataset.topic !== topic) || !normalize(item.textContent).includes(query);
        if (item.hidden) item.open = false;
      });
      document.querySelector('.questions [role=status]').hidden = questions.some(q=>!q.hidden);
    }
    buttons.forEach((button,index)=>button.onclick=()=>{
      topic=index;
      buttons.forEach(btn=>btn.setAttribute('aria-pressed',btn===button));
      filter();
    });
    search.oninput=filter;
  }
  const root=document.querySelector('.request');
  if(!root)return;
  const form=root.querySelector('form'), dialog=root.querySelector('dialog');
  const status=root.querySelector('[role=status]');
  const fields=[...form.querySelectorAll('select,input,textarea')];
  const update=()=>{
    form.querySelector('output').textContent=form.querySelector('textarea').value.length+' / 1,000';
    status.hidden=true;
    fields.forEach(f=>f.setCustomValidity(f.value && !f.value.trim()?'내용을 입력해 주세요.':''));
  };
  const params=new URLSearchParams(location.search);
  const item=shopProducts.find(p=>p[0]===Number(params.get('item')));
  const option=item&&purchaseOptions.get(item[0])?.[Number(params.get('option'))];
  if(option?.[1]==='가격문의'){
    fields[0].value='제품';
    fields[2].value=item[2]+' '+option[0]+' 가격 문의';
    fields[3].value=item[2]+' '+option[0]+' 가격을 문의드립니다.';
    update();
  }
  form.oninput=update;
  form.onsubmit=event=>{
    event.preventDefault();
    const list=dialog.querySelector('dl');
    list.replaceChildren();
    fields.forEach(field=>{
      const label=document.createElement('dt'),value=document.createElement('dd');
      label.textContent=field.parentElement.firstChild.textContent;
      value.textContent=field.value.trim();
      list.append(label,value);
    });
    dialog.showModal();
  };
  dialog.onclose=()=>dialog.querySelector('dl').replaceChildren();
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.querySelector('.cta').onclick=()=>{
    dialog.close();form.reset();update();status.hidden=false;
    status.scrollIntoView({block:'nearest'});
  };
  form.querySelector('button').disabled=false;
})();
