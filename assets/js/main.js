(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
var A=1;function wm(){var t=+$('wm-t').value,w=$('wm-w').checked,s=$('wm-s').checked,feel=t-(w?7:0)+[ -6,0,5,10][A],lv=feel<-25?3:feel<-12?2:feel<0?1:0;
 $('wm-tv').textContent=(t<0?'−':'')+Math.abs(t)+'°C';var y=Math.max(20,Math.min(250,250-(t+40)/50*230));$('wm-m').setAttribute('y',y);$('wm-m').setAttribute('height',290-y);
 var N=[['Light parka','Light synthetic fill or around 100 to 150 g of down','Hip to thigh'],['Mid-weight parka','Synthetic fill or around 150 to 250 g of down','Thigh length'],['Heavy parka','Around 250 to 350 g of down, or heavy synthetic','Thigh to knee'],['Expedition parka','350 g of down or more, with an insulated hood','Knee length']][lv];
 $('wm-n').textContent=N[0];$('wm-i').textContent=N[1];$('wm-l').textContent=A>=2&&lv<3?'Hip to thigh, for freedom of movement':N[2];$('wm-sh').textContent=s?'Waterproof with taped seams; synthetic fill copes better when damp':w?'Windproof outer fabric is essential':'Water-resistant and windproof';
 all('#wm-b i').forEach(function(i,k){i.classList.toggle('on',k<=lv);});$('wm-x').textContent=A>=2&&lv>=2?'You will heat up when moving. Choose two-way zips and vents so you can release heat without taking the parka off.':A===0&&t<-15?'Standing still in deep cold is the hardest test. Add insulated boots, mittens and a hat; feet and hands chill first.':'Layer a fleece or wool jumper underneath for the coldest days instead of buying a warmer parka than you need.';}
if($('wm-t')){$('wm-t').addEventListener('input',wm);$('wm-w').addEventListener('change',wm);$('wm-s').addEventListener('change',wm);all('#wm-a button').forEach(function(b){b.addEventListener('click',function(){A=+b.dataset.a;all('#wm-a button').forEach(function(x){x.classList.toggle('on',x===b);});wm();});});wm();}
var MSG={hood:'An insulated hood: the head and neck lose heat fast.',tunnel:'A tunnel-shaped hood to shield your face from wind.',flap:'A storm flap so wind cannot whistle through the zip.',twoway:'A two-way zip for sitting, cycling and venting.',cuffs:'Inner cuffs to stop cold air running up your sleeves.',pockets:'Fleece-lined pockets for warm hands.',skirt:'A snow skirt or hem drawcord to seal the bottom.',shell:'A waterproof, windproof shell to protect the insulation.',chin:'A soft chin guard so the zip does not chafe.',length:'Enough length to cover your seat when you sit on a cold bench.'};
function ck(){var tot=0,got=0,miss=[],has=[];all('#ck-f input').forEach(function(i){var w=+i.dataset.w;tot+=w;if(i.checked){got+=w;has.push(i.dataset.k);}else miss.push([w,i.dataset.k]);});var sc=Math.round(got/tot*100);$('ck-s').textContent=sc;$('ck-r').setAttribute('stroke-dashoffset',528-528*sc/100);
 $('ck-t').textContent=sc>=85?'Ready for real winter':sc>=60?'Good, with gaps':sc>=35?'City-cold only':'More jacket than parka';miss.sort(function(a,b){return b[0]-a[0];});
 $('ck-m').innerHTML=miss.slice(0,4).map(function(m){return '<li>'+MSG[m[1]]+'</li>';}).join('')+(miss.length?'':'<li class="ok">Every key feature is there. Wrap up and enjoy the snow.</li>');}
if($('ck-f')){all('#ck-f input').forEach(function(i){i.addEventListener('change',ck);});ck();}
})();
