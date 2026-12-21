
:root{--bg:#0A0C11;--bg2:#10131A;--ink:#EDEEF2;--muted:#8D93A3;--line:rgba(255,255,255,.1);--acc:#B58CFF;--vio:#7C6CFF;--serif:"Bricolage Grotesque",system-ui,sans-serif;--sans:"Newsreader",Georgia,serif;--mono:"JetBrains Mono",ui-monospace,Menlo,monospace;--ease:cubic-bezier(.2,.7,.2,1);box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
html{scroll-behavior:smooth;scroll-padding-top:90px;background:var(--bg)}
*,*::before,*::after{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:400 1.12rem/1.7 var(--sans);-webkit-font-smoothing:antialiased;overflow-x:clip}
body.loading{overflow:hidden}
body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;background:radial-gradient(600px circle at var(--cx,70%) var(--cy,10%),rgba(124,108,255,.14),transparent 60%),radial-gradient(900px circle at 0% 100%,rgba(181,140,255,.05),transparent 60%)}
a{color:inherit}main,footer,.marq{position:relative;z-index:1}
:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.wrap{max-width:1240px;margin:0 auto;padding:0 clamp(1.25rem,4vw,3rem)}
.mono{font:400 1rem/1.4 var(--sans);color:var(--muted)}
.mono b{color:var(--acc);font-weight:500}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
#bar{position:fixed;top:0;left:0;right:0;height:3px;background:var(--acc);transform:scaleX(0);transform-origin:0 50%;z-index:70}
.cur{position:fixed;left:0;top:0;width:36px;height:36px;margin:-18px 0 0 -18px;border:1.5px solid var(--acc);border-radius:50%;pointer-events:none;z-index:80;opacity:0;transition:width .25s,height .25s,margin .25s,opacity .3s,background .25s}
.cur.on{opacity:1}.cur.big{width:68px;height:68px;margin:-34px 0 0 -34px;background:rgba(181,140,255,.12)}
.nav{position:fixed;top:0;left:0;right:0;z-index:60;display:flex;align-items:center;gap:1.5rem;padding:.85rem clamp(1.25rem,4vw,3rem);padding-top:calc(.85rem + env(safe-area-inset-top,0px));border-bottom:1px solid var(--line);background:rgba(10,12,17,.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);transition:transform .5s var(--ease)}
.nav nav{margin-left:auto}.nav ul{gap:clamp(1.2rem,3vw,2.8rem)}
.nav.hide{transform:translateY(-100%)}
.nav a{text-decoration:none;font-size:.9rem}.nav .br{font:700 1.05rem var(--serif)}
.nav ul{display:flex;gap:1.3rem;list-style:none;margin:0;padding:0}
.nav li a{color:var(--muted);transition:color .25s}.nav li a:hover{color:var(--ink)}
.pill{display:inline-block;padding:.55rem 1.1rem;border-radius:999px;background:var(--acc);color:#0A0C11!important;font-weight:600;transition:transform .25s var(--ease)}
@media (max-width:760px){.nav{flex-wrap:wrap;height:auto}.nav nav{order:3;width:100%;overflow-x:auto}.nav ul{display:flex;justify-content:space-between;gap:.9rem;font-size:.85rem}}

.hero{padding:clamp(6.5rem,12vh,8rem) 0 3rem;text-align:center}
.eyebrow{display:inline-flex;gap:.6rem;align-items:center;margin-bottom:1.6rem}
.eyebrow::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--acc);box-shadow:0 0 12px var(--acc)}
.top{--sw:clamp(320px,38vw,580px);display:grid;grid-template-columns:1fr var(--sw) 1fr;align-items:center;column-gap:clamp(.8rem,2vw,2rem)}
.nm{position:relative;z-index:2;display:flex;justify-content:center;gap:.28em;margin:-.5em 0 0;pointer-events:none}.w1,.w2{font:800 clamp(2.6rem,8.2vw,7.6rem)/1 var(--serif);letter-spacing:-.05em;overflow:hidden;padding:.05em .02em .12em}
.w1{text-align:right}.w2{text-align:left;color:transparent;-webkit-text-stroke:1.5px var(--ink)}
.w1 span,.w2 span{display:inline-block;transform:translateY(110%);transition:transform 1.1s var(--ease);transition-delay:calc(var(--i)*60ms + .25s)}
.in .w1 span,.in .w2 span{transform:none}
.sw{position:relative;width:100%}
.stage{position:relative;z-index:1;aspect-ratio:1/1;--split:50%;filter:drop-shadow(0 0 50px rgba(124,108,255,.28));-webkit-mask-image:linear-gradient(#000 84%,transparent);mask-image:linear-gradient(#000 84%,transparent)}
.face{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center}
.face [data-ph]{width:100%;height:100%;display:flex;align-items:flex-end;justify-content:center}
.face svg,.face img{width:92%;height:auto;max-height:100%;object-fit:cover;display:block}
.face-l{color:#EDEEF2;clip-path:inset(0 calc(100% - var(--split)) 0 0)}
.face-r{color:#EDEEF2;clip-path:inset(0 0 0 var(--split))}

.art-l,.art-r{position:absolute;inset:0;pointer-events:none}
.art-l{background-image:linear-gradient(rgba(20,22,28,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(20,22,28,.08) 1px,transparent 1px);background-size:30px 30px}
.art-l svg{position:absolute;inset:0;width:100%;height:100%}
.art-l .c{stroke-dasharray:900;stroke-dashoffset:900;transition:stroke-dashoffset 2.2s .7s var(--ease)}.in .art-l .c{stroke-dashoffset:0}
.art-r{margin:0;padding:1.4rem 1.1rem;font:400 .7rem/1.7 var(--mono);color:rgba(190,200,255,.5);white-space:pre;overflow:hidden}
.art-r em{font-style:normal;color:var(--acc)}
.face img.ph{width:100%;height:100%;max-height:none;object-fit:cover;object-position:50% 5%}


.divider{position:absolute;top:0;bottom:0;left:var(--split);width:2px;margin-left:-1px;background:var(--acc);box-shadow:0 0 16px var(--acc);z-index:3}
.ready .face,.ready .divider{transition:clip-path .8s var(--ease),left .8s var(--ease),top .8s var(--ease)}
.chip{position:absolute;z-index:4;padding:.35rem .8rem;border:1px solid var(--line);border-radius:999px;background:rgba(14,16,22,.75);backdrop-filter:blur(8px);font:500 .72rem var(--mono);letter-spacing:.04em;animation:fl 6s ease-in-out infinite alternate}
.chip:nth-of-type(2){animation-delay:-2s}.chip:nth-of-type(3){animation-delay:-4s}
@keyframes fl{to{transform:translateY(-12px)}}
.chip i{color:var(--acc);font-style:normal}
.divider::after{content:"↔";position:absolute;top:50%;left:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:var(--acc);color:#0A0C11;display:grid;place-items:center;font:600 14px var(--sans)}
.co{position:absolute;z-index:5;bottom:1rem;display:flex;align-items:center;gap:.7rem;padding:.5rem 1rem .5rem .5rem;border:1px solid var(--line);border-radius:999px;background:rgba(10,12,17,.82);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:var(--ink);opacity:0;transform:translateY(14px) scale(.96);transition:opacity .4s var(--ease),transform .5s var(--ease);pointer-events:none;white-space:nowrap}
.co-l{left:1rem}.co-r{right:1rem}.co.show{opacity:1;transform:none}
.face .co .ic{width:2.1rem;height:2.1rem;max-height:none;padding:.28rem}
.co b{display:block;font:600 .95rem/1.15 var(--sans)}.co small{display:block;font:500 .62rem var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--acc)}
.hint{margin:1.1rem 0 0;text-align:center;transition:opacity .6s}.hint.gone{opacity:0}
.deco-l{position:absolute;left:-34%;bottom:4%;width:62%;height:42%;background:radial-gradient(circle at 45% 50%,rgba(237,238,242,.28),transparent 62%);filter:blur(26px);opacity:0;transition:opacity .9s var(--ease);pointer-events:none}
.deco-r{position:absolute;left:64%;top:56%;margin:0;font:400 clamp(.7rem,1vw,.92rem)/1.75 var(--mono);color:rgba(190,200,255,.5);white-space:pre;opacity:0;transition:opacity .9s var(--ease);pointer-events:none}
.hero.wrap{max-width:1480px}
.tp[data-z=l] .deco-l{opacity:.5}.tp[data-z=r] .deco-r{opacity:.55}
@media (max-width:800px){.deco-l,.deco-r{display:none}}
@media (max-width:800px){.divider::after{transform:rotate(90deg)}.co{bottom:.7rem}.co-l{left:.6rem}.co-r{right:.6rem}}
.sd{opacity:0;transition:opacity .6s var(--ease),transform .7s var(--ease)}
.sd-l{text-align:right;transform:translateX(24px)}.sd-r{text-align:left;transform:translateX(-24px)}
.sdt{margin:0;font:700 clamp(2.2rem,4.6vw,4.4rem)/1.05 var(--serif);letter-spacing:-.025em}
.sd-r .sdt{font:500 clamp(1.7rem,3.2vw,3rem)/1.15 var(--mono);font-style:normal;letter-spacing:-.045em;color:var(--acc)}
.tp[data-z=l] .sd-l,.tp[data-z=r] .sd-r{opacity:1;transform:none}
.lead{max-width:40rem;margin:2.6rem auto 0}
.lead h2{margin:0 0 .6rem;font:600 clamp(1.5rem,3vw,2.3rem)/1.2 var(--serif);letter-spacing:-.02em}
.rot{display:inline-block;height:1.2em;overflow:hidden;vertical-align:bottom;color:var(--acc)}
.rot div{transition:transform .7s var(--ease)}.rot b{display:block;height:1.2em;font-weight:inherit}
.lead p{margin:0 0 1.8rem;color:var(--muted)}
.cta{display:flex;flex-wrap:wrap;gap:.8rem;justify-content:center}
.btn{display:inline-block;padding:.85rem 1.6rem;border:1px solid rgba(255,255,255,.25);border-radius:999px;text-decoration:none;font-weight:600;font-size:.95rem;transition:background .25s,color .25s,border-color .25s,transform .25s var(--ease);will-change:transform}
.btn:hover{background:var(--ink);color:#0A0C11;border-color:var(--ink)}
.btn.p{background:var(--acc);border-color:var(--acc);color:#0A0C11}.btn.p:hover{background:var(--ink);border-color:var(--ink)}
.btn.off{border-style:dashed;color:var(--muted);cursor:not-allowed}.btn.off:hover{background:none;color:var(--muted);border-color:rgba(255,255,255,.25)}
.soc{margin-top:1.4rem;display:flex;gap:1.6rem;justify-content:center}.soc a{color:var(--muted);text-decoration:none;font-size:.9rem;transition:color .25s}.soc a:hover{color:var(--acc)}
.side,.lead,.eyebrow,.chip{opacity:0;transition:opacity 1s var(--ease)}.in .lead,.in .eyebrow,.in .chip{opacity:1;transition-delay:.7s}
@media (max-width:800px){.top{grid-template-columns:1fr 1fr;row-gap:1rem}.sw{grid-column:1/-1;grid-row:1;max-width:440px;justify-self:center}.w1,.w2{font-size:15vw}.sd{grid-row:2}.sd-l,.sd-r{text-align:left;transform:translateY(12px)}.stage{aspect-ratio:1/1}
.face-l{clip-path:inset(0 0 calc(100% - var(--split)) 0)}.face-r{clip-path:inset(var(--split) 0 0 0)}.divider{top:var(--split);bottom:auto;left:0;right:0;width:auto;height:2px;margin:-1px 0 0}.chip{display:none}}

.marq{overflow:hidden;white-space:nowrap;border-block:1px solid var(--line);padding:1rem 0}
.marq div{display:inline-flex;gap:2.2rem;padding-right:2.2rem;font:italic 400 clamp(2.2rem,6vw,4.6rem)/1.15 var(--serif);animation:mq 38s linear infinite}
.marq div:nth-child(even){animation-direction:reverse}
.marq span{color:transparent;-webkit-text-stroke:1px rgba(237,238,242,.6)}.marq span:nth-child(3n){color:var(--ink);-webkit-text-stroke:0}.marq i{color:var(--acc);font-style:normal}
@keyframes mq{to{transform:translateX(-50%)}}
section.blk{padding:clamp(4.5rem,10vw,8rem) 0}
.hd{display:flex;align-items:baseline;gap:1rem;margin-bottom:2.4rem}
h2.t{margin:0;font:600 clamp(2.2rem,5.4vw,4.4rem)/1.05 var(--serif);letter-spacing:-.03em}
.stmt{margin:0;max-width:58rem;font:500 clamp(1.5rem,3.3vw,2.7rem)/1.28 var(--serif);letter-spacing:-.015em}
.stmt .w{color:rgba(237,238,242,.2);transition:color .35s}.stmt .w.on{color:var(--ink)}
.rows{margin-top:3.5rem;border-top:1px solid var(--line)}
.row{display:flex;align-items:baseline;gap:1.4rem;padding:1.2rem 0;border-bottom:1px solid var(--line);font:500 clamp(1.4rem,3vw,2.3rem) var(--serif);transition:padding .45s var(--ease),color .3s}
.row:hover{padding-left:1.4rem;color:var(--acc)}
.learn{margin-top:2rem;display:flex;flex-wrap:wrap;gap:.6rem;align-items:center}
.tag{display:inline-block;padding:.2rem .75rem;border:1px solid var(--line);border-radius:999px;font:500 .72rem/1.7 var(--mono);color:var(--muted)}
.bento{display:grid;grid-template-columns:repeat(6,1fr);gap:1rem}
.bento{display:block;border-top:1px solid var(--line)}.tile{display:grid;grid-template-columns:minmax(140px,1fr) 3fr;gap:.8rem 2rem;align-items:center;padding:1.3rem 0;border-bottom:1px solid var(--line)}
.tile h3.mono{margin:0;font:700 1.15rem/1.3 var(--serif);color:var(--ink)}


.chips{display:flex;flex-wrap:wrap;gap:.6rem}
.sk{display:inline-flex;align-items:center;gap:.6rem;padding:.2rem 1rem .2rem 0;font:500 1rem var(--serif)}
.ic{width:1.7rem;height:1.7rem;flex:none;background:#fff;color:#14161C;border-radius:.5rem;padding:.22rem}
@media (max-width:700px){.tile{grid-template-columns:1fr}}
.stack{position:relative}
.pc{position:sticky;top:calc(84px + var(--n)*26px);display:grid;grid-template-columns:1.25fr 1fr;gap:clamp(1.2rem,3vw,2.6rem);align-items:center;margin-bottom:2rem;padding:clamp(1rem,2vw,1.5rem);border:1px solid var(--line);border-radius:28px;background:var(--bg2);box-shadow:0 -20px 60px -30px #000}
.num{font:italic 400 clamp(3rem,6vw,5rem)/1 var(--serif);color:var(--acc);margin:0}
.pc h3{margin:.2rem 0 .3rem;font:600 clamp(1.9rem,3.6vw,3rem)/1.05 var(--serif);letter-spacing:-.025em}
.pc p{margin:0 0 1rem;color:var(--muted)}.pc .tags{margin-bottom:1.2rem}.pc .tag{margin:0 .3rem .4rem 0}
.acts{display:flex;gap:.7rem;flex-wrap:wrap}.acts .btn{padding:.6rem 1.2rem}
.art{position:relative;display:block;aspect-ratio:16/11;overflow:hidden;border-radius:18px;background:#0E1118;text-decoration:none;transition:transform .35s var(--ease);will-change:transform;--x:50%;--y:50%}
.art .shot{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;transition:transform .9s var(--ease)}.art:hover .shot{transform:scale(1.05)}
.dot{position:absolute;left:0;top:0;z-index:3;width:88px;height:88px;border-radius:50%;background:var(--acc);color:#0A0C11;display:grid;place-items:center;font:600 .72rem var(--mono);text-transform:uppercase;letter-spacing:.06em;transform:translate(var(--x),var(--y)) scale(0);transition:transform .25s var(--ease);pointer-events:none}
@media (hover:hover){.art:hover .dot{transform:translate(var(--x),var(--y)) scale(1)}}
.art-m{display:grid;place-items:center;background:radial-gradient(circle at 50% 40%,#1D2440,#0E1118 70%)}
@media (max-width:820px){.pc{grid-template-columns:1fr;position:relative;top:0}}
.rs{display:flex;flex-wrap:wrap;gap:1.5rem 3rem;align-items:center;justify-content:space-between;padding:clamp(1.6rem,4vw,3rem);border:1px solid var(--line);border-radius:28px;background:linear-gradient(120deg,rgba(124,108,255,.12),rgba(181,140,255,.04))}
.rs h2{margin:0 0 .3rem;font:600 clamp(2rem,4.4vw,3.4rem)/1.05 var(--serif);letter-spacing:-.03em}.rs p{margin:0;color:var(--muted)}
footer{padding:clamp(4.5rem,10vw,8rem) 0 3rem;border-top:1px solid var(--line)}
.big{display:block;font:600 clamp(2.4rem,9vw,8rem)/1 var(--serif);letter-spacing:-.04em;text-decoration:none;margin:1rem 0 2.2rem}
.big span{display:inline-block;background:linear-gradient(var(--acc),var(--acc)) 0 100%/0 .06em no-repeat;transition:background-size .6s var(--ease),color .3s}.big:hover span{background-size:100% .06em;color:var(--acc)}
.mail{font:500 clamp(1rem,2.4vw,1.5rem) var(--sans);color:var(--muted);word-break:break-word}
.fr{display:flex;flex-wrap:wrap;gap:.8rem;margin:2rem 0 4rem}
.cp{display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;padding-top:1.5rem;border-top:1px solid var(--line)}

@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition:none!important;animation:none!important}.rv,.lead,.eyebrow,.chip{opacity:1;transform:none}.w1 span,.w2 span{transform:none}}
.ui{width:1.15em;height:1.15em;flex:none;vertical-align:-.2em}button.pill{border:0;font:inherit;font-weight:600;cursor:pointer;display:inline-flex;gap:.45rem;align-items:center}
.cg{display:grid;grid-template-columns:1fr 1.1fr;gap:clamp(2rem,6vw,5rem)}.cg>div>p{color:var(--muted)}
.cl{display:flex;gap:.9rem;align-items:center;margin-top:1.4rem;text-decoration:none;font-weight:600;overflow-wrap:anywhere}.cl .ui{width:1.5rem;height:1.5rem;color:var(--acc)}.cl small{display:block;color:var(--muted);font-weight:400}
.cf{display:grid;gap:1rem;align-content:start;padding:clamp(1.2rem,3vw,2rem);border:1px solid var(--line);border-radius:24px;min-width:0}.two{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.cf input,.cf select,.cf textarea{width:100%;min-width:0;font:inherit;color:var(--ink);background:rgba(255,255,255,.05);border:1px solid var(--line);border-radius:12px;padding:.85rem 1rem}.cf option{color:#111}.cf textarea{resize:vertical}
.cf .btn{cursor:pointer;font-family:inherit}.fn{margin:0;font-size:.85rem;color:var(--muted);text-align:center}
.ft{text-align:center}.ics{display:flex;justify-content:center;gap:1rem;flex-wrap:wrap;margin-bottom:2.5rem}.ib{display:grid;place-items:center;width:3.2rem;height:3.2rem;border:1px solid var(--line);border-radius:50%;font-size:1.15rem;transition:color .2s,border-color .2s}.ib:hover{color:var(--acc);border-color:var(--acc)}
#toast{position:fixed;left:50%;bottom:calc(1.2rem + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--ink);color:#0A0C11;padding:.8rem 1.2rem;border-radius:99px;opacity:0;pointer-events:none;transition:opacity .25s;z-index:200;white-space:nowrap}#toast.on{opacity:1}
@media (max-width:760px){.cg,.two{grid-template-columns:1fr}}
.hl{font:600 clamp(1.7rem,3.6vw,3rem)/1.15 var(--serif);letter-spacing:-.02em;max-width:22ch;margin:0 auto 1.6rem;text-align:center;text-wrap:balance}
section[id],article[id]{scroll-margin-top:6rem}.blk a.btn{text-align:center}

main{overflow-x:clip}body{overflow-x:clip}
.cover>.hero{position:sticky;top:0;padding:6.5rem 0 2.5rem}.sheet{position:relative;z-index:3;background:var(--bg2);border-radius:32px 32px 0 0;box-shadow:0 -24px 60px rgba(0,0,0,.55);border-top:1px solid var(--line)}
.sheet section.blk{padding:3.5rem 0 4rem}
.top{--sw:clamp(260px,min(38vw,calc(100svh - 330px)),580px)}.w1,.w2{font-size:clamp(2.6rem,min(8.2vw,13svh),7.6rem)}.lead{margin-top:1.8rem}
.pi{display:inline-grid;place-items:center;width:3rem;height:3rem;border-radius:14px;background:rgba(181,140,255,.14);color:var(--acc);margin-bottom:.8rem}.pi svg{width:1.6rem;height:1.6rem}
.sv{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem}.sc{display:flex;flex-direction:column;padding:1.8rem;border:1px solid var(--line);border-radius:22px;background:linear-gradient(165deg,rgba(181,140,255,.1),rgba(255,255,255,.02) 55%);transition:transform .3s,border-color .3s}.sc:hover{transform:translateY(-6px);border-color:var(--acc)}
.sc h3{margin:.2rem 0 .6rem;font:700 1.5rem/1.2 var(--serif)}.sc p{margin:0 0 1rem;font-size:1.1rem;line-height:1.55;color:#C9CCD8}.sc ul{list-style:none;margin:0 0 1.4rem;padding:0}.sc li{padding:.45rem 0;border-top:1px solid var(--line)}.sc li::before{content:"✓";color:var(--acc);margin-right:.6rem}.sc a{margin-top:auto;color:var(--acc);font-weight:600;text-decoration:none}
.wl{display:grid;place-items:center;min-width:0;background:radial-gradient(circle at 20% 10%,#6D4BD8,transparent 55%),radial-gradient(circle at 90% 90%,#1F5F8B,transparent 55%),#0D0F18}
.isle{width:min(82%,340px);padding:1rem 1.2rem;background:#000;border-radius:30px;box-shadow:0 20px 50px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.12);color:#fff}.row1{display:flex;align-items:center;gap:.8rem}.row1 b{width:44px;height:44px;flex:none;border-radius:12px;background:linear-gradient(135deg,var(--acc),#4FB3FF)}.row1 strong,.row1 small{display:block;line-height:1.3}.row1 small{color:#8D93A3;font-size:.75rem}.row1 span{margin-left:auto;display:flex;gap:3px;align-items:center;height:26px}.row1 i{width:3px;height:100%;border-radius:3px;background:var(--acc);animation:eq .9s ease-in-out infinite alternate}.row1 i:nth-child(2n){animation-delay:-.6s}.row1 i:nth-child(3n){animation-delay:-.3s}@keyframes eq{from{transform:scaleY(.25)}}
.bar{height:4px;background:#2A2D38;border-radius:4px;margin:.9rem 0 .5rem}.bar em{display:block;width:58%;height:100%;background:#fff;border-radius:4px}.ctl{text-align:center}
@media (max-width:860px){.sv{grid-template-columns:1fr}}
.sv{grid-template-columns:repeat(2,1fr)}.sk2{color:var(--acc);font-size:.75rem}
.art .shot{opacity:0;transition:opacity .45s,transform .9s var(--ease)}.art:hover .shot,.art:focus-visible .shot{opacity:1}
#art-med,#art-obys{display:grid;place-items:center}
.qr{display:grid;grid-template-columns:repeat(21,1fr);gap:1px;width:42%;aspect-ratio:1;padding:4%;background:#fff;border-radius:10px;position:relative}.qr i{opacity:0;transform:scale(.2)}.qr i.o{background:#0A0C11}.go .qr i{opacity:1;transform:none;transition:opacity .5s,transform .5s var(--ease);transition-delay:calc(var(--d)*18ms)}
.qr::after{content:"";position:absolute;left:-10%;right:-10%;top:0;height:3px;background:var(--acc);box-shadow:0 0 16px var(--acc)}.go .qr::after{animation:scan 1.8s ease-in-out infinite alternate}@keyframes scan{to{top:100%}}
.om{position:relative;width:46%;aspect-ratio:1;display:grid;place-items:center}.om i{position:absolute;inset:0;border:2px solid transparent;border-top-color:var(--acc);border-right-color:rgba(181,140,255,.3);border-radius:50%;animation:spin 3s linear infinite}.om i:nth-child(2){inset:14%;animation:spin 2.2s linear infinite reverse}.om i:nth-child(3){inset:28%;animation-duration:1.6s}.om b{width:22%;aspect-ratio:1;background:linear-gradient(135deg,var(--acc),#4FB3FF);animation:morph 3s ease-in-out infinite alternate}@keyframes spin{to{transform:rotate(360deg)}}@keyframes morph{0%{border-radius:50%}100%{border-radius:12%;transform:rotate(135deg) scale(1.25)}}
@media (hover:none){.art .shot{animation:peek 7s ease-in-out infinite}@keyframes peek{0%,35%{opacity:0}50%,85%{opacity:1}100%{opacity:0}}}
@media (max-width:860px){.sv{grid-template-columns:1fr}}

.lead{transition:opacity .6s,transform .6s,visibility .6s}body.wait .lead{opacity:0!important;visibility:hidden;transform:translateY(32px)}

.cover>.hero{padding-bottom:42svh}
