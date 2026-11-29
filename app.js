const friends = [
 {id:'gura-san',name:'Gura-san',type:'Miniatura com base',note:'Uma miniatura delicada em tons de rosa, com seu cachecol clarinho e um pequeno companheiro de neve.',image:'assets/personagens/gura-san.webp'},
 {id:'jade',name:'Jade',type:'Miniatura com base',note:'A gatinha de chapéu lilás, óculos em formato de coração e detalhes roxos.',image:'assets/personagens/jade.webp'},
 {id:'rose-bombom',name:'Rose Bombom',type:'Miniatura com base',note:'Pelagem preta, óculos de estrela cor-de-rosa e seu lacinho marcante.',image:'assets/personagens/rose-bombom.webp'},
 {id:'onami',name:'Onami',type:'Miniatura com base',note:'Cabelos alaranjados e detalhes azul-turquesa em uma composição cheia de energia.',image:'assets/personagens/onami.webp'},
 {id:'burro',name:'Burro',type:'Miniatura com base',note:'O sorriso mais simpático da coleção, com cachecol natalino e ferradura dourada.',image:'assets/personagens/burro.webp'},
 {id:'morena-tropicana',name:'Morena Tropicana',type:'Miniatura com base',note:'Uma composição aconchegante em vermelho, preto e dourado, acompanhada de um gatinho sonolento.',image:'assets/personagens/morena-tropicana.webp'},
 {id:'marbella',name:'Marbella',type:'Miniatura com base',note:'Cachos volumosos, vestido preto e detalhes dourados em uma composição glamourosa.',image:'assets/personagens/marbella.webp'},
 {id:'videl',name:'Videl',type:'Miniatura com base',note:'Uma pose de ação com luvas de combate, botinhas e muita atitude.',image:'assets/personagens/videl.webp'},
 {id:'alpaca-colorida',name:'Alpaca Colorida',type:'Miniatura com base',note:'Um arco-íris de lã colorida, cachecol vibrante e uma estrelinha dourada.',image:'assets/personagens/alpaca-colorida.webp'},
 {id:'cavalo-mijao',name:'Cavalo Mijão',type:'Miniatura com base',note:'Pelagem escura, orelhas em pé e aquele sorrisão inesquecível.',image:'assets/personagens/cavalo-mijao.webp'}
];
const $=s=>document.querySelector(s),figures=$('#mantelFigures'),grid=$('#collectionGrid'),modal=$('#modal');
function openFriend(f){$('#modalImage').src=f.image;$('#modalImage').alt='Miniatura de '+f.name;$('#modalName').textContent=f.name;$('#modalNote').textContent=f.note;modal.classList.add('open');modal.setAttribute('aria-hidden','false')}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}
friends.forEach(f=>{
 const el=document.createElement('button');el.className='figure';el.type='button';el.setAttribute('aria-label','Ver '+f.name);el.innerHTML=`<img src="${f.image}" alt=""><span class="figure-base"></span><span class="figure-name">${f.name}</span>`;el.addEventListener('click',()=>openFriend(f));figures.append(el);
 const card=document.createElement('button');card.className='friend-card';card.type='button';card.innerHTML=`<img src="${f.image}" alt=""><h3>${f.name}</h3><p>${f.type}</p>`;card.addEventListener('click',()=>openFriend(f));grid.append(card);
});
$('#countLabel').textContent=friends.length+' miniaturas';
function makeLights(target,count){target.innerHTML=Array.from({length:count},(_,i)=>{const left=5+(i*37)%90,top=4+(i*23)%88;return `<i class="light" style="left:${left}%;top:${top}%;animation-delay:${(i%11)*-.19}s"></i>`}).join('')}
makeLights($('#treeLights'),65);makeLights($('#mantelLights'),18);
$('#snowLayer').innerHTML=Array.from({length:38},(_,i)=>`<span class="flake" style="left:${(i*37)%100}%;font-size:${8+(i%4)*3}px;animation-duration:${5+(i%7)}s;animation-delay:${-(i%9)}s">${i%3?'❄':'·'}</span>`).join('');
$('#windowSnow').innerHTML=Array.from({length:12},(_,i)=>`<i class="flake" style="left:${(i*29)%100}%;animation-duration:${5+(i%5)}s;animation-delay:${-(i%7)}s">❄</i>`).join('');
$('#lightsBtn').onclick=()=>{document.body.classList.toggle('lights-off');$('#lightsBtn').classList.toggle('active');$('#lightsBtn').textContent=document.body.classList.contains('lights-off')?'✧ Luzes apagadas':'✧ Luzes acesas'};
$('#snowBtn').onclick=()=>{document.body.classList.toggle('snow-off');$('#snowBtn').classList.toggle('active');$('#snowBtn').textContent=document.body.classList.contains('snow-off')?'❄ Neve desligada':'❄ Neve na janela'};
$('#namesBtn').onclick=()=>{document.body.classList.toggle('hide-names');$('#namesBtn').classList.toggle('active');$('#namesBtn').textContent=document.body.classList.contains('hide-names')?'♡ Nomes ocultos':'♡ Nomes visíveis'};
document.querySelectorAll('[data-close]').forEach(x=>x.addEventListener('click',closeModal));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2600)}
async function capture(){return await html2canvas($('#captureArea'),{backgroundColor:null,scale:1.5,useCORS:true,logging:false})}
$('#pngBtn').onclick=async()=>{try{toast('Preparando sua sala…');const c=await capture();const a=document.createElement('a');a.download='natal-no-putoverso.png';a.href=c.toDataURL('image/png');a.click();toast('PNG salvo! 🎄')}catch(e){toast('Não foi possível gerar o PNG. Tente novamente.')}};
$('#gifBtn').onclick=async()=>{if(typeof GIF==='undefined'){toast('O criador de GIF não carregou. Verifique a conexão.');return}const btn=$('#gifBtn');btn.disabled=true;btn.textContent='Preparando GIF…';try{const first=await capture(),w=720,h=Math.round(720*first.height/first.width);const gif=new GIF({workers:2,quality:12,width:w,height:h,workerScript:'https://cdn.jsdelivr.net/npm/gif.js.optimized/dist/gif.worker.js'});for(let i=0;i<12;i++){const c=i===0?first:await capture();const frame=document.createElement('canvas');frame.width=w;frame.height=h;frame.getContext('2d').drawImage(c,0,0,w,h);gif.addFrame(frame,{delay:160,copy:true});await new Promise(r=>setTimeout(r,120))}gif.on('finished',blob=>{const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='natal-no-putoverso.gif';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('GIF pronto! ✨');btn.disabled=false;btn.textContent='✦ Criar GIF'});gif.render()}catch(e){toast('Não foi possível criar o GIF. Tente novamente.');btn.disabled=false;btn.textContent='✦ Criar GIF'}};
