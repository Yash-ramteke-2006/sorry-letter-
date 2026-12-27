const page=Number(document.body.dataset.page), app=document.getElementById('app');
const patterns={S:['01111','11000','11000','01110','00011','00011','11110'],O:['01110','11011','11011','11011','11011','11011','01110'],R:['11110','11011','11011','11110','11100','11010','11011'],Y:['11011','11011','01010','00100','00100','00100','00100'],W:['11011','11011','11011','11011','11111','11111','01010'],E:['11111','11000','11000','11110','11000','11000','11111'],T:['11111','00100','00100','00100','00100','00100','00100'],A:['01110','11011','11011','11111','11011','11011','11011']};
function pixels(word){
 let shapes='';
 [...word].forEach((ch,i)=>(patterns[ch]||[]).forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')shapes+=`<rect x="${i*6+x}" y="${y}" width="1" height="1"/>`;})));
 return `<span class="pixel-title" aria-hidden="true"><svg viewBox="0 0 ${word.length*6-1} 7" fill="currentColor">${shapes}</svg></span>`;
}
function floatingSorry(){
 return `<div class="sorry-rain" aria-hidden="true">${Array.from({length:64},(_,i)=>`<span style="--x:${(i%8)*13+((i*7)%5)}%;--y:${Math.floor(i/8)*13}%;--delay:-${(i*1.37)%9}s;--size:${12+(i%4)*3}px">sorry ♡</span>`).join('')}</div>`;
}
const groups=[
 ['Dadi amma dadi amma mann jao','chodho bhi ye ghussa jara has k dikhao','dadi amma dadi amma mann jao','please dadi amma gussa na ho na'],
 ['I am sorry for hurting you','sorry na baccha tu to meri cute little sweeta haina','ab se main majak nahi karunga okiee'],
 ['You mean so much to me.','I want to show up for you.','I will listen with patience.','I will speak with kindness.'],
 ['Thank you for being you.','Thank you for your time.','I miss our happy moments.','bhondu mann ja na please']
];
const photos=['sowwy.jpg','malkin.jpg','baby.jpg','please.jpg'];
if(page===1){
 app.innerHTML=`<section class="clean-hero"><div class="float-decor" aria-hidden="true">♡　✦　♡</div><h1 aria-label="Sorry">${pixels('SORRY')}</h1><div class="big-heart" aria-hidden="true">💌</div><a class="btn" href="letter.html">Click here →</a></section>`;
}else if(page===2){
 app.innerHTML=`${floatingSorry()}<div class="pixel-confetti" aria-hidden="true">${Array.from({length:24},(_,i)=>`<i style="--left:${(i*37+3)%100}%;--top:${(i*23+5)%100}%;--d:-${i%7}s;--c:${['#d84d93','#fff1f8','#b761a0','#ff91b9'][i%4]}"></i>`).join('')}</div>
 <section class="clean-letter"><div class="title-wrap"><span class="pixel-star" aria-hidden="true">✦</span><h1 class="clean-title" aria-label="Sorry Sweeta">${pixels('SORRY SWEETA')}</h1><span class="pixel-star" aria-hidden="true">✦</span></div>
 <div class="photo-grid">${groups.map((lines,i)=>`<article class="glass-note"><span class="corner-heart" aria-hidden="true">♥</span><figure class="scrap-photo"><span class="tape" aria-hidden="true"></span><img src="photos/${photos[i]}" alt="Apology meme ${i+1}"></figure><p>${lines.map((line)=>`<span class="${i===2||i===3&&line!=='bhondu mann ja na please'?'bold-line':''}">${line}</span>`).join('')}</p></article>`).join('')}</div>
 <div class="letter-action"><span class="bottom-sparkle" aria-hidden="true">✦ ♥ ✦</span><a class="btn" href="finale.html">Next →</a></div></section>`;
}else{
 app.innerHTML=`<section class="clean-hero finale"><div class="pony-stage"><canvas id="pinkie" width="92" height="112" role="img" aria-label="Pixelated smiling Pinkie Pie wearing glasses"></canvas></div><h1 class="final-title">Do you love me?</h1><div class="choices"><button class="btn" id="yes">Yes ♡</button><button class="btn secondary" id="no">No</button></div><p id="reply" aria-live="polite"></p><a class="back" href="letter.html">← Back</a></section>`;
 const canvas=document.querySelector('#pinkie'), ctx=canvas.getContext('2d'), img=new Image();
 img.onload=()=>{ctx.drawImage(img,0,0,92,112);};img.src='photos/pinkie.jpg';
 let count=0;const yes=document.querySelector('#yes'),no=document.querySelector('#no'),reply=document.querySelector('#reply');
 no.onclick=()=>{count++;if(count>=6){yes.classList.add('full');yes.textContent='YES ♡';no.hidden=true;yes.focus();return;}yes.style.transform=`scale(${1+count*.5})`;yes.style.marginRight=count*24+'px';};
 yes.onclick=()=>{yes.classList.remove('full');yes.style.transform='';yes.style.marginRight='';yes.textContent='Yes ♡';no.hidden=false;count=0;reply.textContent='Yay! 💗';};
}
