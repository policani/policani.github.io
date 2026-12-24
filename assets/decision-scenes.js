// Nine illustrated decisions. All changes are drawn from a single clock, without saved visitor state.
(() => {
  "use strict";
  const ink="#122c48", blue="#28557e", sea="#117a80", mint="#81ddcf", brass="#be842e",
    gold="#f6d797", white="#fff", ice="#dfebf3";
  const clamp=n=>Math.max(0, Math.min(1,n));
  const ease=x=>x*x*(3-2*x);
  const span=(t,a,b)=>ease(clamp((t-a)/(b-a)));
  const rect=(x,y,w,h,c,r=6,b="none",more="")=>
    '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+b+'" '+more+'/>';
  const dot=(x,y,r,c,b="none")=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+b+'"/>';
  const line=(d,c=blue,w=2,attrs="",fill="none")=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" fill="'+fill+'" '+attrs+'/>';
  const txt=(x,y,str,c=ink,size=17,weight=620,align="middle")=>
    '<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" fill="'+c+'" font-weight="'+weight+'" font-size="'+size+'">'+str+'</text>';
  const group=(x,y,body)=>'<g transform="translate('+x+' '+y+')">'+body+'</g>';
  const tick=(x,y,c=white)=>group(x,y,line("M-6 0l4 4 8-9",c,3));
  const check=(x,y)=>dot(x,y,12,sea)+tick(x,y);
  const person=(x,y,c)=>group(x,y,dot(0,-8,8,c)+line("M-15 14v-3Q-15 0 0 0Q15 0 15 11v3Z",c,1,"",c));
  const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
  const shadow=(x,y,w,h,fill=white,r=8)=>rect(x+1,y+5,w,h,"#16365018",r)+rect(x,y,w,h,fill,r,"#153b561a");
  const note=(x,y,w,h,bg=white,c=blue)=>group(x,y,shadow(0,0,w,h,bg)+rect(12,13,w*.41,6,c,3)+many(3,i=>rect(12,30+i*11,(w-24)*(i===2? .65:1),4,c+"50",2)));
  const tag=(x,y,w,str,bg,c=white)=>rect(x-w/2,y-15,w,30,bg,15)+txt(x,y+6,str,c,16);
  const cube=(x,y,w,h,base,top,edge)=>group(x,y,
    line("M0 0l"+w+" "+-w*.38+" "+w+" "+w*.38+" "+-w+" "+w*.38+"Z",top,.65,"",top)+
    line("M0 0l"+w+" "+w*.38+"v"+h+"l"+-w+" "+-w*.38+"Z",base,.65,"",base)+
    line("M"+w+" "+w*.38+"l"+w+" "+-w*.38+"v"+h+"l"+-w+" "+w*.38+"Z",edge,.65,"",edge));
  const scenes=[];
  function build(host,index) {
    const key=host.dataset.illustration, id="illus"+index, layers=[];
    const animate=(content,fn)=>{
      const k=layers.push(fn)-1;
      return '<g data-phase="'+k+'">'+content+'</g>';
    };
    const move=(content,a,b,x,y,dx=0,dy=0,rot=0,arc=0)=>animate(content,t=>{
      const u=span(t,a,b),v=1-u;
      return [x*v+dx*u,y*v+dy*u-4*arc*u*v,1,rot*v];
    });
    const fade=(content,a,b,out=false,lift=0)=>animate(content,t=>{
      const k=span(t,a,b),q=out?1-k:k;
      return [0,lift*(1-q),q];
    });
    const reveal=(content,a,b)=>fade(content,a,b,false,6);
    const swap=(old,newer,a,b)=>fade(old,a,(a+b)/2,true)+reveal(newer,(a+b)/2,b);
    const bar=(x,y,w,h,c,a,b)=>animate(rect(0,0,w,h,c,4),t=>[x,y,1,0,.001+.999*span(t,a,b),1]);
    const dark=["tradeoffs","readiness","ai-pace","proof"].includes(key);
    const fg=dark?white:ink,muted=dark?"#a9c9dd":"#54728a";
    const caption=(before,after,a=.42,b=.64)=>{
      const mid=(a+b)/2;
      return swap(txt(200,207,before,fg,18),txt(200,207,after,fg,18),mid-.045,mid+.045);
    };
    const smallGrid='<pattern id="'+id+'grid" width="24" height="24" patternUnits="userSpaceOnUse">'+line('M24 0H0V24',dark?'#afd9f21c':'#32576b12',1)+'</pattern>';
    let art='';
    switch(key) {


      case "demand-path": {
        // Loose intake sheets align, then the two review checks are recorded.
        art=group(150,100,many(2,i=>move(note(-100,-59,110,128,i?ice:"#ccdfeb",blue),
          .06,.35, -2-12*i,-7, -9+i*4, -9+i*4, -14+25*i)))+
          group(151,100,move(shadow(-100,-59,110,128)+txt(-45,-29,"Request",ink,19)+
          many(4,i=>rect(-84,-12+12*i,i===3?51:78,5,ice,2))+rect(-84,43,34,9,sea,4),
          .1,.37,32,-4,0,0,10,12))+
          many(2,i=>{
            const y=71+i*62,a=.29+.19*i;
            return group(266,y,move(shadow(-78,-24,165,48)+
              (i?line("M-56 -10l10 10-10 10-10-10Z",sea,3):person(-56,0,blue))+
              txt(-32,6,i?"Decision":"Owner",ink,17,640,"start")+
              swap(dot(64,0,11,"none","#9aafbf"),check(64,0),a+.07,a+.22),
              a-.12,a+.08,22,0));
          })+reveal(check(144,151),.65,.77)+caption("Who owns the request?","Ready for sponsor review",.6,.75);
        break;
      }
      case "tradeoffs": {
        const starts=[38,151,264], orig=[105,139,170];
        art=many(13,i=>line("M"+(30+i*28)+" 33v135","#d5edff22",1))+
          many(3,i=>rect(30,38+i*48,340,31,"#b3d6ea16",5))+
          fade(rect(170,25,35,149,"#ffc66c3b",4,gold),.21,.49,true)+
          many(3,i=>group(starts[i],38+i*48,
            move(rect(0,4,100,31,"#070f2888",6)+rect(0,0,100,31,[mint,gold,ice][i])+
              txt(50,21,["Site 1","Site 2","Site 3"][i],ink),.12+i*.1,.48+i*.09,orig[i]-starts[i],0)))+
          many(2,i=>reveal(group(starts[i]+94,71+i*48,line("M0 0v8h25v5m-4-3 4 4 4-4",mint,2.2)),.5+i*.1,.63+i*.1))+
          caption("Three sites need the same team","Stagger the team’s work",.41,.67);
        break;
      }
      case "capital": {
        const coin=group(0,0,'<ellipse cy="6" rx="25" ry="10" fill="#b37d2c"/>'+
          rect(-25,0,50,6,"#c18a3b",0)+'<ellipse rx="25" ry="10" fill="#ffdf96" stroke="#fff2be"/>'+
          '<ellipse rx="18" ry="6" fill="none" stroke="#d09b4d"/>');
        art=many(2,i=>group(90+i*220,135,
          cube(-71,-5,71,10,"#a4bccd","#fff","#829faf")+
          reveal(cube(-71,-11,71,6,i?"#b4c8d2":sea,i?ice:"#b7eee5",i?"#9ab1be":"#105b6c"),.22,.43)+
          txt(0,-104,i?"Project B":"Project A",ink,18)))+
          many(4,i=>group(200,115-i*8,move(coin,.12+i*.065,.52+i*.065,0,0,-110,3,0,48)))+
          fade(txt(200,153,"Budget",blue,16),.1,.28,true)+
          reveal(tag(309,93,87,"Later",ink),.5,.69)+
          caption("Two proposals, one budget","Fund A now. B waits.",.42,.67);
        break;
      }
      case "readiness": {
        art=line("M31 135H371",muted,3)+line("M361 127l10 8-10 8",muted,3)+
          many(3,i=>group(64+i*77,60,rect(-30,-27,60,54,"#2c4c68",10,"#7796ab")+
            (i<2?check(0,0):swap(dot(0,0,13,gold)+line("M-5-5l10 10M5-5l-10 10",ink,3),check(0,0),.32,.46))))+
          group(280,155,rect(-6,-15,12,15,blue)+
            animate(rect(-5,-106,10,106,gold,4)+many(4,i=>rect(-5,-95+i*23,10,9,ink,0)),
              t=>[0,0,1,90*span(t,.46,.61)])+dot(0,0,9,white)+dot(0,0,4,blue))+
          group(50,125,animate(cube(-20,-9,20,18,sea,mint,"#2e96a2"),t=>[
            185*span(t,.05,.29)+113*span(t,.61,.8),0,1]))+
          swap(txt(339,57,"Hold",gold,18),txt(339,57,"Pass",mint,18),.33,.47)+
          caption("One failed test holds the release","Retest passed. Ready to launch.",.42,.62);
        break;
      }


      case "controls": {
        // The same usage passes through two different billing systems.
        art=many(2,i=>group(110+i*180,100,
          move(shadow(-72,-65,144,131)+txt(0,-38,"System "+(i?"B":"A"),ink,17)+
            rect(-54,-21,108,7,ice,3)+rect(-54,-7,73,7,ice,3)+
            txt(-54,24,"Charge",muted,15,600,"start")+
            rect(-54,34,108,10,ice,4)+
            animate(rect(0,0,108,10,i?brass:sea,4),t=>[-54,34,1,0,(i? .94:.56)+(i?-.19:.19)*span(t,.35,.59),1])+
            (i?fade(rect(-54,34,81,10,sea,4),.56,.62):""),
            .3,.6,i?9:-9,0,i?-11:11,0,i?5:-5)))+
          group(200,98,swap(dot(0,0,23,ink)+txt(0,8,"≠",gold,27),dot(0,0,23,sea)+txt(0,8,"=",white,27),.45,.65))+
          caption("Same usage, different charges","One calculation across systems",.43,.68);
        break;
      }
      case "partner": {
        art=shadow(32,32,235,139)+txt(52,63,"Service partner",ink,19,670,"start")+
          line("M51 76h193",ice)+txt(53,105,"Training",ink,17,600,"start")+check(232,99)+
          txt(53,145,"Support owner",ink,17,600,"start")+dot(232,139,14,ice)+
          line("M267 99h42","#a6bccb",3)+dot(329,99,31,white,"#a6bccb")+person(329,99,blue)+
          txt(329,154,"Customer",blue,16)+
          fade(dot(322,41,24,"none","#84a3bc"),.1,.2,true)+
          group(232,139,move(dot(0,0,19,blue)+person(0,0,white),.18,.46,90,-98,0,0,0,-20))+
          reveal(bar(267,97,32,4,sea,.51,.66)+reveal(check(351,77),.62,.74),.43,.49)+
          caption("Who handles support?","Support assigned before launch",.43,.66);
        break;
      }
      case "ai-pace": {
        const route="M42 138H120V66Q120 52 134 52H232Q246 52 246 66V124Q246 138 260 138H354";
        const pin=(x,y,c)=>group(x,y,line("M0 0Q-15-15-15-24A15 15 0 1 1 15-24Q15-15 0 0Z",c,1,"",c)+dot(0,-24,6,ink));
        const travel=(c,start,end)=>animate(line(route,c,5,'pathLength="1" stroke-dasharray="1"'),t=>[0,0,1,0,1,1,1-span(t,start,end)]);
        art=many(6,i=>line("M"+(40+i*66)+" 0v182","#7397b627",9))+
          many(3,i=>line("M0 "+(52+i*43)+"H400","#7397b627",9))+
          fade(line("M42 138H354",ice,4),.4,.58,true)+
          fade(line(route,gold,4,'stroke-dasharray="6 8"'),.42,.56,true)+
          travel(mint,.41,.77)+pin(354,138,ice)+
          group(183,52,move(pin(0,0,gold),.05,.19,0,-12,0,0,0,7))+
          tag(64,39,88,"AI route",blue)+
          swap(txt(183,101,"Urgent",gold,17),check(183,94),.33,.47)+
          reveal(tag(322,39,112,"Approved",mint,ink),.36,.48)+
          animate(rect(-16,-10,32,20,white,5)+rect(4,-7,6,14,sea,2)+rect(-12,-7,10,14,ice,2),t=>{
            const p=span(t,.41,.77);
            return [42+78*span(p,0,.2)+126*span(p,.36,.64)+108*span(p,.8,1),
              138-86*span(p,.2,.36)+86*span(p,.64,.8),1,
              -90*span(p,.16,.23)+90*span(p,.33,.4)+90*span(p,.6,.67)-90*span(p,.77,.84)];
          })+caption("AI suggests an urgent stop","The dispatcher approves the change",.32,.5);
        break;
      }
      case "cadence": {
        art=group(281,55,shadow(-81,-29,162,58)+txt(0,6,"Sponsor",ink,18)+person(-55,0,blue))+
          group(281,142,shadow(-81,-29,162,58)+txt(0,6,"Report",ink,18)+
            many(3,i=>rect(-66,-12+i*9,21,5,sea,2)))+
          line("M100 98H130Q155 98 155 73Q155 55 180 55H200M130 98Q155 98 155 123Q155 142 180 142H200","#97b2c4",4)+
          many(3,i=>group(72,100,
            animate(tag(0,0,104,i===2?"Funding":"Update",i===2?gold:blue,i===2?ink:white),t=>{
              const u=span(t,.09+.13*i,.44+.13*i);
              return [145*u,(45-i*45)*(1-u)+(i===2?-45:42)*u,1-span(u,.75,1),0,1-.78*u,1-.55*u];
            })))+
          reveal(check(341,142),.51,.61)+reveal(check(341,55),.66,.76)+
          caption("What belongs on the agenda?","Meet to decide on funding",.45,.68);
        break;
      }
      case "proof": {
        art=txt(35,34,"Delivery time",white,18,640,"start")+
          many(2,i=>group(0,78+i*54,txt(35,6,i?"After":"Before",ice,17,620,"start")+
            rect(105,-13,255,26,"#88aeca30",5)+
            (i?bar(105,-13,160,26,mint,.26,.57):rect(105,-13,234,26,"#98b9d1",5))))+
          fade(line("M218 45V158",gold,2.5,'stroke-dasharray="4 5"')+txt(218,34,"Target",gold,16),.06,.22)+
          reveal(line("M219 154v7h46v-7",gold,2)+txt(286,137,"Gap",gold,16,620,"start"),.57,.72)+
          caption("Did delivery get faster?","Faster, but short of the target",.49,.72);
        break;
      }
      default: return;
    }


    const offset=[...key].reduce((n,c)=>n*31+c.charCodeAt(0)>>>0,0)%8550;
    const gradient='<linearGradient id="'+id+'sky" x1="0" y1="0" x2="1" y2="1">'+
      '<stop stop-color="'+(dark?"#193f5e":"#f6fafc")+'"/><stop offset="1" stop-color="'+(dark?"#091e36":"#d9e8f1")+'"/></linearGradient>';
    host.innerHTML='<svg viewBox="0 0 400 225" aria-hidden="true" focusable="false"><defs>'+gradient+smallGrid+'</defs>'+
      rect(0,0,400,225,"url(#"+id+"sky)",0)+rect(0,0,400,179,"url(#"+id+"grid)",0)+
      rect(0,179,400,46,dark?"#06192f55":"#ffffff75",0)+'<g>'+art+'</g></svg>';
    const drawing=host.firstChild.lastChild;
    const parts=[...drawing.querySelectorAll("[data-phase]")].map(g=>[g,layers[g.dataset.phase]]);
    const draw=t=>{
      for (const [g,pose] of parts) {
        const [x,y,o,r=0,sx=1,sy=1,stroke]=pose(t);
        g.setAttribute("opacity",o);
        g.setAttribute("transform","translate("+x+" "+y+") rotate("+r+") scale("+sx+" "+sy+")");
        if(stroke!==undefined) g.firstChild.setAttribute("stroke-dashoffset",stroke);
      }
    };
    // Dissolve back to the opening frame without playing the decision backwards.
    function render(now){
      const t=now===null ? .83 : ((now+offset)%8550)/8550;
      const mix=span(t,.9,1);
      if(t<.8 || !settled || mix>.5) draw(mix>.5?0:t);
      settled=t>=.8 && mix<=.5;
      drawing.setAttribute("opacity",Math.abs(1-2*mix));
      drawing.setAttribute("transform","translate(0 "+(mix>.5?12*(1-mix):-12*mix)+")");
    }
    let settled=false;
    scenes.push({host,render,visible:true});
  }

  const preference=matchMedia("(prefers-reduced-motion: reduce)");
  const button=document.querySelector(".decision-control");
  if(!button) return;
  document.querySelectorAll(".decision-scene").forEach(build);
  const overview=scenes.length>1;
  // On history traversal, restore the keyboard target without interfering
  // with a normal visit to the examples heading or a direct link.
  // A destination's referrer policy can hide activation.from. Retain only
  // the public illustration key on this entry, never in persistent storage.
  if(overview) for(const {host} of scenes){
    host.closest("a").addEventListener("click",event=>{
      if(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
      history.replaceState({...history.state,illustration:host.dataset.illustration},"");
    });
  }
  if(overview) window.addEventListener("pageshow",event=>{
    const activation=window.navigation?.activation;
    if(!event.persisted && activation?.navigationType!=="traverse" &&
       performance.getEntriesByType("navigation")[0]?.type!=="back_forward") return;
    const key=history.state?.illustration;
    const link=scenes.find(s=>s.host.dataset.illustration===key)?.host.closest("a");
    if(!link) return;
    link.focus({preventScroll:true});
    requestAnimationFrame(()=>{
      const box=link.querySelector(".decision-scene").getBoundingClientRect();
      if(document.activeElement===link && (box.bottom<80 || box.top>innerHeight-70)){
        link.scrollIntoView({block:"center",behavior:"instant"});
      }
    });
  });
  let frame, last=0, stopTime=null, delay=0;
  function paint(){
    const now=preference.matches?null:(stopTime??Date.now())-delay;
    for(const scene of scenes) if(scene.visible) scene.render(now);
  }
  function loop(ms){
    if(ms-last>32) { last=ms; paint(); }
    frame=requestAnimationFrame(loop);
  }
  function sync(){
    cancelAnimationFrame(frame);
    button.hidden=preference.matches;
    button.textContent=(stopTime===null?"Pause":"Resume")+(overview?" illustrations":"");
    paint();
    if(!document.hidden && !preference.matches && stopTime===null && scenes.some(s=>s.visible))
      frame=requestAnimationFrame(loop);
  }
  button.addEventListener("click",()=>{
    if(stopTime===null) stopTime=Date.now();
    else { delay+=Date.now()-stopTime; stopTime=null; }
    sync();
  });
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{
      for(const e of entries) scenes.find(s=>s.host===e.target).visible=e.isIntersecting;
      sync();
    },{rootMargin:"60px"});
    scenes.forEach(s=>observer.observe(s.host));
  }
  preference.addEventListener("change",sync);
  document.addEventListener("visibilitychange",sync);
  window.addEventListener("pageshow",sync);
  window.addEventListener("pagereveal",sync);
  window.addEventListener("pagehide",()=>cancelAnimationFrame(frame));
  sync();
})();
