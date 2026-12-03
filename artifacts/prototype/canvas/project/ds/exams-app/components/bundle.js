/* @ds-bundle: {"format":4,"namespace":"ExamsUI","components":[{"name":"AnimatedCharacter"},{"name":"ExamMark"},{"name":"ExamRow"},{"name":"Sidebar"},{"name":"AppShell"},{"name":"TopBar"},{"name":"EmptyState"},{"name":"NavigatorModal"},{"name":"QuestionNavigator"},{"name":"NavButtons"},{"name":"ThemeToggle"},{"name":"Button"},{"name":"Switch"},{"name":"EntityLink"},{"name":"EntityTrail"},{"name":"EntityPreview"},{"name":"EntityHeader"},{"name":"QuestionHeader"},{"name":"Option"},{"name":"AnnulledNotice"},{"name":"Badge"},{"name":"AnswerFeedback"},{"name":"ProgressSummary"},{"name":"Question"},{"name":"Pagination"},{"name":"BackToTop"}]} */
(function(){var h=React.createElement;
var EYES=function(x1,y1,x2,y2){return [h('ellipse',{key:1,className:'ex-eye',cx:x1,cy:y1,rx:2.8,ry:4,fill:'#fff',transform:'rotate(-12 '+x1+' '+y1+')'}),h('ellipse',{key:2,className:'ex-eye',cx:x2,cy:y2,rx:2.8,ry:4,fill:'#fff',transform:'rotate(-12 '+x2+' '+y2+')'})]};
var SH={dot:['M24 3C35.6 3 45 12.4 45 24S35.6 45 24 45 3 35.6 3 24 12.4 3 24 3z',[18,22,30,21]],blob:['M24 3C36 3 45 12 45 24S37 45 24 45 3 36 3 24 12 3 24 3z',[18,19,30,18]],drop:['M24 2c7 11 20 18 20 29a20 20 0 0 1-40 0C4 20 17 13 24 2z',[18,29,30,28]],cloud:['M14 18a9 9 0 0 1 16-5 9 9 0 0 1 14 8 9 9 0 0 1-4 17H14A10 10 0 0 1 14 18z',[19,26,30,25]],square:['M12 4h24a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8V12a8 8 0 0 1 8-8z',[18,20,30,19]]};
function AnimatedCharacter(p){var ref=React.useRef(null),inst=React.useRef(null),sh=SH[p.shape||'dot']||SH.dot,col=p.color||'#8b5cf6',cls=p.className?'ex-av '+p.className:'ex-av',st=p.size?{width:p.size,height:p.size}:undefined;React.useEffect(function(){var svg=ref.current;if(!svg||!window.ExamsCharacter)return;var c=window.ExamsCharacter.create(svg,{seed:p.seed,compact:p.compact,static:p.static});inst.current=c;return function(){inst.current=null;c.destroy()}},[p.seed,p.compact,p.static]);return h('svg',{ref:ref,className:cls,style:st,viewBox:'0 0 48 48','aria-hidden':true,onClick:p.onClick||p.interactive?function(e){if(inst.current&&!p.static)inst.current.squash();if(p.onClick)p.onClick(e)}:undefined},h('g',{className:'b'},h('path',{d:sh[0],fill:col}),h('g',{className:'ex-look'},EYES.apply(null,sh[1]))))}
function ExamMark(p){return h('svg',{className:'ex-exam-mark'+(p.className?' '+p.className:''),style:{color:p.color||'var(--ex-violet)',width:p.size||40,height:p.size||40},viewBox:'0 0 48 48','aria-hidden':true,focusable:'false'},h('g',{className:'ex-exam-mark-paper'},h('path',{d:'M12 4h18l9 9v27a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z',fill:'currentColor'}),h('path',{d:'M30 4v9h9',fill:'none',stroke:'#fff',strokeWidth:2,strokeLinejoin:'round',opacity:.8}),h('path',{d:'M15 20h3m4 0h10M15 27h3m4 0h10M15 34h3m4 0h7',fill:'none',stroke:'#fff',strokeWidth:2.5,strokeLinecap:'round'})))}
function ExamRow(p){return h('button',{className:'ex-row',type:'button','aria-pressed':!!p.selected,onClick:p.onClick},h(ExamMark,{color:p.color}),h('span',null,h('b',null,p.title),h('small',null,p.meta)))}
function Option(p){var snip=React.useState(0),sn=snip[0];var st=p.state||(p.selected?'selected':'idle'),elim=st==='eliminated',off=st==='disabled'||elim||p.disabled;var btn=h('button',{className:'ex-opt','data-state':st,type:'button','aria-pressed':st==='selected','aria-disabled':off||undefined,onClick:off?undefined:p.onClick,onContextMenu:p.onEliminate?function(e){e.preventDefault();if(!p.disabled&&st!=='correct'&&st!=='incorrect')p.onEliminate()}:undefined},h('i',null,p.letter),h('span',{className:'ex-ot'},p.children),st==='correct'?h('b',{className:'ex-flag','aria-label':'Correta'},'✓'):st==='incorrect'?h('b',{className:'ex-flag','aria-label':'Incorreta'},'✕'):null);if(!p.onEliminate)return btn;var locked=!!p.disabled||st==='correct'||st==='incorrect';return h('div',{className:'ex-opt-row'},h('button',{type:'button',className:'ex-opt-elim',disabled:locked,title:elim?'Restaurar alternativa':'Eliminar alternativa','aria-label':(elim?'Restaurar':'Eliminar')+' alternativa '+p.letter,onClick:function(e){e.stopPropagation();if(!locked){snip[1](sn+1);p.onEliminate()}}},h('svg',{key:sn,className:sn?'ex-snip':undefined,width:16,height:16,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.75,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('g',{className:'ex-blade-a'},h('circle',{cx:6,cy:6,r:3}),h('path',{d:'M8.12 8.12 12 12'}),h('path',{d:'M14.8 14.8 20 20'})),h('g',{className:'ex-blade-b'},h('circle',{cx:6,cy:18,r:3}),h('path',{d:'M20 4 8.12 15.88'})))),btn)}
function Button(p){var v=p.variant||'secondary',cls='ex-btn'+(v==='primary'?' primary':v==='ghost'?' ghost':v==='icon'?' icon':'')+(p.size==='sm'?' sm':'')+(p.className?' '+p.className:'');return h('button',{type:p.type||'button',className:cls,disabled:!!p.disabled,'aria-label':p.ariaLabel,'aria-pressed':p.pressed!=null?!!p.pressed:undefined,'aria-expanded':p.expanded!=null?!!p.expanded:undefined,onClick:p.onClick},p.children)}
function Switch(p){var lbl=p.label||'Correção automática',shortLbl=p.compactLabel||'Auto';return h('button',{type:'button',role:'switch',className:'ex-switch'+(p.className?' '+p.className:''),'aria-checked':!!p.checked,'aria-label':lbl,disabled:!!p.disabled,onClick:function(){if(!p.disabled&&p.onChange)p.onChange(!p.checked)}},h('span',{className:'ex-switch-track','aria-hidden':true},h('i',{className:'ex-switch-thumb'})),h('span',{className:'ex-switch-full','aria-hidden':true},lbl),h('span',{className:'ex-switch-short','aria-hidden':true},shortLbl))}
function Badge(p){var tone=p.tone||'neutral',st=p.accentColor?{'--ex-badge-c':p.accentColor}:undefined;return h('span',{className:'ex-badge'+(p.className?' '+p.className:''),'data-tone':tone,style:st},p.icon?h('span',{'aria-hidden':true},p.icon):null,p.children)}
var ENT_LABEL={concurso:'Concurso',prova:'Prova',banca:'Banca',orgao:'Órgão',cargo:'Cargo',especialidade:'Especialidade',disciplina:'Disciplina',assunto:'Assunto',subassunto:'Subassunto'};
function EntityLink(p){if(!p.onOpen)return h('span',{className:'ex-prop'},p.children);return h('button',{type:'button',className:'ex-elink','data-inferred':p.inferred?'true':undefined,'aria-haspopup':p.popup?'dialog':undefined,'aria-expanded':p.expanded!=null?!!p.expanded:undefined,onClick:function(e){p.onOpen(e.currentTarget)}},p.children,p.inferred?h('span',{className:'ex-sr'},' (classificação inferida)'):null)}
function EntityTrail(p){var out=[];(p.items||[]).forEach(function(it,i){if(i>0)out.push(h('span',{key:'s'+i,className:'ex-trail-sep','aria-hidden':true},it.sep||'›'));out.push(h(EntityLink,{key:it.id||i,inferred:it.inferred,popup:!!p.popup,expanded:p.popup&&p.onOpen&&it.linked!==false?p.openId===it.id:undefined,onOpen:p.onOpen&&it.linked!==false?function(el){p.onOpen(it,el)}:undefined},it.label))});return h('div',{className:'ex-trail',role:'group','aria-label':p.label},out)}
function EntityPreview(p){var e=p.entity,ref=React.useRef(null),cs=React.useState(false),closing=cs[0],setClosing=cs[1],ps=React.useState(null),pos=ps[0],setPos=ps[1];
function close(why){if(closing)return;setClosing(true);var d=matchMedia('(prefers-reduced-motion: reduce)').matches?0:120;setTimeout(function(){if(p.onClose)p.onClose(why)},d)}
React.useLayoutEffect(function(){function place(){var a=p.anchor,el=ref.current;if(!a||!el)return;if(innerWidth<=900){setPos(null);return}var r=a.getBoundingClientRect(),w=el.offsetWidth,hh=el.offsetHeight,left=Math.max(12,Math.min(r.left,innerWidth-w-12)),top=r.bottom+6;if(top+hh>innerHeight-12&&r.top-6-hh>12)top=r.top-6-hh;setPos({left:left,top:top})}place();addEventListener('resize',place);addEventListener('scroll',place,true);return function(){removeEventListener('resize',place);removeEventListener('scroll',place,true)}},[p.anchor,e&&e.id]);
React.useEffect(function(){if(ref.current)ref.current.focus({preventScroll:true})},[]);
React.useEffect(function(){function key(ev){if(ev.key==='Escape'){ev.preventDefault();close('escape')}}function down(ev){var t=ev.target;if(ref.current&&ref.current.contains(t))return;if(t&&t.closest&&t.closest('.ex-elink'))return;close('outside')}document.addEventListener('keydown',key);document.addEventListener('pointerdown',down);return function(){document.removeEventListener('keydown',key);document.removeEventListener('pointerdown',down)}});
if(!e)return null;
var rels=(e.relations||[]).filter(function(r){return r.items&&r.items.length}).map(function(r,i){var links=[];r.items.forEach(function(it,j){links.push(h(EntityLink,{key:it.id,inferred:it.inferred,onOpen:p.onOpen?function(){p.onOpen(it.id)}:undefined},it.label))});return h('div',{key:i,className:'ex-ep-rel'},h('span',{className:'ex-ep-k'},r.label),h('div',{className:'ex-ep-links'},links))});
var props=(e.props||[]).map(function(x,i){return h(React.Fragment,{key:i},h('dt',null,x.label),h('dd',null,x.value))});
return h('div',{ref:ref,className:'ex-ep',role:'dialog','aria-label':(ENT_LABEL[e.type]||'Objeto')+': '+e.name,tabIndex:-1,'data-state':closing?'closing':'open',style:pos||undefined},
h('div',{className:'ex-ep-top'},p.onBack?h('button',{type:'button',className:'ex-ep-btn',onClick:p.onBack,'aria-label':'Voltar para '+(p.backLabel||'objeto anterior')},'←'):null,h('span',{className:'ex-ep-type'},ENT_LABEL[e.type]||e.type),h('button',{type:'button',className:'ex-ep-btn',style:{marginLeft:'auto'},onClick:function(){close('button')},'aria-label':'Fechar'},'✕')),
h('div',{key:e.id,className:'ex-slide',style:{'--ex-from':'8px',display:'grid',gap:10}},
h('div',null,h('h3',{className:'ex-ep-name'},e.name),e.subtitle?h('div',{className:'ex-ep-sub'},e.subtitle):null),
e.inferred?h('div',{className:'ex-ep-note'},h(Badge,{tone:'info'},'Inferida'),h('span',null,e.inferredNote||'Classificação inferida; não consta na prova oficial.')):null,
props.length?h('dl',{className:'ex-ep-props'},props):null,rels,
e.count!=null?h('div',{className:'ex-ep-count'},h('b',null,e.count),' ',e.countLabel||'questões no app'):null))}
function EntityHeader(p){var e=p.entity;if(!e)return null;
var rels=(e.relations||[]).filter(function(r){return r.items&&r.items.length}).map(function(r,i){var links=[];r.items.forEach(function(it){links.push(h(EntityLink,{key:it.id,inferred:it.inferred,onOpen:p.onOpenEntity?function(){p.onOpenEntity(it.id)}:undefined},it.label))});return h('div',{key:i,className:'ex-ep-rel'},h('span',{className:'ex-ep-k'},r.label),h('div',{className:'ex-ep-links'},links))});
var props=(e.props||[]).map(function(x,i){return h(React.Fragment,{key:i},h('dt',null,x.label),h('dd',null,x.value))});
return h('header',{className:'ex-eh ex-rise'},h('span',{className:'ex-ep-type'},ENT_LABEL[e.type]||e.type),h('h2',{className:'ex-eh-name'},e.name),e.subtitle?h('div',{className:'ex-ep-sub'},e.subtitle):null,e.inferred?h('div',{className:'ex-ep-note'},h(Badge,{tone:'info'},'Inferida'),h('span',null,e.inferredNote||'Classificação inferida; não consta na prova oficial.')):null,props.length?h('dl',{className:'ex-ep-props'},props):null,rels.length?h('div',{className:'ex-eh-rels'},rels):null,e.count!=null?h('div',{className:'ex-ep-count'},h('b',null,e.count),' ',e.countLabel||'questões no app'):null)}
function QuestionHeader(p){var s=React.useState(null),open=s[0],setOpen=s[1],trails=p.trails,res=p.resolveEntity,nav=p.onOpenEntity;
var top=h('div',{className:'ex-qh'},h('div',{style:{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}},h('span',{className:'ex-pill'},'Questão '+p.number),!trails&&p.subject?h(Badge,{tone:'accent',accentColor:p.accentColor},p.subject):null,p.status?h(Badge,{tone:p.status.tone,icon:p.status.icon},p.status.label):null),p.position?h('span',{className:'ex-meta'},p.position):null);
if(!trails)return top;
var usePopup=!nav&&!!res;
var cur=usePopup&&open&&res?res(open.stack[open.stack.length-1]):null,prev=usePopup&&open&&open.stack.length>1&&res?res(open.stack[open.stack.length-2]):null;
return h('div',{className:'ex-qh-wrap'},top,trails.map(function(t,i){return h(EntityTrail,{key:i,label:t.label,popup:usePopup,items:(t.items||[]).map(function(it){return Object.assign({},it,{linked:!!(nav||(res&&res(it.id)))})}),openId:usePopup&&open?open.root:undefined,onOpen:nav?function(it){nav(it.id)}:res?function(it,el){setOpen(open&&open.root===it.id?null:{anchor:el,root:it.id,stack:[it.id]})}:undefined})}),
usePopup&&open&&cur?h(EntityPreview,{key:open.root,entity:cur,anchor:open.anchor,backLabel:prev&&prev.name,onBack:prev?function(){setOpen({anchor:open.anchor,root:open.root,stack:open.stack.slice(0,-1)})}:undefined,onOpen:function(id){setOpen({anchor:open.anchor,root:open.root,stack:open.stack.concat(id)})},onClose:function(why){var a=open.anchor;setOpen(null);if(why!=='outside'&&a&&a.focus)a.focus()}}):null)}
function AnnulledNotice(p){return h('div',{className:'ex-note',role:'note'},p.children||'Questão anulada — exibida como na prova original, sem gabarito.')}
function AnswerFeedback(p){var st=p.status||'recorded',icons={correct:'✓',incorrect:'✕',recorded:'i',annulled:'!'};var titles={correct:'Resposta correta',incorrect:'Resposta incorreta',recorded:'Resposta registrada',annulled:'Questão anulada'};return h('div',{className:'ex-fb','data-status':st,role:'status','aria-live':'polite'},h('strong',{'aria-hidden':true,style:{fontSize:16,lineHeight:'20px'}},icons[st]||'i'),h('div',null,h('b',null,p.title||titles[st]),h('span',null,p.description||(p.officialKey?'Gabarito oficial: '+p.officialKey:''))))}
function QuestionNavigator(p){var total=Math.max(0,Math.floor(Number(p.total)||0)),cur=p.current||1,st=p.statuses||{},val=React.useState(''),jump=val[0],setJump=val[1],inputId=React.useRef('ex-qnav-'+Math.random().toString(36).slice(2)).current,labels={correct:'correta',incorrect:'incorreta',recorded:'respondida',annulled:'anulada',unanswered:'pendente'};function go(e){e.preventDefault();var n=Number(jump);if(jump!==''&&Number.isInteger(n)&&n>=1&&n<=total&&p.onSelect){p.onSelect(n);setJump('')}}var cells=[];for(var i=1;i<=total;i++){(function(n){var s=labels[st[n]]?st[n]:'unanswered';cells.push(h('button',{key:n,type:'button',className:'ex-qnav-cell','data-status':s,'aria-current':n===cur?'true':undefined,'aria-label':'Questão '+n+', '+labels[s]+(n===cur?', atual':''),onClick:function(){if(p.onSelect)p.onSelect(n)}},n))})(i)}return h('div',{className:'ex-qnav',role:p.onClose?'dialog':'region','aria-label':'Navegador de questões',onKeyDown:function(e){if(e.key==='Escape'&&p.onClose)p.onClose()}},h('form',{className:'ex-qnav-jump',onSubmit:go},h('label',{htmlFor:inputId},'Ir para questão (1–'+total+')'),h('input',{id:inputId,type:'number',min:1,max:total,step:1,required:true,disabled:!total,value:jump,placeholder:String(cur),onChange:function(e){setJump(e.target.value)}}),h(Button,{type:'submit',variant:'secondary',size:'sm',disabled:!total},'Ir')),h('div',{className:'ex-qnav-grid'},cells),h('div',{className:'ex-qnav-legend'},h('span',null,h('i',{className:'ex-qnav-dot','data-status':'correct'}),'Correta'),h('span',null,h('i',{className:'ex-qnav-dot','data-status':'incorrect'}),'Incorreta'),h('span',null,h('i',{className:'ex-qnav-dot','data-status':'recorded'}),'Respondida'),h('span',null,h('i',{className:'ex-qnav-dot','data-status':'annulled'}),'Anulada'),h('span',null,h('i',{className:'ex-qnav-dot'}),'Pendente')))}
function ProgressSummary(p){var tot=p.total||0,ok=p.correct||0,bad=p.incorrect||0,rec=p.recorded||0,an=p.annulled||0,valid=Math.max(0,tot-an),done=ok+bad+rec,pct=valid?Math.round(done/valid*100):0,acc=(ok+bad)?Math.round(ok/(ok+bad)*100):0;var w=function(n){return valid?(n/valid*100).toFixed(2)+'%':'0%'};return h('div',{className:'ex-prog'},h('div',{className:'ex-prog-top'},h('span',{className:'ex-prog-big'},pct+'%'),h('span',null,done+' de '+valid+' respondidas'),ok+bad>0?h('span',null,'· '+acc+'% de acerto'):null),h('div',{className:'ex-prog-bar','aria-hidden':true},h('i',{style:{width:w(ok),background:'var(--ex-ok)'}}),h('i',{style:{width:w(bad),background:'var(--ex-bad)'}}),h('i',{style:{width:w(rec),background:'var(--ex-info)'}})),h('div',{className:'ex-prog-tiles'},h('div',{className:'ex-prog-tile'},h('b',{className:'ex-ok'},ok),h('span',null,'Corretas')),h('div',{className:'ex-prog-tile'},h('b',{className:'ex-bad'},bad),h('span',null,'Incorretas')),h('div',{className:'ex-prog-tile'},h('b',null,Math.max(0,valid-done)),h('span',null,'Restantes')),h('div',{className:'ex-prog-tile'},h('b',{className:'ex-warn'},an),h('span',null,'Anuladas'))),an>0?h('span',{className:'ex-prog-note'},'Questões anuladas ('+an+') não entram nos denominadores de progresso e acerto.'):null)}
function NavButtons(p){return h('div',{className:'ex-nav'},h(Button,{variant:'secondary',disabled:p.hasPrev===false,onClick:p.onPrev},'← Anterior'),h(Button,{variant:'secondary',disabled:p.hasNext===false,onClick:p.onNext},'Próxima →'))}
var KEY='ex-theme';function getTheme(){var a=document.documentElement.getAttribute('data-theme');return a==='dark'?'dark':'light'}
function setTheme(mode,origin){var root=document.documentElement,apply=function(){root.setAttribute('data-theme',mode);try{localStorage.setItem(KEY,mode)}catch(e){}};
if(matchMedia('(prefers-reduced-motion: reduce)').matches){apply();return}
if(document.startViewTransition&&origin){var r=origin.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));var vt=document.startViewTransition(apply);vt.ready.then(function(){root.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+R+'px at '+x+'px '+y+'px)']},{duration:480,easing:'cubic-bezier(.22,1,.36,1)',pseudoElement:'::view-transition-new(root)'})});return}
root.classList.add('ex-theming');apply();setTimeout(function(){root.classList.remove('ex-theming')},450)}
function ThemeToggle(){var s=React.useState(getTheme()),m=s[0],setM=s[1],mid=React.useRef('ex-tm-'+Math.random().toString(36).slice(2,8)).current;React.useEffect(function(){var root=document.documentElement;var sync=function(){setM(getTheme())};sync();var mo=new MutationObserver(sync);mo.observe(root,{attributes:true,attributeFilter:['data-theme']});return function(){mo.disconnect()}},[]);return h('button',{className:'ex-theme-btn',type:'button','aria-label':m==='dark'?'Usar modo claro':'Usar modo escuro','aria-pressed':m==='dark',onClick:function(e){var n=m==='dark'?'light':'dark';setTheme(n,e.currentTarget);setM(n)}},h('svg',{width:22,height:22,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round','aria-hidden':true},h('defs',null,h('mask',{id:mid},h('rect',{width:24,height:24,fill:'#fff'}),h('circle',{className:'moon-cut',cx:12,cy:12,r:5.5,fill:'#000',stroke:'none'}))),h('g',{className:'rays'},[[12,2,12,4],[12,20,12,22],[2,12,4,12],[20,12,22,12],[4.9,4.9,6.3,6.3],[17.7,17.7,19.1,19.1],[4.9,19.1,6.3,17.7],[17.7,6.3,19.1,4.9]].map(function(l,i){return h('line',{key:i,x1:l[0],y1:l[1],x2:l[2],y2:l[3]})})),h('circle',{className:'sun-core',cx:12,cy:12,r:m==='dark'?7:5,fill:m==='dark'?'currentColor':'none',stroke:m==='dark'?'none':'currentColor',mask:'url(#'+mid+')'})))}
function lookAt(root){root=root||document;function mv(e){[].forEach.call(root.querySelectorAll('.ex-av'),function(a){var r=a.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),m=Math.max(1,Math.hypot(dx,dy)),k=Math.min(2.5,m/40),l=a.querySelector('.ex-look');if(l)l.style.transform='translate('+dx/m*k+'px,'+dy/m*k+'px)'})}document.addEventListener('pointermove',mv);return function(){document.removeEventListener('pointermove',mv)}}
function Question(p){var opts=p.options||[],sup=p.support,locked=!!p.annulled,open=!!p.statsOpen,sid='ex-qs-'+(p.id||p.number);
var fig=function(src,alt,k){return h('figure',{className:'ex-q-fig',key:k},h('img',{src:src,alt:alt,loading:'lazy'}))};
return h('article',{className:'ex-q',id:p.id,'data-n':p.number,'data-focused':p.focused?'true':undefined,'aria-label':'Questão '+p.number,onFocusCapture:p.onFocusQuestion,onPointerDownCapture:p.onFocusQuestion},
h(QuestionHeader,{number:p.number,position:p.position,subject:p.subject,accentColor:p.accentColor,status:p.status,trails:p.trails,resolveEntity:p.resolveEntity,onOpenEntity:p.onOpenEntity}),
!p.trails&&p.topic?h('div',null,h(Badge,{tone:'neutral'},p.topic)):null,
!p.trails&&(p.meta||p.uid)?h('div',{className:'ex-q-meta'},p.meta,p.meta&&p.uid?' · ':null,p.uid?h('span',{className:'ex-q-uid'},p.uid):null):null,
sup?h('details',{className:'ex-q-sup',open:true},h('summary',null,'Texto de apoio'),h('div',{className:'ex-q-text'},sup.text),(sup.images||[]).map(function(s,i){return fig(s,'Figura de apoio',i)})):null,
h('div',{className:'ex-q-text'},p.text),
(p.images||[]).map(function(s,i){return fig(s,'Figura da questão',i)}),
(p.tables||[]).map(function(t,ti){return h('div',{className:'ex-q-tbl',key:ti},t.caption?h('div',{className:'ex-q-cap'},t.caption):null,h('table',null,h('tbody',null,t.rows.map(function(r,ri){return h('tr',{key:ri},r.map(function(c,ci){return h(ri===0?'th':'td',{key:ci},c)}))}))))}),
p.annulled?h(AnnulledNotice):null,
h('ol',{className:'ex-q-opts'},opts.map(function(o){return h('li',{key:o.key},h(Option,{letter:o.key,state:o.state,disabled:o.disabled||locked,onClick:function(){if(p.onPick)p.onPick(o.key)},onEliminate:function(){if(p.onEliminate)p.onEliminate(o.key)}},h('span',null,o.text),o.image?h('img',{className:'ex-q-optimg',src:o.image,alt:'Imagem da alternativa '+o.key,loading:'lazy'}):null))})),
h('div',{className:'ex-q-acts'},h(Button,{variant:'secondary',expanded:open,onClick:p.onToggleStats,className:'ex-q-statsbtn'},'Estatísticas'),h('span',{className:'ex-q-sp'}),p.canRedo?h(Button,{variant:'secondary',onClick:p.onRedo},'Refazer'):null,p.canRespond?h(Button,{variant:'primary',disabled:!!p.respondDisabled,onClick:p.onRespond},'Responder'):null),
p.feedback?h('div',{className:'ex-q-fb ex-rise',key:'fb-'+p.feedback.status},h(AnswerFeedback,{status:p.feedback.status,description:p.feedback.description})):null,
h('div',{className:'ex-q-stats','data-open':open?'true':'false'},h('div',{className:'ex-q-stats-in'},h('ul',{id:sid,className:'ex-q-stats-list',inert:open?undefined:'',tabIndex:-1},(p.stats||[]).map(function(s,i){return h('li',{key:i},h('span',null,s.k),h('b',null,s.v))})))))}
function Pagination(p){var n=Math.max(1,Math.floor(Number(p.pageCount)||1)),cur=Math.min(Math.max(1,Math.floor(Number(p.page)||1)),n),go=function(k){if(k>=1&&k<=n&&k!==cur&&p.onChange)p.onChange(k)};var nums=[];if(n<=7){for(var i=1;i<=n;i++)nums.push(i)}else{nums.push(1);var a=Math.max(2,cur-1),b=Math.min(n-1,cur+1);if(cur<=3){a=2;b=4}if(cur>=n-2){a=n-3;b=n-1}if(a>2)nums.push('…');for(var j=a;j<=b;j++)nums.push(j);if(b<n-1)nums.push('…');nums.push(n)}
return h('nav',{className:'ex-pg','aria-label':p.label||'Paginação de questões'},p.summary?h('span',{className:'ex-pg-sum'},p.summary):null,h('div',{className:'ex-pg-row'},h(Button,{variant:'secondary',size:'sm',disabled:cur<=1,ariaLabel:'Página anterior',onClick:function(){go(cur-1)}},h('span',{'aria-hidden':true},'←'),h('span',{className:'ex-pg-txt'},' Anterior')),h('div',{className:'ex-pg-nums'},nums.map(function(x,i){return x==='…'?h('span',{key:'e'+i,className:'ex-pg-gap','aria-hidden':true},'…'):h('button',{key:x,type:'button',className:'ex-pg-n','aria-current':x===cur?'page':undefined,'aria-label':'Página '+x,onClick:function(){go(x)}},x)})),h(Button,{variant:'secondary',size:'sm',disabled:cur>=n,ariaLabel:'Próxima página',onClick:function(){go(cur+1)}},h('span',{className:'ex-pg-txt'},'Próxima '),h('span',{'aria-hidden':true},'→'))))}
function Sidebar(p){var capId=React.useRef('ex-side-cap-'+Math.random().toString(36).slice(2,8)).current,items=p.items||[];return h('aside',{className:'ex-side'+(p.className?' '+p.className:'')},p.brand!==false?h('div',{className:'ex-side-brand'},p.brand||'Exams',p.showThemeToggle!==false?h(ThemeToggle):null):null,p.heading!==false?h('h2',{className:'ex-side-cap',id:capId},p.heading||'Concursos'):null,h('nav',{className:'ex-side-list','aria-labelledby':p.heading!==false?capId:undefined,'aria-label':p.heading===false?(p.ariaLabel||'Concursos'):undefined},items.length?items.map(function(it,i){return h('div',{key:it.id||it.title||it.name||i,className:'ex-side-item'},h(ExamRow,{title:it.title||it.name,meta:it.meta||it.sub,color:it.color,selected:!!(it.selected!=null?it.selected:it.sel),onClick:it.onClick||it.open}),(it.progress||it.prog)?h('span',{className:'ex-side-prog'},it.progress||it.prog):null)}):p.children))}
function TopBar(p){return h('header',{className:'ex-topbar'+(p.className?' '+p.className:'')},p.onBack?h('div',{className:'ex-topbar-back','data-always':p.alwaysShowBack?'true':undefined},h(Button,{variant:'icon',ariaLabel:p.backLabel||'Voltar',onClick:p.onBack},'←')):null,p.markColor?h(ExamMark,{color:p.markColor,size:p.markSize||40}):null,h('h1',{className:'ex-topbar-title'},h('span',null,p.title),p.subtitle?h('small',null,p.subtitle):null),p.onAutoCheckChange?h('div',{className:'ex-topbar-auto'},h(Switch,{checked:!!p.autoCheck,onChange:p.onAutoCheckChange})):null,p.onToggleNav?h('div',{id:p.navButtonId},h(Button,{variant:'secondary',expanded:!!p.navOpen,onClick:p.onToggleNav},p.navLabel||'Questões')):null,p.children)}
function EmptyState(p){var items=p.items||[];return h('div',{className:'ex-empty'+(p.className?' '+p.className:'')},h(ExamMark,{color:p.markColor||'var(--ex-violet)',size:p.markSize||88}),h('h1',null,p.title||'Escolha um concurso'),p.description!==false?h('p',null,p.description||'Selecione uma prova para resolver as questões originais.'):null,items.length?h('div',{className:'ex-empty-cards'},items.map(function(it,i){return h(ExamRow,{key:it.id||it.title||it.name||i,title:it.title||it.name,meta:it.meta||it.cargo,color:it.color,onClick:it.onClick||it.open})})):p.children)}
function NavigatorModal(p){return h('div',{className:'ex-navmodal'+(p.className?' '+p.className:''),onClick:function(e){if(e.target===e.currentTarget&&p.onClose)p.onClose()}},h('div',{className:'ex-navmodal-box'},h(ProgressSummary,{total:p.total,correct:p.correct,incorrect:p.incorrect,recorded:p.recorded,annulled:p.annulled}),h(QuestionNavigator,{total:p.total,current:p.current,statuses:p.statuses,onSelect:p.onSelect,onClose:p.onClose})))}
function AppShell(p){var st={};if(p.width!=null)st.width=p.width;if(p.height!=null)st.height=p.height;return h('div',{className:'ex-shell'+(p.className?' '+p.className:''),'data-phone':p.phone?'true':undefined,'data-reading':p.reading?'true':undefined,style:st},h('div',{className:'ex-shell-app'},p.sidebar,p.children))}
function BackToTop(p){var thr=p.threshold!=null?Math.max(0,Number(p.threshold)):320,lbl=p.label||'Voltar ao topo',s=React.useState(false),vis=s[0],setVis=s[1],btnRef=React.useRef(null);
function getTarget(){var t=p.target;if(typeof t==='string')return document.querySelector(t);if(t&&t.current)return t.current;if(t&&t.nodeType===1)return t;return window}
function readTop(el){return !el?0:(el===window?(window.scrollY||document.documentElement.scrollTop||0):el.scrollTop||0)}
React.useEffect(function(){var t=p.target;var sync=function(el){var cur=el||getTarget();setVis(readTop(cur)>thr)};
sync();
if(typeof t==='string'){
  var onDocScroll=function(ev){var el=ev.target;if(el&&el.nodeType===1&&el.matches&&el.matches(t))sync(el)};
  document.addEventListener('scroll',onDocScroll,true);
  var mo=window.MutationObserver?new MutationObserver(function(){sync()}):null;
  var root=btnRef.current&&btnRef.current.parentNode?btnRef.current.parentNode:document.body;
  if(mo&&root)mo.observe(root,{childList:true,subtree:true});
  return function(){document.removeEventListener('scroll',onDocScroll,true);if(mo)mo.disconnect()}
}
var el=getTarget();if(!el)return;
var onScroll=function(){sync(el)};
el.addEventListener('scroll',onScroll,{passive:true});
return function(){el.removeEventListener('scroll',onScroll)}
},[p.target,thr]);
function goTop(){var el=getTarget();if(!el)return;var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(btnRef.current&&btnRef.current.closest&&btnRef.current.closest('.ex-reduce'))reduce=true;if(el.scrollTo){el.scrollTo({top:0,behavior:reduce?'auto':'smooth'})}else if(el!==window){el.scrollTop=0}if(p.onClick)p.onClick()}
return h('button',{ref:btnRef,type:'button',className:'ex-btt'+(p.className?' '+p.className:''),'data-visible':vis?'true':'false',title:lbl,'aria-label':lbl,'aria-hidden':!vis||undefined,tabIndex:vis?0:-1,onClick:goTop},h('svg',{width:18,height:18,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:'m18 15-6-6-6 6'})))}
window.ExamsUI={lookAt:lookAt,setTheme:setTheme,getTheme:getTheme,ThemeToggle:ThemeToggle,AnimatedCharacter:AnimatedCharacter,Avatar:AnimatedCharacter,ExamMark:ExamMark,Button:Button,Switch:Switch,Badge:Badge,ExamRow:ExamRow,Sidebar:Sidebar,AppShell:AppShell,TopBar:TopBar,EmptyState:EmptyState,NavigatorModal:NavigatorModal,Option:Option,EntityLink:EntityLink,EntityTrail:EntityTrail,EntityPreview:EntityPreview,EntityHeader:EntityHeader,QuestionHeader:QuestionHeader,AnnulledNotice:AnnulledNotice,AnswerFeedback:AnswerFeedback,QuestionNavigator:QuestionNavigator,ProgressSummary:ProgressSummary,NavButtons:NavButtons,Question:Question,Pagination:Pagination,BackToTop:BackToTop};})();
/* Character engine (embedded copy of character.js) */
/* Exams App procedural character engine v0.1 (proposal, not approved).
   Own implementation; framework-free classic script. Drives an SVG built like .ex-av:
   <svg class="ex-av"><g class="b"><path/><g class="ex-look"><ellipse class="ex-eye"/><ellipse class="ex-eye"/></g></g></svg>
   Usage: const c = ExamsCharacter.create(svgEl, { seed: 'DATAPREV 2026' }); c.destroy(); */
