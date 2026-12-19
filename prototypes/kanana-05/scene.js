(() => {
  const root = document.querySelector('#system');
  const find = s => root.querySelector(s);
  const svg = find('svg');
  const stage = find('.network-stage');
  const ns = 'http://www.w3.org/2000/svg';
  function add(parent, tag, attrs = {}, content = '') {
    const el = document.createElementNS(ns, tag);
    for (const key in attrs) el.setAttribute(key, attrs[key]);
    el.textContent = content;
    parent.append(el);
    return el;
  }

  // Clockwise from growers. Indices select only the satellites with lines in 10.
  // Last two coordinate pairs are the influence and impact positions.
  const actors = [
    ['growers','#9caf8b','subsistence farming, passion planting',[0,1],
      'backlink · Telling the True Story of Sentimental Farmers',
      'Growers for a living, sentimental grower',[289,572],[367,189]],
    ['investor','#bed1aa','spread, produce, transportation, sell',[0,1],
      'Catering to specific relevant needs · Introduction of successful cases',
      '传播性活动组织者, 投资者',[720,670],[510,748]],
    ['spreader','#b3bdae','media, news media, artist',[0,1,2],
      'Offer new picks to increase banana buzz · Stories of unseen characters are uncovered · Telling about the banana crisis is interesting and meaningful',
      'news media, artist, self-media',[499,542],[565,207]],
    ['NGO','#becfc6','plant protection NGO, FAO',[0,1],
      'Emphasizing the real banana dilemma and our efforts',
      'PPO, UNAFS',[496,364],[723,286]],
    ['expert','#99bcad','strong correlation, week correlation',[0,1],
      'Recognize professional identity · Seek professional guidance · A Different Banana Perspective for Professional Learning',
      'strong Banana Related Experts, Weak Banana Related Experts',[498,785],[759,438]],
    ['middle man','#b5c5c6','transportation, secondary process, select',[0,1,2],
      'backlink','selector, transportation, secondary processors',[720,351],[288,754]],
    ['sales','#a6d2bd','fruit shop, restaurants, chain, taobao, Self-selling farms',[0,1,2,3,4],
      'mention of banana demand spurs merchant response',
      'fruit shop, restaurant, Self-producing and marketing farms, taobao, supermarket',[490,96],[606,617]],
    ['consumer','#81a496','stable consumer, passive consumer, focus on nutritional value, banana eater, easily-touched, butt-in, fresh lover, empathize with plants',[0,1,2,3,4,5],
      'backlink · Telling what the experts say · Telling the Plant Crisis · Telling Human Action',
      'hilarious, banana lover, fresh lover, focus on nutritional value, Empathize with plants, easily-touched, Large and stable consumer base',[286,299],[215,464]],
    ['government','#b0d4b1','Non-local governments, Local government, agriculture sector',[0,1,2],
      'backlink','nonlocal government, local government, Agricultural sector',[805,137],[185,208]]
  ];
  const purposes = [
    "To enable growers to benefit more from growing, and growers' stories to be seen and empathized with",
    "To give a real boost to the cultivation and promotion of niche bananas from the production and transportation part of the process.",
    "Link to more influential communicators and use their platforms to increase the spread of the banana crisis",
    "To find large organizations of similarly kind human beings around the world and use their influence and communication power to accelerate the spread",
    "To gain access to diverse knowledge from a wide range of experts and to utilize expert expertise to enhance our communication power and credibility",
    "To change the chain from production to sales, so that both upstream and downstream can be changed",
    "By stimulating the volume of merchant demand, thereby creating a larger volume of market demand windfalls",
    "Spread the word about this banana diversity thing, increase the likelihood of future consumption, generate more empathy for the banana crisis",
    "To enhance the promotion of niche plantain species, optimize the environment for cultivation and transportation, and expand market acceptance from a strong and effective implementation perspective."
  ];
  const names10 = ['planter','investor','spreader','NGO','expert','middle man','sell','consumer','government'];
  const names11 = ['grower','investor','spreader','NGO','专家','middle man','sellor','consumer','government'];
  const names12 = [...names11];
  names12[4] = 'expert';
  names12[5] = 'processor';
  const orbit = add(svg,'circle',{cx:450,cy:450,r:331,fill:'none',stroke:'#ccc','stroke-width':3,'stroke-dasharray':'17 16'});
  const branches = add(svg,'g');
  const routes = add(svg,'g',{fill:'none','stroke-width':5});
  const impact = add(svg,'image',{href:'prototypes/kanana-05/assets/impact.png',x:-5,y:-50,width:880,height:950});
  // Keep the archival boundaries intact while the corresponding names pass by.
  const mask = add(add(svg,'defs'),'mask',{id:'impact-focus'});
  const field = add(mask,'rect',{x:-5,y:-50,width:880,height:950,fill:'white'});
  impact.setAttribute('mask','url(#impact-focus)');
  const center = add(svg,'g');
  const hub = add(center,'circle',{r:78,fill:'#84928b'});
  const title = add(center,'text',{y:16,'font-size':48},'KANANA');
  const polar = (angle,r) => [450 + Math.cos(angle)*r,450 + Math.sin(angle)*r];
  function note(parent,label,body,ink,detail) {
    const p = document.createElement('p');
    p.style.setProperty('--ink',ink);
    const b = document.createElement('b');
    b.textContent = label;
    p.append(b,body);
    if (detail) {
      const small = document.createElement('small');
      small.textContent = detail;
      p.append(small);
    }
    find(parent).append(p);
    return p;
  }
  const groups = actors.map(([name,color,people,links,detail,key,to,end],i) => {
    const a = (i*40-110)*Math.PI/180;
    const start = polar(a,331);
    const caption = note('.outreach',names10[i],purposes[i],color,detail);
    const list = document.createElement('small');
    list.textContent = people;
    caption.lastChild.before(list);
    const keyNote = note('.impact-key',names12[i],key,color);
    const spot = add(mask,'circle',{cx:end[0],cy:end[1],r:i===7?192:150,fill:'white'});
    const group = add(branches,'g',{fill:color});
    const entries = people.split(', ');
    const dots = entries.map((_,j) => {
      const count = Math.min(4,entries.length-4*Math.floor(j/4));
      const angle = a + (j%4-(count-1)/2)*.166 + (j>=4 && j<6?.083:0);
      const [x,y] = polar(angle,j<4?199:242);
      const [u,v] = polar(a,Math.abs(Math.cos(a))*62+44);
      const [cx,cy] = polar(angle+.10,143);
      const dx = Math.cos(angle), dy = Math.sin(angle);
      const line = links.includes(j) ? add(group,'path',{d:'M'+u+' '+v+' Q'+cx+' '+cy+' '+(x-22*dx)+' '+(y-22*dy),
        fill:'none',stroke:color,'stroke-width':3,pathLength:1,'stroke-dasharray':1}) : null;
      const dot = add(group,'g',{transform:'translate('+x+' '+y+') rotate('+angle*180/Math.PI+')'});
      add(dot,'circle',{r:14});
      if (line) add(dot,'path',{d:'M-17 -6 L-30 0 L-17 6 Z'});
      return {line,dot};
    });
    const node = add(svg,'g');
    const circle = add(node,'circle',{r:69,fill:color});
    const label = add(node,'text',{'font-size':24});
    return {caption,keyNote,spot,dots,node,circle,label,start,to,end};
  });

  // Frame 11. The pale line through spreader has no arrowhead in the source.
  const paths = [
    ['M90 440 Q210 457 286 299 Q350 130 418 110',0,true],
    ['M90 440 Q185 552 289 572 Q365 595 425 554',0,true],
    ['M286 299 Q366 366 422 364',1,true],
    ['M289 572 Q349 479 435 412',1,true],
    ['M90 440 Q170 785 422 785',1,true],
    ['M490 96 Q686 230 499 542 Q456 661 498 785',2,false],
    ['M498 785 Q625 798 643 710',2,true],
    ['M720 670 Q628 520 683 427',2,true],
    ['M720 351 Q725 102 577 96',2,true]
  ].map(([d,type,arrow],i) => {
    const color = ['#59aeaa','#b1d3aa','#d8e1ab'][type];
    const path = add(routes,'path',{d,stroke:color,'stroke-dasharray':['none','9 10','27 24'][type]});
    const length = path.getTotalLength();
    const tip = arrow && add(routes,'path',{d:'M-16 -15 L0 0 L-16 15',stroke:color,'stroke-linejoin':'round'});
    return {path,tip,length,type,index:i-[0,2,5][type]};
  });
  const sections = [...root.querySelectorAll('.influence > div, .impact')];
  const figures = [...root.querySelectorAll('figure')];
  const clamp = x => Math.min(1,Math.max(0,x));
  const ease = x => clamp(x)**2*(3-2*clamp(x));
  const mix = (x,y,t) => x+(y-x)*t;
  // Midpoints keep the nine labels apart as the ring opens into the supply chain.
  const waypoints = [[320,386],[832,317],[581,386],[714,402],[621,807],
    [619,613],[432,417],[121,329],[385,20],[146,456]];
  function arc(start,end,index,t) {
    return start.map((x,k)=>mix(x,end[k],t)+4*t*(1-t)*(waypoints[index][k]-(x+end[k])/2));
  }
  function place(el,x,y,s=1) { el.setAttribute('transform','translate('+x+' '+y+') scale('+s+')'); }
  function setLabel(el,word) {
    if (el.dataset.word === word) return;
    el.dataset.word = word;
    el.replaceChildren();
    const lines = word==='government'?['govern','ment']:word.split(' ');
    lines.forEach((line,i)=>add(el,'tspan',{x:0,y:9+(i-(lines.length-1)/2)*27,
      textLength:Math.min(121,line.length*14),lengthAdjust:'spacingAndGlyphs'},line));
  }
  let queued = false;
  function draw() {
    queued = false;
    const vh = window.innerHeight;
    const box = root.getBoundingClientRect();
    if (box.top>vh || box.bottom<0) return;
    const mobile = getComputedStyle(find('.stakeholders')).display==='block';
    const top = mobile ? stage.offsetHeight : 0;
    const reading = vh-top;
    const progress = el => (.82*reading+top-el.getBoundingClientRect().top)/reading;
    const intro = progress(find('.question'));
    const beats = sections.map(progress);
    const morph = ease((beats[0]-.03)/.37);
    const returnToMap = ease((beats[3]+.02)/.39);
    const evaluate = ease((beats[3]-.32)/.24);
    const connect = ease((progress(groups[0].caption)+.18)/.26);
    const chain = morph*(1-returnToMap);
    orbit.style.opacity = (1-morph)*ease(intro*2);
    branches.style.opacity = 1-clamp(morph*3);
    routes.style.opacity = 1-clamp(returnToMap*4);
    impact.style.opacity = evaluate;
    center.style.opacity = 1-evaluate;
    place(center,...arc([450,450],[90,440],9,chain));
    hub.style.opacity = chain;
    place(title,0,0,1-chain*.44);
    const keyFocus = groups.map(({keyNote})=>ease(1-Math.abs(progress(keyNote)-.34)*4));
    field.style.opacity = 1-.43*Math.max(...keyFocus);
    groups.forEach(({node,circle,label,dots,caption,spot,start,to,end},i) => {
      const enter = ease((intro-.16-i*.052)/.27);
      const p = progress(caption);
      const focus = ease((p+.1)*4)*(1-ease((p-.35)*3));
      spot.style.opacity = keyFocus[i];
      const pos = arc(start,to,i,chain).map((x,k)=>mix(x,end[k],evaluate));
      place(node,...pos,.84+.16*enter+.055*focus*(1-morph)-.8*chain*(1-chain)-.28*evaluate);
      node.style.opacity = enter*(1-evaluate);
      circle.setAttribute('fill',chain>.5 && i===6?'#d1e9dc':actors[i][1]);
      setLabel(label,chain>.5?names11[i]:connect>.5?names10[i]:actors[i][0]);
      dots.forEach(({line,dot},j) => {
        const step = ease((p+.08-j*.022)/.31);
        if (line) line.style.strokeDashoffset = 1-step;
        dot.style.opacity = step;
      });
    });
    paths.forEach(({path,tip,length,type,index}) => {
      const t = ease((beats[type]-(type===0?.35:.07)-index*.09)/.28);
      const l = length*t;
      const dash = ['','9 10 ','27 24 '][type];
      const period = [1,19,51][type];
      const n = type?Math.floor(l/period):0;
      path.style.strokeDasharray = dash.repeat(n)+Math.min(l-n*period,[length,9,27][type])+' '+(length+1);
      if (!tip) return;
      const pt = path.getPointAtLength(l);
      const prev = path.getPointAtLength(Math.max(0,l-2));
      tip.style.opacity = clamp(t*5);
      tip.setAttribute('transform','translate('+pt.x+' '+pt.y+') rotate('+Math.atan2(pt.y-prev.y,pt.x-prev.x)*180/Math.PI+')');
    });
    const rect = find('.activities').getBoundingClientRect();
    find('.activities').style.setProperty('--line',clamp((vh*.92-rect.top)/(rect.height*.78)));
    figures.forEach((el,i)=>{
      const t = ease((vh*.94-el.getBoundingClientRect().top)/(.3*vh)-(rect.width>960?i*.09:0));
      el.style.opacity = t;
      el.firstElementChild.style.transform = 'translateY('+(1-t)*18+'px) scale('+(.95+.05*t)+')';
    });
  }
  function schedule() {
    if (!queued) requestAnimationFrame(draw);
    queued = true;
  }
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  window.addEventListener('load',schedule);
  new ResizeObserver(schedule).observe(root);
  draw();
})();
