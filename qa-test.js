const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/shuttlekit/',pretendToBeVisual:true,beforeParse(w){w.addEventListener('error',e=>errors.push(e.message));w.HTMLElement.prototype.scrollIntoView=function(){};}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=el=>el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
// defaults: intermediate balanced 23-25 sweet24; weight 4U; balance even
ok($('tensionOut').textContent==='24 lbs','tension '+$('tensionOut').textContent);
ok($('tensionRange').textContent.includes('23–25'),'range');
ok($('weightOut').textContent.includes('4U'),'weight');
ok($('balanceOut').textContent==='Even balance','balance');
// beginner power: 20-22 minus1 =>19-21 sweet20
d.querySelector('[data-level="beginner"]').click();
d.querySelector('[data-style="power"]').click();
ok($('tensionOut').textContent==='20 lbs','beginner power '+$('tensionOut').textContent);
ok($('weightOut').textContent.includes('5U'),'5U');
ok($('balanceOut').textContent==='Head-heavy','head heavy');
// pro control: 29-32 +1 =>30-33 sweet32 (31.5 rounds 32), frame max30 warn
d.querySelector('[data-level="pro"]').click();
d.querySelector('[data-style="control"]').click();
ok($('tensionOut').textContent==='32 lbs','pro control '+$('tensionOut').textContent);
ok($('tensionNote').textContent.includes('above your frame'),'frame warn');
ok($('balanceOut').textContent==='Head-light','head light');
// back to intermediate balanced
d.querySelector('[data-level="intermediate"]').click();
d.querySelector('[data-style="balanced"]').click();
ok($('tensionOut').textContent==='24 lbs','back to 24');
// restring: 3/week => 17 weeks; last 2026-12-01 +119d = 2027-03-30
$('lastStrung').value='2026-12-01';fire($('lastStrung'));
ok($('restringOut').textContent.includes('every 17 weeks'),'weeks '+$('restringOut').textContent);
ok($('restringOut').textContent.includes('Mar 30 2027'),'due '+$('restringOut').textContent);
// 1/week =>52 weeks
$('sessions').value='1';fire($('sessions'));
ok($('restringOut').textContent.includes('every 52 weeks'),'52wk');
$('sessions').value='3';fire($('sessions'));
// shuttle speed defaults 24C 920m =>76
ok($('speedOut').textContent==='76','speed default '+$('speedOut').textContent);
// Kochi 31C sea: 77-1=76 ; Delhi winter 10C: 78; Ooty 16C 2240: 77-2=75
d.querySelector('[data-city="Kochi"]').click();ok($('speedOut').textContent==='76','kochi');
d.querySelector('[data-city="Delhi winter"]').click();ok($('speedOut').textContent==='78','delhi '+$('speedOut').textContent);
d.querySelector('[data-city="Ooty"]').click();ok($('speedOut').textContent==='75','ooty');
d.querySelector('[data-city="Bengaluru"]').click();ok($('speedOut').textContent==='76','blr');
// extreme hot sea 40C: 77-2=75; cold 4C sea 79
$('temp').value='40';$('alt').value='0';fire($('temp'));ok($('speedOut').textContent==='75','hot');
$('temp').value='4';fire($('temp'));ok($('speedOut').textContent==='79','cold '+$('speedOut').textContent);
$('temp').value='24';$('alt').value='920';fire($('temp'));
// split defaults 600*2=1200 +4*100=400 total1600/6 ceil267
ok($('perHead').textContent==='₹267','per head '+$('perHead').textContent);
ok($('splitDetail').textContent.includes('₹1,600'),'split total');
// 500*1 +0 shuttles /4=125
$('courtRate').value='500';$('hours').value='1';$('players').value='4';$('shuttlesUsed').value='0';fire($('courtRate'));
ok($('perHead').textContent==='₹125','split2 '+$('perHead').textContent);
// restore
$('courtRate').value='600';$('hours').value='2';$('players').value='6';$('shuttlesUsed').value='4';fire($('courtRate'));
ok($('perHead').textContent==='₹267','split restore');
// kit seed total 3499+1200+2799+299=7797
ok($('kitTotal').textContent==='₹7,797','kit total '+$('kitTotal').textContent);
ok($('statKit').textContent==='₹7,797','stat kit');
ok($('statMatches').textContent==='3','matches');
ok($('statWins').textContent==='2','wins');
// add kit 203 =>8000
$('kitName').value='Wristband';$('kitPrice').value='203';$('addKit').click();
ok($('kitTotal').textContent==='₹8,000','kit add '+$('kitTotal').textContent);
// remove samples keeps wristband
$('removeSamples').click();
ok($('kitTotal').textContent==='₹203','samples removed '+$('kitTotal').textContent);
ok($('statMatches').textContent==='0','history samples removed');
// scorer: 21 straight points A wins game1, reset score, games 1-0
for(let i=0;i<21;i++)$('pointA').click();
ok($('scoreA').textContent==='0','new game score reset');
ok($('gameLine').textContent.includes('Game 2'),'game2 '+$('gameLine').textContent);
ok($('gameLine').textContent.includes('21–0'),'game score recorded');
// undo restores 20-0 game1
$('undoBtn').click();
ok($('scoreA').textContent==='20','undo '+$('scoreA').textContent);
$('pointA').click();
// win game2 21-0 => match over, log it
for(let i=0;i<21;i++)$('pointA').click();
ok($('serveLine').textContent.includes('Winner: You'),'winner '+$('serveLine').textContent);
$('logMatch').click();
ok($('statMatches').textContent==='1','logged');
ok($('history').textContent.includes('21–0, 21–0'),'history games');
// extra points after over ignored
$('pointB').click();ok($('scoreB').textContent==='0','over ignores');
// deuce: reset, alternate to 20-20, A,B,A,A => 23-21 game
$('resetMatch').click();
for(let i=0;i<20;i++){$('pointA').click();$('pointB').click();}
ok($('scoreA').textContent==='20'&&$('scoreB').textContent==='20','20all');
$('pointA').click();ok($('scoreA').textContent==='21','21-20 not over');
$('pointB').click();$('pointA').click();$('pointA').click();
ok($('gameLine').textContent.includes('23–21'),'deuce win '+$('gameLine').textContent);
// cap 30: reset, alternate to 29-29 then A wins 30-29
$('resetMatch').click();
for(let i=0;i<29;i++){$('pointA').click();$('pointB').click();}
ok($('scoreA').textContent==='29','29all');
$('pointA').click();
ok($('gameLine').textContent.includes('30–29'),'cap '+$('gameLine').textContent);
// checklist
const boxes=d.querySelectorAll('[data-check]');ok(boxes.length===8,'checks 8');
boxes[0].checked=true;boxes[0].dispatchEvent(new dom.window.Event('change',{bubbles:true}));
ok($('checkMsg').textContent.includes('1 of 8'),'check msg');
// drills 6
ok(d.querySelectorAll('[data-drill]').length===6,'drills');
ok($('timerOut').textContent==='1:00','timer');
// quiz: start, answer all correct (indices 1,1,1,1,1,0)
$('quizNext').click();
[1,1,1,1,1,0].forEach(ans=>{d.querySelector('[data-ans="'+ans+'"]').click();$('quizNext').click();});
ok($('quizBox').textContent.includes('6 of 6'),'quiz score '+$('quizBox').textContent);
ok($('quizScore').textContent.includes('6 of 6'),'best quiz');
// guides 6
ok(d.querySelectorAll('details').length===6,'guides');
// no emoji pictographs
ok(!/[\u{1F300}-\u{1FAFF}]/u.test(html),'no emoji');
ok(errors.length===0,'js errors: '+errors.join(';'));
console.log(pass+'/'+(pass+fail)+' passed');
process.exit(fail?1:0);