(function () {
  var STEP = 1 / 120;                       // fixed physics step (120 Hz), semi-implicit Euler
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function prng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function Spring(k, c, x) { this.k = k; this.c = c; this.x = x || 0; this.v = 0; this.t = x || 0; }
  Spring.prototype.step = function (dt) { var a = -this.k * (this.x - this.t) - this.c * this.v; this.v += a * dt; this.x += this.v * dt; };
  function inOut(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

  var WEIGHTS = { blink: 5, glance: 4, expression: 2, bob: 2, tilt: 1, hop: 1 };
  var EXPR = { neutral: 1, wide: 1.18, squint: .5, happy: .55, sleepy: .42 };
  var BLINK_MS = 260, CLOSE_AT = .45, DOUBLE_P = .14;

  var all = [], raf = 0, last = 0, acc = 0, io = null, listening = false, ptr = { x: 0, y: 0, at: -1e9 };
  var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  function Char(svg, o) {
    o = o || {}; this.svg = svg; this.rnd = prng(hash(o.seed == null ? Math.random() : o.seed));
    this.body = svg.querySelector('.b') || svg; this.look = svg.querySelector('.ex-look');
    this.eyes = [].slice.call(svg.querySelectorAll('.ex-eye')).map(function (e) { return { el: e, cx: +e.getAttribute('cx'), cy: +e.getAttribute('cy') }; });
    this.compact = o.compact != null ? !!o.compact : (svg.getBoundingClientRect().width || 48) < 48;
    this.amp = this.compact ? 1.4 : 2.5;
    this.gx = new Spring(180, 20); this.gy = new Spring(180, 20);        // gaze
    this.sq = new Spring(260, 12); this.tilt = new Spring(120, 10); this.hop = new Spring(200, 11); this.ex = new Spring(220, 22, 1);
    this.blinkT = -1; this.onClosed = null; this.again = 0; this.bag = []; this.lastAct = '';
    this.wait = this.rnd() * 3;                                             // random initial phase
    this.visible = true; this.static = !!o.static || mq.matches; this.dead = false;
    svg.classList.add('ex-live'); all.push(this); this.watch(); this.draw();
  }
  Char.prototype.watch = function () { var s = this; if (window.IntersectionObserver) { io = io || new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.__ex && (e.target.__ex.visible = e.isIntersecting); }); }); this.svg.__ex = this; io.observe(this.svg); } };
  Char.prototype.refill = function () {          // weighted shuffle bag, no immediate repeat
    var b = [], k, n; for (k in WEIGHTS) for (n = 0; n < WEIGHTS[k]; n++) b.push(k);
    for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(this.rnd() * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t; }
    this.bag = b;
  };
  Char.prototype.next = function () {
    if (!this.bag.length) this.refill();
    var i = this.bag.length - 1; while (i > 0 && this.bag[i] === this.lastAct) i--;
    var a = this.bag.splice(i, 1)[0]; this.lastAct = a; this.wait = .9 + this.rnd() * 3.9; this.run(a);
  };
  Char.prototype.pick = function (arr) { return arr[Math.floor(this.rnd() * arr.length)]; };
  Char.prototype.blink = function (onClosed) { if (this.blinkT >= 0) return; this.blinkT = 0; this.onClosed = onClosed || null; this.again = (!this.compact && this.rnd() < DOUBLE_P) ? 1 : 0; };
  Char.prototype.run = function (a) {
    var r = this.rnd.bind(this), self = this, pointerBusy = performance.now() - ptr.at < 1800;
    if (a === 'blink') return this.blink();
    if (a === 'glance') { if (pointerBusy) return this.blink(); var gx = (r() * 2 - 1) * this.amp, gy = (r() * 2 - 1) * this.amp * .7; if (r() < .4) return this.blink(function () { self.gx.x = self.gx.t = gx; self.gy.x = self.gy.t = gy; }); this.gx.t = gx; this.gy.t = gy; return; }   // 40%: change gaze through the blink
    if (this.compact) return this.blink();
    if (a === 'expression') { var e = this.pick(['wide', 'squint', 'happy', 'sleepy']); var set = function (x) { self.ex.t = EXPR[x]; }; if (r() < .5) this.blink(function () { self.ex.x = self.ex.t = EXPR[e]; self.exName = e; }); else set(e); this.exHold = 1 + r() * 1.5; return; }
    if (a === 'bob') { this.hop.v = -28; return; }
    if (a === 'tilt') { this.tilt.t = (r() < .5 ? -1 : 1) * (4 + r() * 8); this.tiltHold = .8 + r() * .8; return; }
    if (a === 'hop') { this.hop.v = -40 - r() * 20; this.sq.v = 5; return; }
  };
  Char.prototype.squash = function () { this.sq.v = 14; this.hop.v = -70; };
  Char.prototype.react = function (kind) { if (this.static || mq.matches || kind !== 'correct') return; this.ex.t = EXPR.happy; this.exHold = 1.2; this.squash(); };
  Char.prototype.setExpression = function (n) { this.ex.t = EXPR[n] || 1; };
  Char.prototype.setStatic = function (b) { this.static = !!b; if (b) this.rest(); };
  Char.prototype.rest = function () { [this.gx, this.gy, this.sq, this.tilt, this.hop].forEach(function (s) { s.x = s.t = 0; s.v = 0; }); this.ex.x = this.ex.t = 1; this.blinkT = -1; this.draw(); };
  Char.prototype.update = function (dt) {
    var self = this;
    if (this.blinkT >= 0) {
      var prev = this.blinkT; this.blinkT += dt * 1000 / BLINK_MS;
      if (prev < CLOSE_AT && this.blinkT >= CLOSE_AT && this.onClosed) { this.onClosed(); this.onClosed = null; }
      if (this.blinkT >= 1) { this.blinkT = -1; if (this.again) { this.again = 0; this.gap = .12; } }
    }
    if (this.gap > 0 && (this.gap -= dt) <= 0) { this.gap = 0; this.blinkT = 0; }
    this.wait -= dt; if (this.wait <= 0) this.next();
    if (this.exHold != null && (this.exHold -= dt) <= 0) { this.exHold = null; this.ex.t = 1; }
    if (this.tiltHold != null && (this.tiltHold -= dt) <= 0) { this.tiltHold = null; this.tilt.t = 0; }
    var live = performance.now() - ptr.at < 1800;
    if (live) { var r = this.svg.getBoundingClientRect(), dx = ptr.x - (r.left + r.width / 2), dy = ptr.y - (r.top + r.height / 2), m = Math.max(1, Math.hypot(dx, dy)), k = Math.tanh(m / 120) * this.amp; this.gx.t = dx / m * k; this.gy.t = dy / m * k; }
    [this.gx, this.gy, this.sq, this.tilt, this.hop, this.ex].forEach(function (s) { s.step(dt); });
  };
  Char.prototype.draw = function () {
    var open = 1; if (this.blinkT >= 0) { var t = this.blinkT; open = t < CLOSE_AT ? 1 - inOut(t / CLOSE_AT) : inOut((t - CLOSE_AT) / (1 - CLOSE_AT)); }
    var sy = Math.max(.08, open * this.ex.x), sq = this.sq.x;
    this.body.setAttribute('transform', 'translate(24 24) translate(0 ' + (this.hop.x * 2).toFixed(2) + ') rotate(' + this.tilt.x.toFixed(2) + ') scale(' + (1 + sq * .06).toFixed(3) + ' ' + (1 - sq * .06).toFixed(3) + ') translate(-24 -24)');
    if (this.look) this.look.setAttribute('transform', 'translate(' + this.gx.x.toFixed(2) + ' ' + this.gy.x.toFixed(2) + ')');
    this.eyes.forEach(function (e) { e.el.setAttribute('transform', 'rotate(-12 ' + e.cx + ' ' + e.cy + ') translate(' + e.cx + ' ' + e.cy + ') scale(1 ' + sy.toFixed(3) + ') translate(' + -e.cx + ' ' + -e.cy + ')'); });
  };
  Char.prototype.destroy = function () { this.dead = true; if (io) io.unobserve(this.svg); this.svg.classList.remove('ex-live'); all = all.filter(function (c) { return c !== this; }, this); };

  function onMove(e) { ptr.x = e.clientX; ptr.y = e.clientY; ptr.at = performance.now(); }
  function frame(now) {
    raf = 0; if (document.hidden) { last = 0; return schedule(); }
    var dt = last ? Math.min(.1, (now - last) / 1000) : STEP; last = now; acc += dt;
    var steps = 0; while (acc >= STEP && steps++ < 12) { all.forEach(function (c) { if (c.visible && !c.static && !c.dead) c.update(STEP); }); acc -= STEP; }
    all.forEach(function (c) { if (c.visible && !c.static && !c.dead) c.draw(); });
    schedule();
  }
  function schedule() { if (!raf && all.some(function (c) { return !c.static && !c.dead; })) raf = requestAnimationFrame(frame); }
  function start() { if (!listening) { listening = true; document.addEventListener('pointermove', onMove, { passive: true }); document.addEventListener('visibilitychange', function () { last = 0; schedule(); }); if (mq.addEventListener) mq.addEventListener('change', function () { all.forEach(function (c) { c.setStatic(mq.matches); }); schedule(); }); } schedule(); }
  window.ExamsCharacter = { create: function (svg, o) { var c = new Char(svg, o); start(); return c; }, prng: prng, hash: hash, Spring: Spring, EXPRESSIONS: EXPR };
})();

window.ExamsUI.createCharacter=window.ExamsCharacter.create;
