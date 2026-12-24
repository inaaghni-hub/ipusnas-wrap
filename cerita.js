let D={tahun:2026,periode:'Januari–Oktober 2026',pembaca:399435,pinjamanNasional:2497082,total:0,judul:0,penulis:[],bukuUlang:null,berulang:0,subjek:'',ragam:0,bukuLangka:'',pembacaLangka:0,teratas:100,persentil:0,tingkat:'',julukan:''}
const fmt=x=>Number(x).toLocaleString('id-ID')
const labels=['Gerbang email','Tahun membacamu','Total pinjaman','Penulis favorit','Buku yang kamu pinjam lagi','Subjek favorit','Buku paling langka','Posisimu','Julukanmu']
let kicker=[],texts=[],stats=[]
function bangunTeks(){
 kicker=['','Cerita digitalmu','Total pinjaman','Tiga penulis favorit',D.bukuUlang?'Kamu pinjam lagi':'Sekali pinjam','Subjek favorit','Temuan langka',D.persentil>=90?'Kamu masuk':'Posisimu',D.tingkat]
 texts=[
  [],
  ['Tahun','membacamu,','dirangkum.', 'Yuk, tengok lagi buku-buku yang','menemanimu di iPusnas tahun ini.'],
  [fmt(D.total),'buku kamu pinjam tahun ini', 'dari '+fmt(D.judul)+' judul berbeda.'],
  D.penulis.length?[D.penulis[0][0]]:['Penulis favoritmu','belum terkenali dari data tahun ini.'],
  D.bukuUlang?[D.bukuUlang,fmt(D.berulang)+' kali kamu pinjam buku ini.', 'Belum selesai, atau memang','sesayang itu?']
             :['Sekali pinjam,','langsung tuntas','Tidak ada buku yang kamu pinjam','dua kali tahun ini.'],
  [D.subjek,D.julukan+', kamu menjelajahi',fmt(D.ragam)+' subjek berbeda tahun ini.'],
  !D.bukuLangka?['Temuan langka','belum ada dari daftar bacamu','tahun ini.']
  :D.pembacaLangka<=100?[D.bukuLangka,'Cuma '+fmt(D.pembacaLangka)+' orang yang membaca buku','ini tahun ini. Kamu salah satunya.']
             :[D.bukuLangka,'Buku paling jarang dibaca dari','daftar bacamu tahun ini.'],
  D.persentil>=90?[fmt(D.teratas)+'%','teratas','di antara '+fmt(D.pembaca)+' pembaca','iPusnas tahun ini.']
  :D.persentil>=1?[fmt(Math.floor(D.persentil))+'%','pembaca','membaca lebih sedikit darimu','di antara '+fmt(D.pembaca)+' pembaca iPusnas.']
             :[fmt(D.pembaca),'pembaca','memulai perjalanan membacanya','bersamamu di iPusnas tahun ini.'],
  [D.julukan]
 ]
 stats=[[fmt(D.total),'pinjaman'],[fmt(D.judul),'judul'],[fmt(D.ragam),'subjek']]
}
bangunTeks()
window.setRekap=function(rec,meta){
 D={tahun:2026,periode:meta.periode,pembaca:meta.pembaca,pinjamanNasional:meta.pinjaman,
  total:rec.t,judul:rec.ju,penulis:rec.au||[],
  bukuUlang:rec.bu?rec.bu[0]:null,berulang:rec.bu?rec.bu[1]:0,
  subjek:meta.subjekList[rec.sf],ragam:rec.rg,
  bukuLangka:rec.bl?rec.bl[0]:'',pembacaLangka:rec.bl?rec.bl[1]:0,
  persentil:rec.ps,teratas:Math.max(1,Math.round(100-rec.ps)),
  tingkat:meta.labelList[rec.lb],julukan:meta.julukanList[rec.sn]}
 bangunTeks()
}
let photo=null
function render(id,time,ctx=document.querySelector('#card').getContext('2d')){
 const {ink,paper,lime}=Art, color=id===6?paper:ink, accent=id===2?'#ff9bc2':lime
 const still=time===null
 Art.draw(ctx,id,time,id===8?photo:null)
 ctx.save()
 ctx.textAlign='center';ctx.fillStyle=color;ctx.textBaseline='alphabetic'
 const step=(start,dur=.5)=>still?1:1-Math.pow(1-Math.min(1,Math.max(0,(time-start)/dur)),4)
 function enter(delay,draw){
  const k=step(delay)
  if(!k)return
  ctx.save();ctx.globalAlpha=k;ctx.translate(0,46*(1-k));draw();ctx.restore()
 }
 function font(px,style='normal',weight=800){
  const sans=style==='sans'
  ctx.font=(style==='italic'?'italic ':'')+weight+' '+px+'px '+(sans?'"League Spartan"':'Fraunces')
  ctx.letterSpacing=(px*(sans?-.01:-.012))+'px'
 }
 function fit(str,px,style,weight,width){
  font(px,style,weight)
  let s=Math.min(px,px*width/Math.max(1,ctx.measureText(str).width))
  font(s,style,weight);return s
 }
 function txt(str,y,px,style='normal',weight=800,width=910,x=540){
  fit(str,px,style,weight,width)
  ctx.fillText(str,x,y)
 }
 function mark(str,y,px,max=865){
  const s=fit(str,px,'italic',850,max),w=ctx.measureText(str).width+52,k=step(.45,.55)
  ctx.save();ctx.translate(540,y);ctx.rotate(-.042)
  ctx.fillStyle=accent;ctx.fillRect(-w/2,-s*.79,w*k,s*1.04)
  ctx.fillStyle=ink;ctx.fillText(str,0,0);ctx.restore()
 }
 function tag(s,y){
  const str=s.toLocaleUpperCase('id-ID')
  font(39,'sans',750);ctx.letterSpacing='5px'
  const w=ctx.measureText(str).width
  ctx.fillText(str,540,y,790)
  for(let dir of [-1,1]){
   ctx.save();ctx.translate(540+dir*(Math.min(790,w)/2+49),y-13)
   ctx.fill(new Path2D('M0 -23 Q4 -4 22 0 Q4 4 0 23 Q-4 4 -22 0 Q-4 -4 0 -23'))
   ctx.restore()
  }
 }
 // Satu sampai tiga baris, termasuk judul panjang dan kata tanpa spasi.
 function title(s,mid,px,maxH=310){
  const words=s.trim().split(/\s+/)
  let lines=[s],size=0
  for(let candidate=px;candidate>=46;candidate-=2){
   font(candidate,'normal',850)
   const rows=['']
   for(let w of words){
    let row=rows.length-1,next=(rows[row]+' '+w).trim()
    if(rows[row]&&ctx.measureText(next).width>904)rows.push(w)
    else rows[row]=next
   }
   if(rows.length<=4&&rows.length*candidate*.94<=maxH&&rows.every(r=>ctx.measureText(r).width<=904)){
    lines=rows;size=candidate;break
   }
  }
  if(!size){
   const chars=Array.from(s),count=Math.ceil(chars.length/4)
   lines=Array.from({length:4},(_,i)=>chars.slice(i*count,(i+1)*count).join(''))
   size=56
  }
  lines.forEach((row,j)=>enter(.16+j*.10,()=>{
   txt(row,mid+size*(.33+.95*(j-(lines.length-1)/2)),size,'normal',850,904)
  }))
 }
 function body(lines,y,bold=-1){
  lines.forEach((str,j)=>enter(.51+j*.1,()=>txt(str,y+64*j,58,'sans',j===bold?750:500,908)))
 }
 if(id===0){
  enter(.04,()=>txt('iPusnas',557,78,'sans',800))
  enter(.14,()=>txt('Wrapped',708,188,'normal',900,904))
  enter(.24,()=>mark(String(D.tahun),849,158))
  ctx.restore();return
 }
 // Tanda edisi terpisah dari latar. Ganti di sini bila memakai logo resmi.
 ctx.save();ctx.translate(75,103);ctx.fill(new Path2D('M0 0 Q15 -2 31 9 V50 Q18 41 0 41 Z M38 9 Q53 -2 69 0 V41 Q51 41 38 50Z M31 -4 L35 -19 L39 -4 L53 0 L35 4 L17 0Z'))
 ctx.textAlign='left';txt('iPusnas',43,54,'sans',800,207,87)
 ctx.fillRect(290,7,3,37)
 txt('Wrapped '+D.tahun,43,47,'sans',560,313,315)
 ctx.restore()
 // Dalam hasil unduhan, nomor menggantikan tombol kontrol.
 if(ctx.canvas.id!=='card'||still&&ctx.canvas.dataset.print){
  txt(('0'+id)+' / 08',146,42,'sans',660,188,935)
 }
 enter(.04,()=>tag(kicker[id],id===1?269:290))
 const a=texts[id]
 function num(value,delay){
  const k=step(delay,1.45)
  return fmt(k===1?value:Math.min(value,Math.round(value*k)))
 }
 switch(id){
 case 1:
  enter(.14,()=>txt(a[0],410,153,'normal',850))
  enter(.24,()=>txt(a[1],533,150,'normal',850,929))
  enter(.34,()=>mark(a[2],672,145))
  body(a.slice(3),805);break
 case 2:
  enter(.15,()=>txt(num(D.total,.15),645,444,'normal',900,900))
  body(a.slice(1),732,0);break
 case 3:
  if(D.penulis.length){
   // Podium 1-3: peringkat 1 besar, 2-3 di bawahnya dengan nomor dan jumlah.
   title(D.penulis[0][0],400,150,240)
   enter(.42,()=>txt(fmt(D.penulis[0][1])+' kali kamu pinjam karyanya',585,56,'sans',650,908))
   D.penulis.slice(1).forEach(([nama,n],j)=>{
    enter(.55+j*.12,()=>{
     const y=700+j*118
     ctx.save();ctx.textAlign='left'
     txt((j+2)+'.',y,72,'normal',850,90,120)
     txt(nama,y,64,'normal',800,620,205)
     ctx.textAlign='right';txt(fmt(n)+'×',y,60,'sans',700,170,965)
     ctx.restore()
    })
   })
  }else{
   title(a[0],462,150,268)
   body(a.slice(1),674,0)
  }
  break
 case 4:
  if(D.bukuUlang){title(a[0],462,155,268);body(a.slice(1),674,0)}
  else{title(a[0]+' '+a[1],462,150,268);body(a.slice(2),674,-1)}
  break
 case 5:
  title(a[0],472,237,290)
  body(a.slice(1),677,1);break
 case 6:
  title(a[0],480,156,300)
  body(a.slice(1),739,1);break
 case 7:
  enter(.14,()=>txt(num(D.persentil>=90?D.teratas:Math.floor(D.persentil),.17)+'%',546,313,'normal',900))
  enter(.4,()=>mark(a[1],675,144))
  body(a.slice(2),774,0);break
 case 8:
  title(a[0],475,156,304)
  enter(.52,()=>{
   ctx.strokeStyle=ink;ctx.lineWidth=4
   ctx.stroke(new Path2D('M98 686 H982 M98 902 H982 M392 728V858 M688 728V858'))
   stats.forEach(([n,label],j)=>{
    txt(n,801,103,'normal',830,243,245+j*295)
    txt(label,859,47,'sans',580,246,245+j*295)
   })
  })
  break
 }
 ctx.restore()
}


// Pita melengkung menyapu dari arah navigasi. Kartu lama tetap utuh di sisi depan.
function sweep(ctx,previous,seconds,direction=1){
 if(!previous||seconds>=.48)return
 const k=seconds/.48,x=(k*k*(3-2*k))*1830-380
 const edge=new Path2D('M'+(x-165)+' -90 q585 980 0 2100')
 const area=new Path2D(edge)
 area.lineTo(1630,2010);area.lineTo(1630,-90);area.closePath()
 ctx.save()
 if(direction<0){ctx.translate(1080,0);ctx.scale(-1,1)}
 ctx.save();ctx.clip(area)
 if(direction<0){ctx.translate(1080,0);ctx.scale(-1,1)}
 ctx.drawImage(previous,0,0,1080,1920)
 ctx.restore()
 ;[Art.ink,Art.lime,Art.ink,'#af87ff',Art.ink].forEach((color,i)=>{
  ctx.lineWidth=[228,206,121,105,24][i];ctx.strokeStyle=color;ctx.stroke(edge)
 })
 ctx.restore()
}

