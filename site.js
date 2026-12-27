const glyphs={
 A:['01110','11011','11011','11111','11011','11011','11011'],
 E:['11111','11000','11000','11110','11000','11000','11111'],
 O:['01110','11011','11011','11011','11011','11011','01110'],
 R:['11110','11011','11011','11110','11100','11010','11011'],
 S:['01111','11000','11000','01110','00011','00011','11110'],
 T:['11111','00100','00100','00100','00100','00100','00100'],
 W:['11011','11011','11011','11011','11111','11111','01010'],
 Y:['11011','11011','01010','00100','00100','00100','00100'],
 ' ':['00000','00000','00000','00000','00000','00000','00000']
};
function pixelText(s){
 let cells=''; [...s.toUpperCase()].forEach((ch,i)=>(glyphs[ch]||glyphs[' ']).forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')cells+=`<rect x="${i*6+x}" y="${y}" width="1" height="1"/>`;})));
 return `<span class="pixel-title" aria-hidden="true"><svg viewBox="0 0 ${s.length*6-1} 7" fill="currentColor">${cells}</svg></span>`;
}
const heart=`<svg viewBox="0 0 16 14" xmlns="http://www.w3.org/2000/svg"><path fill="#793754" d="M2 1h4v1h4V1h4v2h2v5h-2v2h-2v2h-2v2H6v-2H4v-2H2V8H0V3h2z"/><path fill="#f2559b" d="M2 3h4v2h4V3h4v4h-2v2h-2v2H8v1H7v-2H5V8H3V6H2z"/><path fill="#ffd7e8" d="M3 3h3v2H3z"/></svg>`;
const sparkle=`<svg viewBox="0 0 16 16"><path fill="#a72d68" d="M7 0h2v5h2v2h5v2h-5v2H9v5H7v-5H5V9H0V7h5V5h2z"/><path fill="#fff5fa" d="M7 4h2v3h3v2H9v3H7V9H4V7h3z"/></svg>`;
const mail=`<svg class="mail-art" viewBox="0 0 112 78" role="img" aria-label="An animated pink love letter" shape-rendering="crispEdges">
<path fill="#793754" d="M8 23h8v-5h8v-5h8V8h8V4h32v4h8v5h8v5h8v5h8v43h-5v5H13v-5H8z"/>
<path fill="#ef78ac" d="M12 25h8v-5h8v-5h8v-5h8V8h24v2h8v5h8v5h8v5h8v37H12z"/>
<path fill="#fff4f8" stroke="#793754" stroke-width="3" d="M28 12h56v39H28z"/>
<path fill="#e998bb" d="M35 19h25v2H35zm0 6h38v2H35z"/>
<path fill="#e34c91" d="M65 17h5v2h3v-2h5v6h-3v3h-3v3h-3v-3h-2v-3h-2z"/>
<path fill="#f8a5ca" stroke="#793754" stroke-width="3" d="M12 27l44 26 44-26v36H12z"/>
<path fill="#ffd4e7" stroke="#793754" stroke-width="2.5" d="M12 63l31-23 13 9 13-9 31 23z"/>
<path fill="#d83c83" d="M49 42h5v2h4v-2h5v6h-3v3h-3v3h-3v-3h-3v-3h-2z"/>
</svg>`;
const floats=()=>[[9,21,38,heart,-1],[79,16,28,sparkle,0],[85,53,45,heart,-2],[16,68,29,sparkle,-1],[29,13,19,sparkle,-3],[71,74,20,heart,-1]].map(([x,y,z,art,d])=>`<span class="floaty" style="left:${x}%;top:${y}%;width:${z}px;height:${z}px;animation-delay:${d}s" aria-hidden="true">${art}</span>`).join('');
function frame(n, label, content){
 return `<div class="shell"><header class="topbar"><div class="brand"><span class="brand-icon" aria-hidden="true">♥</span> Pink Letter Club</div><div class="status"><span class="dot"></span> Message ${String(n).padStart(2,'0')} / 03</div></header>
 <section class="window"><div class="bar"><div class="lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="pixel-label">${label}</span><span aria-hidden="true">✦</span></div>${content}</section>
 <footer class="foot"><span>Made with a little love ♡</span><div class="steps" aria-label="Page ${n} of 3">${[1,2,3].map(i=>`<span class="${i===n?'active':''}"></span>`).join('')}</div></footer></div>`;
}
function meme(kind){
 const faces=[
  '<path d="M10 19V7l13 8h14l13-8v15l4 10v13l-8 8H17l-8-8V30z" fill="#f5a3c6" stroke="#71334f" stroke-width="3"/><path d="M16 26h7v3h-7zm22 0h7v3h-7z" fill="#71334f"/><path d="M27 33h7v3h-7zm-5 8h17v3H22z" fill="#71334f"/><path d="M10 34h8v4h-8zm34 0h8v4h-8z" fill="#e65d99"/>',
  '<path d="M12 22V9l12 8h15l11-8v15l4 9v12l-9 8H17l-8-9V30z" fill="#ffd5e6" stroke="#71334f" stroke-width="3"/><path d="M16 27h10v4H16zm21 0h10v4H37z" fill="#71334f"/><path d="M17 31h5v11h-5zm25 0h5v11h-5z" fill="#75c4e3"/><path d="M26 41h10v3H26z" fill="#71334f"/>',
  '<path d="M10 22V9l13 8h16l12-8v15l3 9v11l-9 9H17l-8-9V30z" fill="#f5a3c6" stroke="#71334f" stroke-width="3"/><path d="M15 28h4v4h5v-4h4v4h-4v3h-5v-3h-4zm21 0h4v4h5v-4h4v4h-4v3h-5v-3h-4z" fill="#71334f"/><path d="M26 40h11v3h-3v3h-5v-3h-3z" fill="#71334f"/>',
  '<path d="M10 20V8l14 9h14l13-9v15l3 10v11l-9 9H17l-8-9V30z" fill="#ffd5e6" stroke="#71334f" stroke-width="3"/><path d="M15 25h5v3h5v-3h4v6h-4v4h-5v-4h-5zm20 0h5v3h5v-3h4v6h-4v4h-5v-4h-5z" fill="#d94383"/><path d="M26 40h12v3H26z" fill="#71334f"/>'
 ];
 return `<svg viewBox="0 0 64 60" role="img" aria-label="Pixel cat meme"><path fill="#ffe6f1" d="M2 2h60v56H2z"/>${faces[kind]}</svg>`;
}
const notes=[
 ['01 / THE APOLOGY',['I am sorry for hurting you.','I know my actions mattered.','You deserved more care.','I wish I had listened better.','I take responsibility for it.','I hope you hear me out.'],'SAD LITTLE ME'],
 ['02 / THE REFLECTION',['I have been thinking a lot.','Your feelings are valid.','I should have been more kind.','I cannot undo the past.','I can learn from my mistakes.','And I want to do better.'],'SOBBING HOURS'],
 ['03 / THE PROMISE',['You mean so much to me.','I want to show up for you.','I will listen with patience.','I will speak with kindness.','I will give you your space.','Your happiness matters.'],'HOPE MODE'],
 ['04 / THE HEART',['Thank you for being you.','Thank you for your time.','I miss our happy moments.','I hope we can talk soon.','Take all the time you need.','Sending you a tiny heart.'],'HEART FOR YOU']
];
const page=Number(document.body.dataset.page), app=document.getElementById('app');
if(page===1){
 app.innerHTML=frame(1,'apology.exe',`<div class="hero">${floats()}<div class="hero-content"><div class="eyebrow">✦ A message for you ✦</div><h1 aria-label="Sorry">${pixelText('SORRY')}</h1>${mail}<p class="subtitle">I made a little something for you.</p><a class="btn" href="letter.html">Click here <span aria-hidden="true">→</span></a></div></div>`);
}else if(page===2){
 app.innerHTML=frame(2,'letter.txt',`<div class="letter"><div class="letter-head"><div class="eyebrow">✦ An open letter ✦</div><h1 aria-label="Sorry Sweeta">${pixelText('SORRY SWEETA')}</h1><p class="subtitle">A few things from my heart.</p></div>
 <div class="letter-grid">${notes.map(([title,lines,caption],i)=>`<article class="note"><div class="note-text"><h2>${title}</h2><p>${lines.map(l=>`<span>${l}</span>`).join('')}</p></div><figure class="meme">${meme(i)}<figcaption>${caption}</figcaption></figure></article>`).join('')}</div>
 <div class="letter-action"><a class="btn" href="finale.html">One more thing →</a><div style="margin-top:20px"><a class="back" href="index.html">← Back to start</a></div></div></div>`);
}else{
 app.innerHTML=frame(3,'heart.exe',`<div class="hero">${floats()}<div class="hero-content"><div class="eyebrow">✦ The final question ✦</div><canvas class="final-art" id="pony" width="100" height="78" role="img" aria-label="Pixel art Pinkie Pie with a curly pink mane and balloon cutie mark"></canvas>
 <h1 class="final-title">Do you love me?</h1><div class="choices"><button class="btn" id="yes">Yes ♡</button><button class="btn secondary" id="no">No</button></div><p class="love-message" aria-live="polite" id="message"></p><a class="back" href="letter.html">← Back to letter</a></div></div>`);
 drawPony();
 let clicks=0; const yes=document.querySelector('#yes'), no=document.querySelector('#no'), msg=document.querySelector('#message');
 no.addEventListener('click',()=>{
  clicks++;
  if(clicks>=6){yes.classList.add('full');yes.textContent='YES ♡';no.hidden=true;yes.focus();return;}
  const scale=1+clicks*.55;
  yes.style.transform=`scale(${scale})`;
  yes.style.marginRight=`${clicks*24}px`;
  msg.textContent=['','Are you sure? ♡','The yes is growing…','A little more?','It’s getting big!','Almost there!'][clicks];
 });
 yes.addEventListener('click',()=>{
  if(yes.classList.contains('full')){yes.classList.remove('full');yes.style.transform='';yes.style.marginRight='';yes.textContent='Yes ♡';no.hidden=false;clicks=0;}
  msg.textContent='Yay! You made my heart happy. ♡';
  for(let i=0;i<22;i++){const h=document.createElement('span');h.className='hearts-burst';h.textContent='♥';h.style.left=Math.random()*95+'vw';h.style.top=(55+Math.random()*35)+'vh';h.style.color=['#d83c83','#ff76ad','#a72d68'][i%3];h.style.setProperty('--dx',(Math.random()*140-70)+'px');document.body.append(h);setTimeout(()=>h.remove(),1600);}
 });
}
function drawPony(){
 const canvas=document.getElementById('pony'), c=canvas.getContext('2d');
 const ink='#71304e', pink='#f58fbc', light='#ffb7d5', mane='#e74c94', shade='#c93479', shine='#ff9dc9';
 function poly(color,pts,outline=false){
  c.beginPath();c.moveTo(...pts[0]);pts.slice(1).forEach(p=>c.lineTo(...p));c.closePath();c.fillStyle=color;c.fill();
  if(outline){c.strokeStyle=ink;c.lineWidth=2;c.lineJoin='miter';c.stroke();}
 }
 function oval(color,x,y,rx,ry,outline=false){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill();if(outline){c.strokeStyle=ink;c.lineWidth=2;c.stroke();}}
 function box(color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h);}
 // Little ground shadow and a curly tail.
 oval('#e9a2c1',51,73,34,3);
 poly(shade,[[75,42],[83,34],[91,34],[96,39],[97,47],[93,53],[86,55],[82,52],[86,47],[82,44],[77,49]],true);
 poly(mane,[[82,41],[87,37],[92,38],[94,42],[93,48],[89,50],[86,48],[89,44],[85,43]]);
 box(shine,87,38,4,2);
 // Far legs, body, and near legs.
 poly('#dc70a1',[[46,49],[54,51],[52,66],[55,68],[55,71],[45,71],[44,65]],true);
 poly('#dc70a1',[[70,49],[78,49],[79,63],[83,68],[82,71],[73,71],[69,62]],true);
 poly(pink,[[35,37],[45,37],[51,43],[66,40],[75,41],[81,46],[82,53],[77,59],[63,61],[49,58],[41,53],[36,48]],true);
 poly(light,[[40,49],[47,50],[53,56],[53,64],[56,69],[55,72],[44,72],[42,68]],true);
 poly(pink,[[68,52],[76,50],[78,55],[74,61],[75,66],[79,69],[79,72],[68,72],[65,67],[65,60]],true);
 box(shine,46,66,7,3);box(shine,69,66,7,3);
 // Neck and face, with a rounded muzzle.
 poly(pink,[[25,19],[35,15],[45,18],[49,26],[47,37],[43,45],[37,50],[26,48],[19,44],[12,42],[10,37],[13,31],[20,29]],true);
 poly(light,[[13,34],[21,32],[29,35],[31,41],[26,46],[19,43],[13,41],[11,38]]);
 box(ink,15,35,3,2);box(ink,21,42,5,2);box(ink,25,40,3,2);
 // Ear and the signature voluminous curls.
 poly(pink,[[35,23],[34,10],[39,6],[44,15],[43,24]],true);
 poly('#dc639b',[[38,17],[38,11],[41,16],[41,20]]);
 poly(mane,[[17,29],[12,25],[13,18],[18,14],[22,14],[24,8],[31,5],[38,7],[43,5],[51,8],[56,14],[56,20],[61,24],[61,31],[57,35],[60,40],[58,46],[52,49],[45,46],[42,41],[44,35],[42,30],[38,27],[35,23],[29,24],[24,29]],true);
 oval(shine,27,15,9,5);oval(mane,30,17,7,5);
 oval(shine,48,13,5,4);oval(mane,50,15,4,4);
 poly(shade,[[48,23],[54,23],[57,27],[56,32],[52,35],[48,34],[51,31],[53,29],[52,27],[48,27]]);
 poly(shine,[[48,37],[54,36],[57,39],[55,43],[51,44],[48,42],[52,41],[53,39],[48,40]]);
 // Large blue eye, lashes and glints.
 oval(ink,32,31,6,9);oval('#fff3f8',31,31,4,7);
 oval('#54c4e5',30,33,3,5);oval('#343149',29,32,2,4);
 box('#ffffff',28,28,3,3);box(ink,36,24,3,2);box(ink,38,22,2,3);
 box('#e56b9d',34,40,6,3);
 // Three balloon cutie marks.
 [[66,45,'#ed4d99'],[72,44,'#74c8e8'],[75,49,'#ed4d99']].forEach(([x,y,col])=>{
  oval(ink,x,y,2.5,3);oval(col,x,y,1.6,2);box(ink,x,y+3,1,3);
 });
 // Snap antialiased edges to a crisp, limited pixel palette.
 const palette=[ink,pink,light,mane,shade,shine,'#e9a2c1','#dc70a1','#dc639b','#fff3f8','#54c4e5','#343149','#ffffff','#e56b9d','#ed4d99','#74c8e8'].map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));
 const img=c.getImageData(0,0,100,78), d=img.data;
 for(let i=0;i<d.length;i+=4){if(d[i+3]<100){d[i+3]=0;continue;}let best=palette[0],dist=Infinity;for(const p of palette){const v=(d[i]-p[0])**2+(d[i+1]-p[1])**2+(d[i+2]-p[2])**2;if(v<dist){dist=v;best=p;}}d[i]=best[0];d[i+1]=best[1];d[i+2]=best[2];d[i+3]=255;}
 c.putImageData(img,0,0);
}
