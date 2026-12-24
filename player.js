const $=s=>document.querySelector(s),card=$('#card'),menu=$('#menu'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
const durations=[0,6,6,6,7,6,7,6,6]
let current=1,elapsed=0,paused=reduce.matches,last=0,raf,wasPlaying=false,toastTimer
let previous=null,direction=1
function icon(button,description,path){
 button.title=description;button.setAttribute('aria-label',description)
 button.innerHTML='<svg viewBox="0 0 24 24">'+path+'</svg>'
}
function stopShow(){cancelAnimationFrame(raf)}
function toggle(value=!paused){
 paused=value
 if(paused)icon($('#play'),'Putar','<path fill="currentColor" d="M7 4l13 8-13 8z"/>')
 else icon($('#play'),'Jeda','<path d="M8 5v14M16 5v14" stroke-width="4"/>')
 last=performance.now();stopShow()
 if(!paused&&!document.hidden&&!menu.open)raf=requestAnimationFrame(tick)
}
function paint(){
 render(current,reduce.matches?null:elapsed)
 if(previous&&elapsed<.48&&!reduce.matches)sweep(card.getContext('2d'),previous,elapsed,direction)
 else previous=null
 if(current)$('#progress').children[current-1].firstChild.firstChild.style.transform='scaleX('+Math.min(1,elapsed/durations[current])+')'
}
function tick(now){
 elapsed+=Math.max(0,Math.min(.12,(now-last)/1000));last=now
 if(current>0&&elapsed>=durations[current]){
  if(current<8){show(current+1);return}
  elapsed=durations[8];paint();toggle(true);return
 }
 paint()
 raf=requestAnimationFrame(tick)
}
function show(n){
 clearTimeout(toastTimer);document.querySelector('output').hidden=true
 if(n&&current&&n!==current&&!paused&&!reduce.matches){
  previous=document.createElement('canvas')
  previous.width=card.width;previous.height=card.height
  previous.getContext('2d').drawImage(card,0,0)
  direction=n>current?1:-1
 }else previous=null
 current=Math.max(0,Math.min(n,8))
 elapsed=paused?durations[current]:0
 $('#gate').hidden=!!current||gateStep>0;$('#verify').hidden=!!current||gateStep===0;$('#story').hidden=!current
 $('#story').style.color=current===6?Art.paper:Art.ink
 $('#finish').hidden=current!==8
 $('.stage').classList.toggle('last',current===8)
 $('#next').hidden=current===8
 $('#back').setAttribute('aria-label',current===1?'Gerbang email':'Kartu sebelumnya')
 const title=current?[kicker[current],...texts[current],...(current===8?stats.map(a=>a.join(' ')):[])].join(' '):'iPusnas Wrapped '+D.tahun
 card.setAttribute('aria-label',title)
 $('#read').textContent=title
 for(let i=1;i<=8;i++){
  const el=$('#progress').children[i-1]
  el.firstChild.firstChild.style.transform='scaleX('+(i<current?1:0)+')'
  if(i===current)el.setAttribute('aria-current','step')
  else el.removeAttribute('aria-current')
 }
 for(let i=0;i<=8;i++)$('#list').children[i].toggleAttribute('aria-current',i===current)
 paint();toggle(paused)
}
function restart(){paused=reduce.matches;show(1)}
function play(){
 if(paused&&elapsed>=durations[current])elapsed=0
 toggle()
}
function change(dir){
 if(current+dir>8)return
 show(current+dir)
}
function toast(str){
 const o=$('output');o.textContent=str;o.hidden=false
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>o.hidden=true,3100)
}
async function exportCard(share=false){
 const canvas=document.createElement('canvas')
 canvas.width=1080;canvas.height=1920
 render(current,null,canvas.getContext('2d'))
 const name='iPusnas-Wrapped-'+D.tahun+'-0'+current+'.png'
 const blob=await new Promise(resolve=>canvas.toBlob(resolve))
 if(!blob)return toast('Kartu belum bisa disimpan. Coba lagi.')
 const files=[new File([blob],name,{type:'image/png'})]
 if(share&&navigator.canShare?.({files})){
  try{await navigator.share({files,title:'iPusnas Wrapped '+D.tahun});return}
  catch(e){if(e.name==='AbortError')return}
 }
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob);a.download=name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 if(share)toast('Bagikan file PNG dari folder unduhanmu.')
}
function closeMenu(){menu.close();toggle(!wasPlaying)}
function segarkanSample(){$('#sample').textContent='Data pinjaman '+D.periode+' · Februari tidak terekam · November–Desember menyusul · '+fmt(D.pinjamanNasional)+' pinjaman nasional'}
segarkanSample()
labels.forEach((label,i)=>{
 const item=document.createElement('button')
 item.innerHTML='<span>0'+i+'</span>'+label
 item.onclick=()=>{menu.close();paused=!wasPlaying;show(i)}
 $('#list').append(item)
 if(i===0)return
 const seg=document.createElement('button')
 seg.innerHTML='<i><b></b></i>';seg.setAttribute('aria-label',i+'. '+label)
 seg.onclick=()=>show(i);$('#progress').append(seg)
})
$('#more').onclick=()=>{
 wasPlaying=!paused;toggle(true);$('#remove').hidden=!photo;menu.showModal()
}
$('#close').onclick=closeMenu
menu.oncancel=e=>{e.preventDefault();closeMenu()}
menu.onclick=e=>{if(e.target===menu) {
 const r=menu.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeMenu()
}}
$('#download').onclick=()=>{exportCard();closeMenu()}
$('#play').onclick=play
$('#next').onclick=()=>change(1)
$('#back').onclick=()=>change(-1)
$('#again').onclick=restart
$('#save').onclick=()=>exportCard()
$('#share').onclick=()=>exportCard(true)
$('#photo').onclick=()=>$('#file').click()
$('#file').onchange=async e=>{
 const f=e.target.files[0]
 if(!f)return
 e.target.value=''
 try{
  const img=await createImageBitmap(f)
  photo?.close();photo=img;paint()
  toast('Foto hanya dipakai di perangkat ini.')
 }catch{toast('Coba pilih foto JPG atau PNG.')}
}
$('#remove').onclick=()=>{photo?.close();photo=null;document.querySelector('output').hidden=true;closeMenu();paint()}
/* ---------- gerbang email + verifikasi (pola situs lama) ---------- */
let gateStep=0,meta=null,rec=null
const normNama=s=>s.trim().toLowerCase().split(/\s+/).join(' ')
async function sha256(str){
 const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(str))
 return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('')
}
function sisaKunci(){return parseInt(localStorage.getItem('wrapped_kunci')||'0',10)-Date.now()}
function catatGagal(){
 const n=parseInt(localStorage.getItem('wrapped_gagal')||'0',10)+1
 localStorage.setItem('wrapped_gagal',String(n))
 if(n>=3){localStorage.setItem('wrapped_kunci',String(Date.now()+15*60*1000));localStorage.setItem('wrapped_gagal','0');return true}
 return false
}
function pesanGate(id,teks){const p=$(id);p.textContent=teks;p.hidden=false}
function gagalVerif(teks){
 if(catatGagal()){gateStep=0;show(0);pesanGate('#gateMsg','Tiga kali belum cocok, jadi akses dikunci 15 menit dulu ya. Setelah itu silakan coba lagi.')}
 else pesanGate('#verifyMsg',teks)
}
function acak(arr){return arr.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1])}
const BULAN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember']
const BULAN_ADA=['2026-01','2026-03','2026-04','2026-05','2026-06','2026-07','2026-08','2026-09','2026-10']
function langkahNama(){
 gateStep=1;show(0);$('#verifyMsg').hidden=true
 if(rec.n){
  $('#verifyStep').textContent='Pertanyaan 1 dari 2'
  $('#verifyQ').textContent='Siapa nama lengkapmu di akun iPusnas?'
  $('#verifyForm').hidden=false;$('#verifyChoices').innerHTML=''
  $('#verifyInput').value='';$('#verifyInput').focus()
 }else langkahBuku(1,()=>langkahBulan(2))
}
function langkahBuku(nomor,lanjut){
 gateStep=2;show(0);$('#verifyMsg').hidden=true
 $('#verifyStep').textContent='Pertanyaan '+nomor+' dari 2'
 $('#verifyQ').textContent='Buku apa yang pertama kali kamu pinjam di 2026?'
 $('#verifyForm').hidden=true
 const wadah=$('#verifyChoices');wadah.innerHTML=''
 const umpan=acak(meta.judulUmpan.filter(j=>j!==rec.jp)).slice(0,3)
 acak([rec.jp,...umpan]).forEach(j=>{
  const b=document.createElement('button');b.textContent=j
  b.onclick=()=>{if(j===rec.jp){localStorage.removeItem('wrapped_gagal');lanjut?lanjut():mulai()}else gagalVerif('Bukan buku itu yang tercatat pertama. Coba pilihan lain.')}
  wadah.append(b)
 })
}
function langkahBulan(nomor){
 gateStep=2;show(0);$('#verifyMsg').hidden=true
 $('#verifyStep').textContent='Pertanyaan '+nomor+' dari 2'
 $('#verifyQ').textContent='Di bulan apa kamu paling banyak meminjam di 2026?'
 $('#verifyForm').hidden=true
 const wadah=$('#verifyChoices');wadah.innerHTML=''
 const umpan=acak(BULAN_ADA.filter(b=>b!==rec.ba)).slice(0,3)
 acak([rec.ba,...umpan]).forEach(ym=>{
  const b=document.createElement('button');b.textContent=BULAN[parseInt(ym.slice(5,7),10)-1]
  b.onclick=()=>{if(ym===rec.ba){localStorage.removeItem('wrapped_gagal');mulai()}else gagalVerif('Bulan itu belum cocok dengan catatan bulan teraktifmu. Coba lagi.')}
  wadah.append(b)
 })
}
function mulai(){gateStep=0;setRekap(rec,meta);segarkanSample();restart()}
$('#verifyForm').onsubmit=async e=>{
 e.preventDefault()
 const h=await sha256(normNama($('#verifyInput').value))
 if(h===rec.n){localStorage.removeItem('wrapped_gagal');langkahBuku(2)}
 else gagalVerif('Nama itu belum cocok dengan yang terdaftar. Coba ingat lagi ejaan nama di akunmu.')
}
$('#gate').onsubmit=async e=>{
 e.preventDefault()
 $('#gateMsg').hidden=true
 if(!window.crypto||!crypto.subtle)return pesanGate('#gateMsg','Buka halaman ini dari tautan resminya (https) agar verifikasi bisa berjalan.')
 if(sisaKunci()>0)return pesanGate('#gateMsg','Terlalu banyak percobaan. Coba lagi dalam beberapa menit ya.')
 const btn=$('#gateBtn');btn.disabled=true
 try{
  const email=$('#email').value.trim().toLowerCase()
  const h=await sha256(email)
  if(!meta)meta=await (await fetch('meta.json')).json()
  const shard=await (await fetch('data/'+h.slice(0,2)+'.json')).json()
  rec=shard[h.slice(0,32)]||null
  if(!rec)return pesanGate('#gateMsg','Email ini tidak ditemukan dalam data pinjaman 2026. Pastikan emailnya sama dengan akun iPusnas kamu, atau mungkin kamu belum meminjam tahun ini.')
  langkahNama()
 }catch(err){pesanGate('#gateMsg','Ada gangguan saat memuat data. Periksa koneksimu lalu coba lagi.')}
 finally{btn.disabled=false}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopShow();else toggle(paused)})
reduce.onchange=()=>{toggle(reduce.matches);paint()}
let start=null
card.onpointerdown=e=>{
 if(!current||!e.isPrimary)return
 card.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY]
}
card.onpointercancel=()=>start=null
card.onpointerup=e=>{
 if(!start||!e.isPrimary)return
 const dx=e.clientX-start[0],dy=e.clientY-start[1],r=card.getBoundingClientRect()
 start=null
 if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)){change(dx<0?1:-1);return}
 if(Math.abs(dy)>25)return
 const x=(e.clientX-r.left)/r.width
 if(x<.33)change(-1)
 else if(x>.67)change(1)
 else play()
}
document.onkeydown=e=>{
 if(menu.open||!current)return
 if(e.key==='ArrowRight')change(1)
 if(e.key==='ArrowLeft')change(-1)
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();play()}
}
window.ready=Promise.all(['800 80px Fraunces','italic 850 80px Fraunces','600 60px "League Spartan"'].map(s=>document.fonts.load(s))).then(()=>{
 show(0)
})


