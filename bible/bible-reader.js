/* Fresh Universal Bible Reader: KJV + Easy English WEB + Yoruba OYCB.
   Amplified Bible is copyrighted (Lockman); not reproduced. Plain-English
   help below is original study help, clearly labelled not Amplified. */
(function(){
"use strict";
var BOOKS=[["GEN","Genesis","Gẹnẹsisi"],["EXO","Exodus","Eksodu"],["LEV","Leviticus","Lefitiku"],["NUM","Numbers","Numeri"],["DEU","Deuteronomy","Duteronomi"],["JOS","Joshua","Joṣua"],["JDG","Judges","Àwọn Onídàájọ́"],["RUT","Ruth","Rutu"],["1SA","1 Samuel","1 Samueli"],["2SA","2 Samuel","2 Samueli"],["1KI","1 Kings","1 Àwọn Ọba"],["2KI","2 Kings","2 Àwọn Ọba"],["1CH","1 Chronicles","1 Kronika"],["2CH","2 Chronicles","2 Kronika"],["EZR","Ezra","Esra"],["NEH","Nehemiah","Nehemaya"],["EST","Esther","Esteri"],["JOB","Job","Jobu"],["PSA","Psalms","Orin Dafidi"],["PRO","Proverbs","Òwe"],["ECC","Ecclesiastes","Oníwàásù"],["SNG","Song of Solomon","Orin Solomoni"],["ISA","Isaiah","Isaia"],["JER","Jeremiah","Jeremaya"],["LAM","Lamentations","Ẹkún Jeremaya"],["EZK","Ezekiel","Esekieli"],["DAN","Daniel","Danieli"],["HOS","Hosea","Hosea"],["JOL","Joel","Joeli"],["AMO","Amos","Amosi"],["OBA","Obadiah","Obadaya"],["JON","Jonah","Jona"],["MIC","Micah","Mika"],["NAM","Nahum","Nahumu"],["HAB","Habakkuk","Habakuku"],["ZEP","Zephaniah","Sefanaya"],["HAG","Haggai","Hagai"],["ZEC","Zechariah","Sekaraya"],["MAL","Malachi","Malaki"],["MAT","Matthew","Matiu"],["MRK","Mark","Marku"],["LUK","Luke","Luku"],["JHN","John","Johanu"],["ACT","Acts","Ìṣe Àwọn Aposteli"],["ROM","Romans","Romu"],["1CO","1 Corinthians","1 Korinti"],["2CO","2 Corinthians","2 Korinti"],["GAL","Galatians","Galatia"],["EPH","Ephesians","Efesu"],["PHP","Philippians","Filipi"],["COL","Colossians","Kolose"],["1TH","1 Thessalonians","1 Tesalonika"],["2TH","2 Thessalonians","2 Tesalonika"],["1TI","1 Timothy","1 Timotiu"],["2TI","2 Timothy","2 Timotiu"],["TIT","Titus","Titu"],["PHM","Philemon","Filemoni"],["HEB","Hebrews","Heberu"],["JAS","James","Jakọbu"],["1PE","1 Peter","1 Peteru"],["2PE","2 Peter","2 Peteru"],["1JN","1 John","1 Johanu"],["2JN","2 John","2 Johanu"],["3JN","3 John","3 Johanu"],["JUD","Jude","Juda"],["REV","Revelation","Ìfihàn"]];
var TRANS={kjv:"King James (KJV)",web:"Easy English (WEB)",yor:"Yorùbá (OYCB)"};
var GLOSS={thou:"you",thee:"you",thy:"your",thine:"your/yours",ye:"you all",hath:"has",doth:"does",saith:"says",verily:"truly",lo:"look",behold:"look, see",whence:"from where",whither:"to where",hither:"here",thither:"there",nay:"no",yea:"yes",peradventure:"perhaps",wherefore:"therefore/why",therefore:"so",forasmuch:"because",inasmuch:"since",lest:"so that not",wroth:"angry",raiment:"clothing",brethren:"brothers and sisters",kindred:"family/relatives",seed:"descendants/offspring",flesh:"body/human nature",iniquity:"sin/wrongdoing",transgression:"sin, crossing God's line",righteousness:"right standing with God",justified:"declared right with God",sanctified:"set apart as holy",redeemed:"bought back, rescued",covenant:"solemn promise/agreement",grace:"God's free favour",mercy:"compassion, not giving deserved punishment",wrath:"righteous anger",blessed:"favoured by God, happy",repent:"turn away from sin to God",believe:"trust",abide:"remain, stay",dwell:"live",smitten:"struck",slain:"killed",begat:"became father of",gat:"got",spake:"spoke",wist:"knew",durst:"dared",oft:"often",nigh:"near",afar:"far away",hence:"from here",ere:"before",whosoever:"whoever",whatsoever:"whatever",howbeit:"however",albeit:"although",notwithstanding:"despite",betwixt:"between",amongst:"among",whilst:"while",seeketh:"seeks",giveth:"gives",cometh:"comes",goeth:"goes",maketh:"makes",taketh:"takes",speaketh:"speaks",heareth:"hears",seeth:"sees",knoweth:"knows",loveth:"loves",liveth:"lives",dieth:"dies",riseth:"rises",standeth:"stands",sitteth:"sits",walketh:"walks",worketh:"works",prayeth:"prays",calleth:"calls",sendeth:"sends",bringeth:"brings",leadeth:"leads",keepeth:"keeps",holdeth:"holds",showeth:"shows",teacheth:"teaches",preacheth:"preaches",healeth:"heals",saveth:"saves",judgeth:"judges",reigneth:"reigns",dwelleth:"dwells",remaineth:"remains",continueth:"continues",followeth:"follows",serveth:"serves",worshippeth:"worships",offereth:"offers",answereth:"answers",asketh:"asks",crieth:"cries",rejoiceth:"rejoices",weepeth:"weeps",sleepeth:"sleeps",eateth:"eats",drinketh:"drinks",writeth:"writes",readeth:"reads",singeth:"sings",danceth:"dances",fighteth:"fights",falleth:"falls",groweth:"grows",beareth:"bears/carries",bringeth:"brings",casteth:"casts/throws",draweth:"draws",filleth:"fills",openeth:"opens",shutteth:"shuts",putteth:"puts",setteth:"sets",layeth:"lays",lifteth:"lifts",raiseth:"raises",turneth:"turns",passeth:"passes",entereth:"enters",departeth:"departs",returneth:"returns",tarrieth:"waits/stays",waiteth:"waits",looketh:"looks",watcheth:"watches",listeneth:"listens",remembereth:"remembers",forgeteth:"forgets",understandeth:"understands",thinketh:"thinks",hopeth:"hopes",trusteth:"trusts",feareth:"fears",hateth:"hates",desireth:"desires",needeth:"needs",wanteth:"wants/lacks",lacketh:"lacks",suffreth:"suffers",endureth:"endures",overcometh:"overcomes",conquereth:"conquers",destroyeth:"destroys",buildeth:"builds",planteth:"plants",soweth:"sows",reapeth:"reaps",gathereth:"gathers",scattereth:"scatters",bindeth:"binds",looseth:"loosens",breaketh:"breaks",cutteth:"cuts",killeth:"kills",woundeth:"wounds",cureth:"cures",cleaneth:"cleans",washeth:"washes",anointeth:"anoints",crowneth:"crowns",honoureth:"honours",glorifieth:"glorifies",praiseeth:"praises",thanketh:"thanks",blesseth:"blesses",curseth:"curses",swears:"swears",promiseth:"promises",commandeth:"commands",obeyeth:"obeys",rebelleth:"rebels",sinneth:"sins",confesseth:"confesses",forgiveth:"forgives",pardoneth:"pardons",comforteth:"comforts",strengtheneth:"strengthens",helpeth:"helps",protecteth:"protects",defendeth:"defends",delivereth:"delivers",rescueth:"rescues",guideth:"guides",directeth:"directs",instructeth:"instructs",warneth:"warns",correcteth:"corrects",chasteneth:"disciplines",punisheth:"punishes",rewardeth:"rewards",crowneth_again:"crowns"};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function plainHelp(text){
  var found=[],seen={};
  text.replace(/[A-Za-z']+/g,function(w){var k=w.toLowerCase().replace(/'s$/,"");if(GLOSS[k]&&!seen[k]){seen[k]=1;found.push(w+" = "+GLOSS[k])}return w});
  return found;
}
window.mountFreshBible=function(el,opts){
  opts=opts||{};
  var loadPack=opts.loadPack; // async (tid,code)->pack
  var state={book:"GEN",ch:1,mode:"parallel",font:18,strong:false,packs:{},sel:null,searching:false};
  try{var saved=JSON.parse(localStorage.getItem("freshBiblePos")||"null");if(saved){state.book=saved.book||"GEN";state.ch=saved.ch||1;state.mode=saved.mode||"parallel";state.font=saved.font||18}}catch(e){}
  var marks={};try{marks=JSON.parse(localStorage.getItem("freshBibleMarks")||"{}")}catch(e){}
  el.innerHTML='<style>'+
  '.fb{font-family:system-ui,Arial,sans-serif;line-height:1.65}.fb button{cursor:pointer;border-radius:12px;padding:10px 12px;font-weight:700;border:1px solid #ffffff33;background:#ffffff14;color:inherit}.fb button.on{background:linear-gradient(90deg,#ff8a00,#ff004c);color:#fff}.fb input,.fb select{padding:11px;border-radius:12px;font-size:16px;max-width:100%}.fb .row{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.fb .books{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:7px}.fb .books button{text-align:left;min-height:48px}.fb .verse{padding:10px 12px;border-radius:14px;margin:8px 0;background:#ffffff0d;border:1px solid #ffffff1f}.fb .verse.sel{outline:2px solid #ff8a00}.fb .vn{font-weight:900;color:#ffb347;margin-right:8px}.fb .par{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(max-width:640px){.fb .par{grid-template-columns:1fr}}.fb .col{padding:10px;border-radius:12px;background:#00000022}.fb .col h4{margin:0 0 6px}.fb .small{font-size:13px;opacity:.85}.fb .hl{background:#ffd54d33}.fb textarea{width:100%;min-height:70px;border-radius:12px;padding:10px;font-size:16px}'+
  '</style><div class="fb">'+
  '<h2>📖 Fresh Universal Bible Offline</h2>'+
  '<p class="small">King James 66 books · 1,189 chapters · 31,102 verses · 789,642 words counted in this pack. Yorùbá and Easy English beside it, verse by verse. Works offline after packs load once.</p>'+
  '<div class="row"><input id="fbRef" placeholder="Go to: John 3:16, Johanu 3, Genesis 1, Ifihan 22" style="flex:2;min-width:200px"><button id="fbGo">Go</button></div>'+
  '<div class="row"><input id="fbQ" placeholder="Search words in Bible, e.g. light, ìmọ́lẹ̀, shepherd" style="flex:2;min-width:200px"><select id="fbQT"><option value="kjv">KJV</option><option value="web">Easy English</option><option value="yor">Yorùbá</option></select><button id="fbSearch">Search</button></div>'+
  '<div class="row" id="fbModes">'+
  [["kjv","King James"],["web","Easy English"],["yor","Yorùbá"],["parallel","KJV + Yorùbá"],["all","KJV + Easy + Yorùbá"]].map(function(m){return '<button data-mode="'+m[0]+'">'+m[1]+'</button>'}).join("")+
  '</div>'+
  '<div class="row"><button id="fbOT">Old Testament</button><button id="fbNT">New Testament</button><button id="fbMarks">★ My bookmarks</button><button id="fbWar">⚔️ Weapons of Warfare & Declarations</button><button id="fbAbout">Sources & licence</button><button id="fbFontM">A-</button><button id="fbFontP">A+</button></div>'+
  '<div id="fbBooks"></div><div id="fbChaps" class="row"></div>'+
  '<div class="row"><button id="fbPrev">← Previous chapter</button><button id="fbListen">🔊 Listen chapter</button><button id="fbStop">Stop voice</button><button id="fbNext">Next chapter →</button></div>'+
  '<div id="fbOut"></div><div id="fbSel"></div></div>';
  var $=function(s){return el.querySelector(s)};
  function savePos(){try{localStorage.setItem("freshBiblePos",JSON.stringify({book:state.book,ch:state.ch,mode:state.mode,font:state.font}))}catch(e){}}
  function saveMarks(){try{localStorage.setItem("freshBibleMarks",JSON.stringify(marks))}catch(e){}}
  function bookName(code){var b=BOOKS.filter(function(x){return x[0]===code})[0];return b?b[1]:code}
  function bookYor(code){var b=BOOKS.filter(function(x){return x[0]===code})[0];return b?b[2]:code}
  async function pack(tid,code){
    var k=tid+"/"+code;
    if(state.packs[k])return state.packs[k];
    var p=await loadPack(tid,code);state.packs[k]=p;return p;
  }
  function chapterOf(p,ch){return p.chapters.filter(function(c){return c.c===ch})[0]||p.chapters[0]}
  function verseText(p,ch,v){var c=chapterOf(p,ch);if(!c)return "";var i=c.n.indexOf(v);return i>=0?c.v[i]:""}
  function renderBooks(testament){
    var list=BOOKS.filter(function(b,i){return testament==="NT"?i>=39:i<39});
    $("#fbBooks").innerHTML='<h3>'+(testament==="NT"?"New Testament · Májẹ̀mú Tuntun":"Old Testament · Májẹ̀mú Láéláé")+'</h3><div class="books">'+list.map(function(b){return '<button data-book="'+b[0]+'" class="'+(b[0]===state.book?"on":"")+'">'+esc(b[1])+'<br><span class="small">'+esc(b[2])+'</span></button>'}).join("")+'</div>';
    el.querySelectorAll("[data-book]").forEach(function(btn){btn.onclick=function(){state.book=btn.dataset.book;state.ch=1;state.sel=null;renderBooks(testament);render()}});
  }
  async function renderChaps(){
    var p=await pack("kjv",state.book);
    $("#fbChaps").innerHTML='<b>'+esc(bookName(state.book))+' · '+esc(bookYor(state.book))+' chapter:</b> '+p.chapters.map(function(c){return '<button data-ch="'+c.c+'" class="'+(c.c===state.ch?"on":"")+'">'+c.c+'</button>'}).join("");
    el.querySelectorAll("[data-ch]").forEach(function(btn){btn.onclick=function(){state.ch=+btn.dataset.ch;state.sel=null;render()}});
  }
  function modes(){return state.mode==="parallel"?["kjv","yor"]:state.mode==="all"?["kjv","web","yor"]:[state.mode]}
  async function render(){
    savePos();
    el.querySelectorAll("[data-mode]").forEach(function(b){b.classList.toggle("on",b.dataset.mode===state.mode)});
    $("#fbOut").innerHTML='<p>Loading '+esc(bookName(state.book))+' '+state.ch+'…</p>';
    try{
      var tids=modes(),packs={};
      for(var i=0;i<tids.length;i++)packs[tids[i]]=await pack(tids[i],state.book);
      var base=chapterOf(packs[tids[0]],state.ch);
      var html='<h3 style="font-size:24px">'+esc(bookName(state.book))+' '+state.ch+' · '+esc(bookYor(state.book))+' '+state.ch+'</h3>';
      html+=base.n.map(function(v,idx){
        var key=state.book+" "+state.ch+":"+v, mk=marks[key]||{};
        var cols=tids.map(function(tid){
          var txt=verseText(packs[tid],state.ch,v);
          var strong="";
          if(state.strong&&tid==="kjv"&&packs.kjv.strong&&packs.kjv.strong[state.ch+":"+v])strong='<div class="small">Strong: '+esc(packs.kjv.strong[state.ch+":"+v].join(", "))+'</div>';
          return '<div class="col"><h4>'+TRANS[tid]+'</h4><div style="font-size:'+state.font+'px">'+esc(txt||"— verse numbering differs in this translation —")+'</div>'+strong+'</div>';
        }).join("");
        return '<div class="verse '+(mk.hl?"hl":"")+(state.sel===v?" sel":"")+'" data-v="'+v+'"><span class="vn">'+v+'</span>'+(mk.bm?"★ ":"")+(tids.length>1?'<div class="par">'+cols+'</div>':cols)+'</div>';
      }).join("");
      $("#fbOut").innerHTML=html;
      el.querySelectorAll(".verse").forEach(function(d){d.onclick=function(){state.sel=+d.dataset.v;renderSel();el.querySelectorAll(".verse").forEach(function(x){x.classList.toggle("sel",+x.dataset.v===state.sel)})}});
      await renderChaps();
      if(state.sel)renderSel();
    }catch(e){
      $("#fbOut").innerHTML='<p>Bible pack could not load here. Open Fresh Universal live app once online so packs cache for offline, or use the standalone Fresh Universal Bible file. ('+esc(e.message||e)+')</p>';
    }
  }
  async function renderSel(){
    if(!state.sel){$("#fbSel").innerHTML="";return}
    var key=state.book+" "+state.ch+":"+state.sel, mk=marks[key]||{};
    var kjv=await pack("kjv",state.book), web=await pack("web",state.book), yor=await pack("yor",state.book);
    var kt=verseText(kjv,state.ch,state.sel), wt=verseText(web,state.ch,state.sel), yt=verseText(yor,state.ch,state.sel);
    var help=plainHelp(kt);
    var strong=(kjv.strong&&kjv.strong[state.ch+":"+state.sel])?kjv.strong[state.ch+":"+state.sel].join(", "):"";
    $("#fbSel").innerHTML='<div class="verse sel"><h3>'+esc(key)+' · '+esc(bookYor(state.book))+' '+state.ch+':'+state.sel+'</h3>'+
    '<p><b>KJV:</b> '+esc(kt)+'</p><p><b>Easy English (WEB):</b> '+esc(wt)+'</p><p lang="yo"><b>Yorùbá:</b> '+esc(yt)+'</p>'+
    '<p><b>Plain understanding help</b> <span class="small">(original study help, not Amplified Bible)</span>: '+(help.length?esc(help.join(" · ")):"Read the Easy English and Yorùbá lines above beside the KJV; they carry the same verse in today's language.")+'</p>'+
    (strong?'<p class="small">Hebrew/Greek Strong numbers in KJV pack: '+esc(strong)+' — search these in Intelligent Bible deep study.</p>':"")+
    '<div class="row"><button id="fbBm">'+(mk.bm?"★ Bookmarked":"☆ Bookmark")+'</button><button id="fbHl">'+(mk.hl?"Remove highlight":"Highlight")+'</button><button id="fbListenV">🔊 Listen English</button><button id="fbListenY">🔊 Gbọ́ Yorùbá</button><button id="fbCopy">Copy verse</button><button id="fbStrong">'+(state.strong?"Hide Strong":"Show Strong")+'</button></div>'+
    '<label>My note<textarea id="fbNote" placeholder="Write what God is teaching you here…">'+esc(mk.note||"")+'</textarea></label><div class="row"><button id="fbSaveNote">Save note</button></div>'+
    '<p class="small">Amplified Bible is copyrighted by The Lockman Foundation, so its full text is not copied offline here. Online only, if you choose: <a href="https://www.biblegateway.com/passage/?search='+encodeURIComponent(key)+'&version=AMP" target="_blank" rel="noopener">read this verse in Amplified on BibleGateway</a>.</p></div>';
    $("#fbBm").onclick=function(){mk.bm=!mk.bm;marks[key]=mk;saveMarks();render()};
    $("#fbHl").onclick=function(){mk.hl=!mk.hl;marks[key]=mk;saveMarks();render()};
    $("#fbSaveNote").onclick=function(){mk.note=$("#fbNote").value;marks[key]=mk;saveMarks();alert("Note saved on this device.")};
    $("#fbCopy").onclick=function(){var t=key+" KJV: "+kt+"\nEasy English: "+wt+"\nYoruba: "+yt;if(navigator.clipboard)navigator.clipboard.writeText(t);alert("Verse copied.")};
    $("#fbStrong").onclick=function(){state.strong=!state.strong;render()};
    $("#fbListenV").onclick=function(){speak(kt,"en-GB")};
    $("#fbListenY").onclick=function(){speak(yt,"yo-NG")};
    $("#fbSel").scrollIntoView({behavior:"smooth",block:"nearest"});
  }
  function speak(text,lang){
    try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=0.92;
    var voices=speechSynthesis.getVoices();var v=voices.filter(function(x){return x.lang&&x.lang.toLowerCase().startsWith(lang.slice(0,2))})[0];if(v)u.voice=v;
    speechSynthesis.speak(u);}catch(e){alert("Voice is not available on this device/browser.")}
  }
  function norm(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim()}
  function parseRef(q){
    q=q.trim();var m=q.match(/^(.+?)\s+(\d+)(?:\s*[:.]\s*(\d+))?$/);if(!m)return null;
    var name=norm(m[1]);
    var aliases={psalm:"PSA",psalms:"PSA",orin:"PSA",song:"SNG",revelations:"REV",ifihan:"REV",gen:"GEN",exod:"EXO",matt:"MAT",mk:"MRK",lk:"LUK",jn:"JHN",johanu:"JHN",romu:"ROM",jakobu:"JAS"};
    var code=aliases[name];
    if(!code){for(var i=0;i<BOOKS.length;i++){if(norm(BOOKS[i][1])===name||norm(BOOKS[i][2])===name||BOOKS[i][0].toLowerCase()===name){code=BOOKS[i][0];break}}}
    if(!code){for(var j=0;j<BOOKS.length;j++){if(norm(BOOKS[j][1]).startsWith(name)||norm(BOOKS[j][2]).startsWith(name)){code=BOOKS[j][0];break}}}
    if(!code)return null;
    return {book:code,ch:+m[2],v:m[3]?+m[3]:null};
  }
  $("#fbGo").onclick=function(){var r=parseRef($("#fbRef").value);if(!r){alert("Type like John 3:16 or Johanu 3");return}state.book=r.book;state.ch=r.ch;state.sel=r.v;renderBooks(BOOKS.findIndex(function(b){return b[0]===r.book})>=39?"NT":"OT");render()};
  $("#fbRef").onkeydown=function(e){if(e.key==="Enter")$("#fbGo").click()};
  el.querySelectorAll("[data-mode]").forEach(function(b){b.onclick=function(){state.mode=b.dataset.mode;render()}});
  $("#fbOT").onclick=function(){renderBooks("OT")};
  $("#fbNT").onclick=function(){renderBooks("NT")};
  $("#fbFontM").onclick=function(){state.font=Math.max(14,state.font-1);render()};
  $("#fbFontP").onclick=function(){state.font=Math.min(28,state.font+1);render()};
  async function step(dir){
    var p=await pack("kjv",state.book);var max=p.chapters.length;
    if(dir>0){if(state.ch<max)state.ch++;else{var i=BOOKS.findIndex(function(b){return b[0]===state.book});if(i<65){state.book=BOOKS[i+1][0];state.ch=1}}}
    else{if(state.ch>1)state.ch--;else{var j=BOOKS.findIndex(function(b){return b[0]===state.book});if(j>0){state.book=BOOKS[j-1][0];var pp=await pack("kjv",state.book);state.ch=pp.chapters.length}}}
    state.sel=null;render();
  }
  $("#fbPrev").onclick=function(){step(-1)};
  $("#fbNext").onclick=function(){step(1)};
  $("#fbStop").onclick=function(){try{speechSynthesis.cancel()}catch(e){}};
  $("#fbListen").onclick=async function(){
    var tid=state.mode==="yor"?"yor":"kjv";var p=await pack(tid,state.book);var c=chapterOf(p,state.ch);
    speak(bookName(state.book)+" chapter "+state.ch+". "+c.v.join(" "),tid==="yor"?"yo-NG":"en-GB");
  };
  $("#fbMarks").onclick=function(){
    var keys=Object.keys(marks).filter(function(k){return marks[k].bm||marks[k].hl||marks[k].note});
    $("#fbOut").innerHTML='<h3>★ My bookmarks, highlights and notes</h3>'+(keys.length?keys.map(function(k){return '<div class="verse"><button data-ref="'+esc(k)+'">'+esc(k)+'</button> '+(marks[k].note?esc(marks[k].note):"")+'</div>'}).join(""):'<p>None yet. Tap a verse, then Bookmark.</p>');
    el.querySelectorAll("[data-ref]").forEach(function(b){b.onclick=function(){var r=parseRef(b.dataset.ref);if(r){state.book=r.book;state.ch=r.ch;state.sel=r.v;render()}}});
  };
  $("#fbAbout").onclick=function(){
    $("#fbOut").innerHTML='<h3>Sources and licence</h3>'+
    '<p><b>King James Version</b> 1769 standardized text via eBible.org / CrossWire. Public domain in most of the world; printing or importing printed copies in the United Kingdom is under Crown letters patent. Pack count: 66 books, 1,189 chapters, 31,102 verses, 789,642 words by this app counting rule.</p>'+
    '<p><b>Easy English: World English Bible (WEB)</b> via eBible.org. Public domain modern English. This is the lawful easy-understanding full text beside KJV.</p>'+
    '<p lang="yo"><b>Bíbélì Mímọ́ ní Èdè Yorùbá Òde-Òní</b> — Biblica Open Yoruba Contemporary Bible 2017. Copyright © 2009, 2017 Biblica, Inc. Used under Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0). Original work available free at biblica.com and open.bible. This pack is an adaptation (split into book files for offline reading); Biblica does not necessarily endorse this app. Share adaptations under CC BY-SA 4.0.</p>'+
    '<p><b>Amplified Bible:</b> Copyright © The Lockman Foundation. Full text is not reproduced offline without a licence. Lockman allows limited quotation (up to 1,000 verses, not a complete book, not stored beyond that in an electronic retrieval system); a full offline Amplified pack needs written permission from Lockman/Zondervan. Until licensed, use Easy English + Yorùbá + plain help here, or the online Amplified link on a verse.</p>';
  };
  $("#fbSearch").onclick=async function(){
    var q=$("#fbQ").value.trim();if(q.length<3){alert("Type at least 3 letters to search.");return}
    var tid=$("#fbQT").value,nq=norm(q),results=[];
    $("#fbOut").innerHTML='<p>Searching '+TRANS[tid]+' book by book…</p>';
    for(var i=0;i<BOOKS.length&&results.length<100;i++){
      var p=await pack(tid,BOOKS[i][0]);
      p.chapters.forEach(function(c){c.v.forEach(function(txt,idx){if(results.length<100&&norm(txt).indexOf(nq)>=0)results.push({book:BOOKS[i][0],ch:c.c,v:c.n[idx],txt:txt})})});
      $("#fbOut").innerHTML='<p>Searching… '+BOOKS[i][1]+' · '+results.length+' found</p>';
    }
    $("#fbOut").innerHTML='<h3>Search: '+esc(q)+' in '+TRANS[tid]+' ('+results.length+(results.length>=100?"+, first 100":"")+')</h3>'+results.map(function(r){return '<div class="verse"><button data-sref="'+r.book+' '+r.ch+':'+r.v+'">'+esc(bookName(r.book))+' '+r.ch+':'+r.v+'</button><div style="font-size:'+state.font+'px">'+esc(r.txt)+'</div></div>'}).join("");
    el.querySelectorAll("[data-sref]").forEach(function(b){b.onclick=function(){var r=parseRef(b.dataset.sref);state.book=r.book;state.ch=r.ch;state.sel=r.v;render()}});
  };

  /* Weapons of Warfare and Declarations */
  function warData(){return window.FRESH_WARFARE||{categories:[]}}
  function warCard(c){
    var mk=marks["war:"+c.id]||{};
    return '<div class="verse"><h3>'+esc(c.title)+(mk.bm?" ★":"")+'</h3>'+
    '<p><b>Recognise the signs:</b> '+esc(c.signs)+'</p>'+
    c.scriptures.map(function(sc){return '<p><b>'+esc(sc.ref)+' (KJV, Bible text):</b> '+esc(sc.kjv)+'</p><p lang="yo"><b>'+esc(sc.ref)+' (Yorùbá, Bible text):</b> '+esc(sc.yor)+'</p>'}).join("")+
    '<p><b>Declaration</b> <span class="small">(my words based on Scripture, not Bible text)</span>: '+esc(c.declaration)+'</p>'+
    '<p><b>Prayer:</b> '+esc(c.prayer)+'</p>'+
    '<p><b>Wise action today:</b> '+esc(c.action)+'</p>'+
    '<p><b>Honest caution:</b> '+esc(c.caution)+'</p>'+
    '<div class="row"><button data-warlisten="'+c.id+'">🔊 Listen declaration</button><button data-warshare="'+c.id+'">Share</button><button data-warbm="'+c.id+'">'+(mk.bm?"★ Bookmarked":"☆ Bookmark battle")+'</button></div></div>';
  }
  function warBind(){
    el.querySelectorAll("[data-war]").forEach(function(b){b.onclick=function(){var c=warData().categories.filter(function(x){return x.id===b.dataset.war})[0];$("#fbOut").innerHTML=warCard(c);warBind();$("#fbOut").scrollIntoView({behavior:"smooth"})}});
    el.querySelectorAll("[data-warlisten]").forEach(function(b){b.onclick=function(){var c=warData().categories.filter(function(x){return x.id===b.dataset.warlisten})[0];speak(c.title+". "+c.scriptures.map(function(s){return s.ref+". "+s.kjv}).join(" ")+" Declaration. "+c.declaration+" Prayer. "+c.prayer,"en-GB")}});
    el.querySelectorAll("[data-warshare]").forEach(function(b){b.onclick=function(){var c=warData().categories.filter(function(x){return x.id===b.dataset.warshare})[0];var t=c.title+"\n"+c.scriptures.map(function(s){return s.ref+" KJV: "+s.kjv+"\nYoruba: "+s.yor}).join("\n")+"\nDeclaration: "+c.declaration+"\nPrayer: "+c.prayer+"\nFresh Universal Bible";if(navigator.share)navigator.share({title:c.title,text:t}).catch(function(){});else if(navigator.clipboard){navigator.clipboard.writeText(t);alert("Copied. Paste to WhatsApp or anywhere.")}}});
    el.querySelectorAll("[data-warbm]").forEach(function(b){b.onclick=function(){var k="war:"+b.dataset.warbm;marks[k]=marks[k]||{};marks[k].bm=!marks[k].bm;saveMarks();var c=warData().categories.filter(function(x){return x.id===b.dataset.warbm})[0];$("#fbOut").innerHTML=warCard(c);warBind()}});
  }
  function renderWar(filter){
    var cats=warData().categories;
    var day=Math.floor(Date.now()/86400000);
    var today=cats[day%cats.length], tonight=cats[(day+7)%cats.length];
    var week=[0,1,2,3,4,5,6].map(function(i){return cats[(day+i)%cats.length]});
    var list=cats.filter(function(c){return !filter||norm(c.title+" "+c.keywords+" "+c.signs).indexOf(norm(filter))>=0});
    $("#fbOut").innerHTML='<h3>⚔️ Weapons of Warfare and Declarations</h3>'+
    '<p class="small">Scripture is Bible text. Declaration and prayer are your words based on Scripture, labelled clearly. No prosperity guarantee, no fear manipulation. Jesus is central. Get medical, legal or professional help where relevant.</p>'+
    '<div class="row"><input id="fbWarQ" placeholder="Search by feeling or need: fear, debt, sleep, marriage…" style="flex:2;min-width:200px" value="'+esc(filter||"")+'"><button id="fbWarGo">Search battles</button></div>'+
    '<div class="verse"><h4>☀️ Morning battle today: '+esc(today.title)+'</h4><p>'+esc(today.declaration)+'</p><button data-war="'+today.id+'">Open morning battle</button></div>'+
    '<div class="verse"><h4>🌙 Night battle tonight: '+esc(tonight.title)+'</h4><p>'+esc(tonight.declaration)+'</p><button data-war="'+tonight.id+'">Open night battle</button></div>'+
    '<div class="verse"><h4>🗓️ 7-day battle plan</h4>'+week.map(function(c,i){return '<p>Day '+(i+1)+': <button data-war="'+c.id+'">'+esc(c.title)+'</button></p>'}).join("")+'</div>'+
    '<h4>All battles ('+list.length+')</h4><div class="books">'+list.map(function(c){return '<button data-war="'+c.id+'">'+esc(c.title)+'</button>'}).join("")+'</div>';
    warBind();
    var go=$("#fbWarGo");if(go)go.onclick=function(){renderWar($("#fbWarQ").value)};
    var q=$("#fbWarQ");if(q)q.onkeydown=function(e){if(e.key==="Enter")renderWar(q.value)};
  }
  $("#fbWar").onclick=function(){renderWar("")};
  renderBooks(BOOKS.findIndex(function(b){return b[0]===state.book})>=39?"NT":"OT");
  render();
};
})();
