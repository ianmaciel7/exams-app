/* @ds-bundle: {"format":4,"namespace":"ExamsUI","components":[{"name":"ExamRow"},{"name":"Option"},{"name":"QuestionHeader"},{"name":"AnnulledNotice"},{"name":"NavButtons"}]} */
(function(){var h=React.createElement;
var SHAPES={blob:function(c){return h('svg',{className:'ex-av',viewBox:'0 0 48 48','aria-hidden':true},h('path',{d:'M24 4c11 0 20 8 20 19s-8 21-20 21S4 34 4 23 13 4 24 4z',fill:c}),h('ellipse',{className:'ex-eye',cx:17,cy:21,rx:2.6,ry:3.4,fill:'#fff'}),h('ellipse',{className:'ex-eye',cx:29,cy:20,rx:2.6,ry:3.4,fill:'#fff'}))},
drop:function(c){return h('svg',{className:'ex-av',viewBox:'0 0 48 48','aria-hidden':true},h('path',{d:'M24 3c6 10 18 17 18 28a18 18 0 0 1-36 0C6 20 18 13 24 3z',fill:c}),h('ellipse',{className:'ex-eye',cx:18,cy:29,rx:2.4,ry:3.2,fill:'#fff'}),h('ellipse',{className:'ex-eye',cx:29,cy:28,rx:2.4,ry:3.2,fill:'#fff'}))}};
function ExamRow(p){return h('button',{className:'ex-row',type:'button','aria-pressed':!!p.selected,onClick:p.onClick},SHAPES[p.shape||'blob'](p.color||'#8b5cf6'),h('span',null,h('b',null,p.title),h('small',null,p.meta)))}
function Option(p){return h('button',{className:'ex-opt',type:'button','aria-pressed':!!p.selected,onClick:p.onClick},h('i',null,p.letter),h('span',null,p.children))}
function QuestionHeader(p){return h('div',{className:'ex-qh'},h('span',{className:'ex-pill'},'Questão '+p.number),p.position?h('span',{className:'ex-meta'},p.position):null)}
function AnnulledNotice(p){return h('div',{className:'ex-note',role:'note'},p.children||'Questão anulada — exibida como na prova original, sem gabarito.')}
function NavButtons(p){return h('div',{className:'ex-nav'},h('button',{className:'ex-btn',type:'button',disabled:p.hasPrev===false,onClick:p.onPrev},'← Anterior'),h('button',{className:'ex-btn primary',type:'button',disabled:p.hasNext===false,onClick:p.onNext},'Próxima →'))}
window.ExamsUI={ExamRow:ExamRow,Option:Option,QuestionHeader:QuestionHeader,AnnulledNotice:AnnulledNotice,NavButtons:NavButtons};})();
