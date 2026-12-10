/* ---------- Treino: silenciar alerta de platô ---------- */
Object.assign(A,{pmute:b=>{const id=b.dataset.id;S.prefs.pmute=Object.assign({},S.prefs.pmute||{});S.prefs.pmute[id]=addD(today(),28);persist('prefs');toast(L('Alerta silenciado por 4 semanas','Alert muted for 4 weeks','Alerta silenciada por 4 semanas'));render();}});

/* ---------- Dieta: Meus alimentos ---------- */
function myItems(){return (S.myFoods||[]).map(m=>({id:m.id,n:m.n,k:m.k,p:m.p,c:m.c,f:m.f,fb:m.fb,na:m.na,g:13,u:m.u||'g',por:m.por||100,pl:m.pl||'',src:'U',bc:m.bc||'',q:dNorm(m.n+' '+(m.bc||''))}));}
function myFoodsHtml(){const l=myItems();
  return `<div class="dt-lh">${L('Meus alimentos','My foods','Mis alimentos')} · ${l.length}</div>`+(l.length?l.map(it=>`<div class="myf-row">${dxRow(it)}<button class="iconbtn" data-act="myfedit" data-id="${esc(it.id)}" aria-label="${L('Editar','Edit','Editar')}">${svgSz(IC.gear,16)}</button></div>`).join(''):`<div class="empty">${L('Cadastre aqui os produtos que você usa, com os valores do rótulo. Eles aparecem primeiro na busca.','Save the products you use here, with the label values. They show up first in search.','Guarda aquí los productos que usas.')}</div>`)
   +`<div class="row" style="gap:8px;padding:10px 4px 4px"><button class="btn sm grow primary" data-act="myfnew">+ ${L('Criar alimento','Create food','Crear alimento')}</button><button class="btn sm grow" data-act="dscan">${L('Escanear código','Scan barcode','Escanear código')}</button></div>`;}
function myfSaveList(){FIDX=null;persist('myFoods');}
function myfForm(m,pre){m=m||{};pre=pre||{};const v=(k,d)=>m[k]!=null?m[k]:(pre[k]!=null?pre[k]:d);const isNew=!m.id;
  const f=(id,lb,val,ph,t)=>`<div class="field"><label for="${id}">${lb}</label><input id="${id}" ${t||'inputmode="decimal"'} value="${val==null?'':esc(String(val).replace('.',','))}" placeholder="${ph||''}"></div>`;
  modal(isNew?L('Criar alimento','Create food','Crear alimento'):L('Editar alimento','Edit food','Editar alimento'),
   `<div class="field"><label for="mf-n">${L('Nome','Name','Nombre')}</label><input id="mf-n" maxlength="80" value="${esc(v('n',''))}" placeholder="${L('Ex.: Iogurte proteico Verde Campo','E.g.: Protein yogurt','Ej.: Yogur proteico')}"></div>
    <div class="row" style="gap:8px">${f('mf-por',L('Porção (g ou ml)','Serving (g or ml)','Porción (g o ml)'),v('por',100),'100')}<div class="field"><label for="mf-u">${L('Unidade','Unit','Unidad')}</label><select id="mf-u"><option value="g" ${v('u','g')==='g'?'selected':''}>g</option><option value="ml" ${v('u','g')==='ml'?'selected':''}>ml</option></select></div></div>
    <div class="field"><label for="mf-pl">${L('Nome da porção (opcional)','Serving name (optional)','Nombre de la porción')}</label><input id="mf-pl" maxlength="30" value="${esc(v('pl',''))}" placeholder="${L('Ex.: 1 pote, 1 scoop, 2 fatias','E.g.: 1 cup, 1 scoop','Ej.: 1 vaso')}"></div>
    <div class="pillset" id="mf-base"><button class="pill on" data-act="mfbase" data-v="100">${L('Valores por 100 g/ml','Values per 100 g/ml','Valores por 100 g/ml')}</button><button class="pill" data-act="mfbase" data-v="por">${L('Valores por porção','Values per serving','Valores por porción')}</button></div>
    <div class="row" style="gap:8px">${f('mf-k','kcal',v('k',''),'0')}${f('mf-p',L('Proteína (g)','Protein (g)','Proteína (g)'),v('p',''),'0')}</div>
    <div class="row" style="gap:8px">${f('mf-c',L('Carboidrato (g)','Carbs (g)','Carbohidratos (g)'),v('c',''),'0')}${f('mf-f',L('Gordura (g)','Fat (g)','Grasa (g)'),v('f',''),'0')}</div>
    ${f('mf-bc',L('Código de barras (opcional)','Barcode (optional)','Código de barras'),v('bc',''),'789…','inputmode="numeric"')}
    ${m.src==='OFF'||pre.src==='OFF'?`<div class="sub">${L('Dados do Open Food Facts. Confira com o rótulo da embalagem.','Data from Open Food Facts. Check against the package label.','Datos de Open Food Facts. Compáralos con la etiqueta.')}</div>`:''}`,
   [].concat(isNew?[]:[{l:L('Excluir','Delete','Eliminar'),fn:()=>{S.myFoods=(S.myFoods||[]).filter(x=>x.id!==m.id);myfSaveList();closeModal();render();toast(L('Alimento excluído','Food deleted','Alimento eliminado'));}}],
     [{l:L('Cancelar','Cancel','Cancelar'),fn:closeModal},{l:L('Salvar','Save','Guardar'),c:'primary',fn:()=>{const g=id=>{const x=($('#'+id)||{}).value;return x==null||x===''?null:num(String(x).replace(',','.'));};
       const n=($('#mf-n').value||'').trim();if(!n){toast(L('Dê um nome ao alimento','Name the food','Ponle nombre'));return;}const k=g('mf-k');if(k==null){toast(L('Informe as calorias','Enter the calories','Indica las calorías'));return;}
       const por=Math.max(1,g('mf-por')||100),base=(document.querySelector('#mf-base .pill.on')||{}).dataset;const fac=base&&base.v==='por'?100/por:1;
       const o={id:m.id||('u'+Date.now().toString(36)),n:n.slice(0,80),k:k*fac,p:(g('mf-p')||0)*fac,c:(g('mf-c')||0)*fac,f:(g('mf-f')||0)*fac,u:$('#mf-u').value,por,pl:($('#mf-pl').value||'').trim().slice(0,30),bc:($('#mf-bc').value||'').replace(/\D/g,'').slice(0,14),src:m.src||pre.src||'U',at:Date.now()};
       ['k','p','c','f'].forEach(x=>o[x]=Math.round(o[x]*10)/10);if(pre.fb!=null&&m.fb==null)o.fb=pre.fb;if(pre.na!=null&&m.na==null)o.na=pre.na;
       S.myFoods=(S.myFoods||[]).filter(x=>x.id!==o.id).concat([o]);myfSaveList();closeModal();
       if(ui.tab==='diet'){if(ui.dv!=='add'){if(!DSUB[ui.dv])ui.dback=ui.dv;ui.dx={q:'',tab:'my',sel:null,meal:''};ui.dv='add';}ui.dx.sel=o.id;ui.dx.g=null;}render();window.scrollTo(0,0);toast(L('Salvo em Meus alimentos','Saved to My foods','Guardado en Mis alimentos'));}}]));}
Object.assign(A,{
 myfnew:()=>myfForm(null,(ui._scanPre||null)),
 myfedit:b=>{const m=(S.myFoods||[]).find(x=>x.id===b.dataset.id);if(m)myfForm(m);},
 mfbase:b=>{document.querySelectorAll('#mf-base .pill').forEach(x=>x.classList.toggle('on',x===b));}
});

/* ---------- Dieta: leitor de código de barras (Open Food Facts) ---------- */
let SCAN=null;
function scanStop(){const s=SCAN;SCAN=null;if(!s)return;try{clearInterval(s.iv);}catch(e){}try{s.zx&&s.zx.reset();}catch(e){}try{s.st&&s.st.getTracks().forEach(t=>t.stop());}catch(e){}}
function zxLoad(){if(window.ZXing)return Promise.resolve();return new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='zxing.min.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc);});}
async function scanOpen(){ui._scanPre=null;
  modal(L('Código de barras','Barcode','Código de barras'),`<div class="scanbox"><video id="sc-v" playsinline muted></video><div class="scanline"></div><div id="sc-st" class="sub">${L('Abrindo a câmera…','Opening the camera…','Abriendo la cámara…')}</div></div>
   <div class="row" style="gap:8px;margin-top:10px"><input id="sc-code" class="grow" inputmode="numeric" maxlength="14" placeholder="${L('ou digite os números','or type the digits','o escribe los números')}" style="flex:1"><button class="btn primary" data-act="scango">${L('Buscar','Search','Buscar')}</button></div>
   <div class="sub" style="margin-top:8px">${L('Os dados vêm do Open Food Facts, uma base aberta. Se o produto não estiver lá, você cadastra com os valores do rótulo.','Data comes from Open Food Facts, an open database. If the product is missing, add it with the label values.','Los datos vienen de Open Food Facts.')}</div>`,
   [{l:L('Fechar','Close','Cerrar'),fn:()=>{scanStop();closeModal();}}]);
  const v=$('#sc-v'),st=$('#sc-st');const s=SCAN={};
  const guard=setInterval(()=>{if(!document.getElementById('sc-v')){clearInterval(guard);if(SCAN===s)scanStop();}},500);
  const hit=code=>{if(SCAN!==s)return;try{navigator.vibrate&&navigator.vibrate(60);}catch(e){}scanStop();scanLookup(code);};
  try{
    if('BarcodeDetector' in window){const bd=new window.BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e']});
      s.st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false});if(SCAN!==s){s.st.getTracks().forEach(t=>t.stop());return;}
      v.srcObject=s.st;await v.play();st.textContent=L('Aponte para o código de barras','Point at the barcode','Apunta al código de barras');
      s.iv=setInterval(async()=>{try{const r=await bd.detect(v);if(r&&r[0]&&r[0].rawValue)hit(r[0].rawValue);}catch(e){}},250);}
    else{await zxLoad();if(SCAN!==s)return;const Z=window.ZXing;const hints=new Map();hints.set(Z.DecodeHintType.POSSIBLE_FORMATS,[Z.BarcodeFormat.EAN_13,Z.BarcodeFormat.EAN_8,Z.BarcodeFormat.UPC_A,Z.BarcodeFormat.UPC_E]);
      s.zx=new Z.BrowserMultiFormatReader(hints);st.textContent=L('Aponte para o código de barras','Point at the barcode','Apunta al código de barras');
      s.zx.decodeFromConstraints({video:{facingMode:'environment'}},v,(res)=>{if(res&&res.getText)hit(res.getText());}).catch(e=>{if(st)st.textContent=L('Não foi possível abrir a câmera. Digite o código abaixo.','Could not open the camera. Type the code below.','No se pudo abrir la cámara.');});}
  }catch(e){if(st)st.textContent=L('Não foi possível abrir a câmera. Digite o código abaixo.','Could not open the camera. Type the code below.','No se pudo abrir la cámara.');}}
async function scanLookup(code){code=String(code||'').replace(/\D/g,'');if(code.length<8){toast(L('Código inválido','Invalid code','Código inválido'));return;}
  const mine=(S.myFoods||[]).find(x=>x.bc===code);if(mine){closeModal();scanPick(mine.id);return;}
  modal(L('Buscando produto…','Looking up product…','Buscando producto…'),`<div class="empty">${L('Consultando o Open Food Facts…','Checking Open Food Facts…','Consultando Open Food Facts…')}<br><b>${esc(code)}</b></div>`,[{l:L('Cancelar','Cancel','Cancelar'),fn:closeModal}]);
  let p=null;try{const ac=new AbortController();const to=setTimeout(()=>ac.abort(),9000);
    const r=await fetch('https://world.openfoodfacts.org/api/v2/product/'+code+'.json?fields=product_name,product_name_pt,generic_name,brands,nutriments,serving_quantity,serving_size,quantity',{signal:ac.signal});clearTimeout(to);
    const j=await r.json();if(j&&j.status===1&&j.product)p=j.product;}catch(e){}
  const pre={bc:code,src:'OFF'};
  if(p){const nu=p.nutriments||{},g=k=>{const x=nu[k];return x==null||x===''?null:+x;};let kc=g('energy-kcal_100g');if(kc==null&&g('energy_100g')!=null)kc=g('energy_100g')/4.184;
    const nm=(p.product_name_pt||p.product_name||p.generic_name||'').trim(),br=String(p.brands||'').split(',')[0].trim();
    pre.n=(nm+(br&&!dNorm(nm).includes(dNorm(br))?' ('+br+')':'')).trim();
    if(kc!=null){pre.k=Math.round(kc*10)/10;pre.p=Math.round((g('proteins_100g')||0)*10)/10;pre.c=Math.round((g('carbohydrates_100g')||0)*10)/10;pre.f=Math.round((g('fat_100g')||0)*10)/10;
      if(g('fiber_100g')!=null)pre.fb=g('fiber_100g');if(g('sodium_100g')!=null)pre.na=Math.round(g('sodium_100g')*1000);}
    const sq=+p.serving_quantity;if(sq>0&&sq<2000){pre.por=Math.round(sq);pre.pl=String(p.serving_size||'').slice(0,30);}
    if(/ml|l\b/i.test(String(p.quantity||''))&&!/g\b/i.test(String(p.quantity||'')))pre.u='ml';}
  closeModal();
  if(p&&pre.n&&pre.k!=null){toast(L('Produto encontrado. Confira e salve.','Product found. Check and save.','Producto encontrado. Revisa y guarda.'));myfForm(null,pre);}
  else{toast(p?L('Produto sem tabela nutricional. Complete com o rótulo.','Product has no nutrition facts. Fill them from the label.','Producto sin tabla nutricional.'):L('Produto não encontrado. Cadastre com os valores do rótulo.','Product not found. Add it with the label values.','Producto no encontrado.'));myfForm(null,pre);}}
function scanPick(id){if(ui.tab!=='diet')ui.tab='diet';if(ui.dv!=='add'){if(!DSUB[ui.dv])ui.dback=ui.dv;ui.dx={q:'',tab:'my',sel:null,meal:''};ui.dv='add';}ui.dx.sel=id;ui.dx.g=null;render();window.scrollTo(0,0);}
Object.assign(A,{dscan:()=>scanOpen(),scango:()=>{const c=($('#sc-code')||{}).value;scanStop();scanLookup(c);}});

/* ---------- Dieta: repetir de ontem ---------- */
function dRepOk(d,mid){const ey=logOf(S.dietLog,addD(d,-1));if(!ey)return false;if(mid==='')return (ey.x||[]).some(x=>!x.mt);return !!((ey.s||{})[mid]||(ey.x||[]).some(x=>x.mt===mid));}
Object.assign(A,{drep:b=>{const mid=b.dataset.id||'',d=ui.ddate,ey=logOf(S.dietLog,addD(d,-1));if(!ey)return;const e=dlog(d,true);let n=0;
  if(mid){if((ey.m||{})[mid]){e.m[mid]=1;n++;}if((ey.s||{})[mid])e.s[mid]=ey.s[mid];}
  (ey.x||[]).filter(x=>mid?x.mt===mid:!x.mt).forEach(x=>{e.x.push(clone(x));n++;});
  dSave(e);toast(n?L('Repetido de ontem','Repeated from yesterday','Repetido de ayer'):L('Nada para repetir','Nothing to repeat','Nada que repetir'));}});

/* ---------- Dieta: dia completo e calorias que se ajustam ---------- */
function dayValid(plan,arr,d,t){const e=logOf(arr,d);if(!e)return false;if(e.cmp===1)return true;if(e.cmp===0)return false;t=t||dayTotOf(plan,arr,d);const tk=(tgtOf(plan,d)||{}).kcal||0;return t.kcal>0&&(!tk||t.kcal>=tk*.6);}
function dCompleteHtml(d,e,tot,T){if(!e||!loggedOf(S.dietLog,d)||d>today())return '';const tk=(T&&T.kcal)||0,pct=tk?Math.round(tot.kcal/tk*100):null,auto=e.cmp==null,ok=dayValid(S.diet,S.dietLog,d,tot);
  const msg=e.cmp===1?L('Dia completo: entra no cálculo do seu gasto real.','Complete day: it counts toward your real burn.','Día completo: cuenta para tu gasto real.')
   :e.cmp===0?L('Marcado como incompleto: fica fora do cálculo do gasto.','Marked incomplete: left out of the burn estimate.','Marcado como incompleto: queda fuera del cálculo.')
   :ok?L('Parece completo. Se faltou registrar algo, marque abaixo para não distorcer o ajuste de calorias.','Looks complete. If you missed something, mark it below so the calorie adjustment is not skewed.','Parece completo.')
   :L('Parece incompleto (','Looks incomplete (','Parece incompleto (')+pct+L('% da meta). Por isso fica fora do cálculo do gasto, a menos que você confirme.','% of target), so it stays out of the burn estimate unless you confirm.','% de la meta).');
  return `<div class="card dt-cmp ${ok?'ok':'no'}"><div class="row" style="align-items:flex-start;gap:10px"><div class="grow"><b>${L('Registrei tudo o que comi?','Did I log everything?','¿Registré todo lo que comí?')}</b><div class="sub">${msg}</div></div></div>
   <div class="row" style="gap:8px;margin-top:8px"><button class="btn sm grow ${e.cmp===1?'primary':''}" data-act="dcmp" data-v="1">${L('Sim, completo','Yes, complete','Sí, completo')}</button><button class="btn sm grow ${e.cmp===0?'primary':''}" data-act="dcmp" data-v="0">${L('Faltou registrar','I missed some','Faltó registrar')}</button></div>${auto?'':`<button class="linkbtn" data-act="dcmp" data-v="" style="margin-top:4px">${L('Deixar o app decidir','Let the app decide','Dejar que la app decida')}</button>`}</div>`;}
Object.assign(A,{dcmp:b=>{const e=dlog(ui.ddate,true),v=b.dataset.v;if(v==='')delete e.cmp;else e.cmp=+v;dSave(e);}});
function dDays(a,b){return Math.round((pd(b)-pd(a))/864e5);}
function dAdapt(){const D=S.diet;if(!D||!D.targets||!D.targets.kcal)return null;const end=addD(today(),-1),N=21;let kv=0,dv=0,logged=0,free=0;
  for(let i=0;i<N;i++){const d=addD(end,-i);if(!loggedOf(S.dietLog,d))continue;logged++;const t=dayTotOf(D,S.dietLog,d);if(dayValid(D,S.dietLog,d,t)){dv++;kv+=t.kcal;}if(mealsOf(D,d).some(m=>m.free))free++;}
  const ws=(S.body||[]).filter(b=>b.kg&&b.date>=addD(end,-(N-1))&&b.date<=today()).sort((a,b)=>a.date.localeCompare(b.date));const span=ws.length?dDays(ws[0].date,ws[ws.length-1].date):0;
  const base={logged,dv,nw:ws.length,span,need:{dv:Math.max(0,10-dv),nw:Math.max(0,6-ws.length),span:Math.max(0,10-span)}};
  if(dv<10||ws.length<6||span<10)return Object.assign(base,{ok:false});
  const x0=pd(ws[0].date);const xs=ws.map(b=>(pd(b.date)-x0)/864e5),ys=ws.map(b=>b.kg);const mx=xs.reduce((a,b)=>a+b,0)/xs.length,my=ys.reduce((a,b)=>a+b,0)/ys.length;
  let sxy=0,sxx=0;xs.forEach((x,i)=>{sxy+=(x-mx)*(ys[i]-my);sxx+=(x-mx)*(x-mx);});const slope=sxx?sxy/sxx:0;const intake=kv/dv;let tdee=intake-slope*7700;
  const p=S.profile||{};let ft=0,bmr=0;try{const o=dietTargets({sex:p.sex||'M',age:num(p.idade)||30,h:num(p.altura)||175,w:my,act:1.55,goal:'keep'});ft=o.tdee;bmr=o.bmr;}catch(e){}
  if(ft&&(tdee<ft*.65||tdee>ft*1.45))return Object.assign(base,{ok:false,odd:true,intake,slope});
  const prev=S.prefs.dAd&&S.prefs.dAd.tdee&&S.prefs.dAd.at>=addD(today(),-35)?S.prefs.dAd.tdee:null;if(prev)tdee=(tdee+prev)/2;
  const g=dietGoal(D);const rate=g==='cut'?-Math.max(.25,Math.min(.9,my*.005)):g==='bulk'?Math.max(.1,Math.min(.35,my*.0025)):0;
  const floor=Math.max(p.sex==='F'?1200:1500,Math.round(bmr||0));let tgt=Math.max(floor,Math.round((tdee+rate*7700/7)/50)*50);
  const cur=dR(D.targets.kcal),delta=tgt-cur;let step=Math.abs(delta)<100?0:Math.max(-250,Math.min(250,Math.round(delta/50)*50));
  return Object.assign(base,{ok:true,intake,slope,wk:slope*7,tdee,tgt,cur,step,g,rate,free});}
function adaptDue(){const a=S.prefs.dAd;return !a||!a.at||today()>=addD(a.at,14);}
function adaptApply(step){const own=!S.diet.coach;if(!own||!step)return false;const r=dAdapt();dietRetarget(step);const D=S.diet;
  if(D.dayT)Object.keys(D.dayT).forEach(w=>{const x=D.dayT[w];if(x&&x.kcal){x.kcal=dR(x.kcal)+step;if(x.c!=null)x.c=Math.max(0,dR(x.c)+Math.round(step/4));}});
  persist('diet');S.prefs.dAd={at:today(),tdee:r&&r.tdee?Math.round(r.tdee):null,step};persist('prefs');return true;}
function adaptExplain(r){const sg=x=>(x>0?'+':x<0?'−':'')+fmtN(Math.abs(Math.round(x*100)/100))+' kg';
  return L('Nos ','In the ','En los ')+r.dv+L(' dias completos das últimas 3 semanas você comeu em média ',' complete days of the last 3 weeks you ate on average ',' días completos de las últimas 3 semanas comiste en promedio ')+dK(r.intake)+' kcal, '+L('e a tendência do peso foi de ','and your weight trend was ','y la tendencia del peso fue de ')+sg(r.wk)+L(' por semana. Gasto real estimado: ',' per week. Estimated real burn: ',' por semana. Gasto real estimado: ')+dK(r.tdee)+' kcal.';}
function adaptBanner(){const D=S.diet;if(!D||!adaptDue())return '';const r=dAdapt();if(!r||!r.ok||!r.step)return '';const own=!D.coach;
  return `<div class="card dt-adapt"><div class="lbl3">${L('Ajuste de calorias','Calorie adjustment','Ajuste de calorías')}</div><div class="hd" style="font-size:18px">${L('Sugestão: ','Suggestion: ','Sugerencia: ')}${r.step>0?'+':'−'}${Math.abs(r.step)} kcal → ${dK(r.cur+r.step)} kcal</div>
   <div class="sub" style="margin-top:4px">${adaptExplain(r)}</div>
   <div class="row" style="gap:8px;margin-top:10px">${own?`<button class="btn sm primary grow" data-act="dadapt" data-v="${r.step}">${L('Aplicar','Apply','Aplicar')}</button>`:`<button class="btn sm primary grow" data-act="dask" data-id="">${L('Pedir ao nutricionista','Ask your nutritionist','Pedir al nutricionista')}</button>`}<button class="btn sm grow" data-act="dadaptno">${L('Agora não','Not now','Ahora no')}</button></div></div>`;}
function adaptCard(){const D=S.diet;if(!D)return '';const r=dAdapt();if(!r)return '';const own=!D.coach;
  let body='';if(r.ok)body=`<div class="sub">${adaptExplain(r)}</div><div class="dt-kvs" style="margin-top:8px"><div class="dt-kv"><span>${L('Gasto real','Real burn','Gasto real')}</span><b>${dK(r.tdee)}</b><small>kcal/${L('dia','day','día')}</small></div><div class="dt-kv"><span>${L('Meta sugerida','Suggested target','Meta sugerida')}</span><b>${dK(r.cur+r.step)}</b><small>${r.step?(r.step>0?'+':'−')+Math.abs(r.step)+' kcal':L('sem mudança','no change','sin cambio')}</small></div></div>`;
  else if(r.odd)body=`<div class="sub">${L('Os números ficaram fora do esperado (registros ou pesagens podem estar incompletos). O app não vai sugerir ajuste até os dados se estabilizarem.','The numbers look off (logs or weigh-ins may be incomplete). The app will not suggest a change until the data settles.','Los números salieron fuera de lo esperado.')}</div>`;
  else body=`<div class="sub">${L('Para calcular com segurança, o app precisa de ','To calculate safely, the app needs ','Para calcular con seguridad, la app necesita ')}${[r.need.dv?r.need.dv+L(' dias completos a mais',' more complete days',' días completos más'):'',r.need.nw?r.need.nw+L(' pesagens a mais',' more weigh-ins',' pesajes más'):'',!r.need.nw&&r.need.span?L('pesagens espalhadas por pelo menos 10 dias','weigh-ins spread over at least 10 days','pesajes en al menos 10 días'):''].filter(Boolean).join(L(' e ',' and ',' y '))}.</div>`;
  return `<div class="card"><div class="row"><div class="grow"><div class="hd" style="font-size:18px">${L('Calorias que se ajustam','Self-adjusting calories','Calorías que se ajustan')}</div></div></div>${body}
   <div class="note-box" style="margin-top:10px">${L('Só entram no cálculo os dias completos: os que você confirmou ou os que chegaram a pelo menos 60% da meta. Dias com registro pela metade ficam de fora, assim um esquecimento não vira um “gasto baixo” e um corte desnecessário. Dias de refeição livre também ficam de fora, então a estimativa tende a ser conservadora.','Only complete days count: the ones you confirmed or that reached at least 60% of the target. Half-logged days are left out, so a forgotten meal does not turn into a “low burn” and an unnecessary cut. Free-meal days are left out too, so the estimate leans conservative.','Solo cuentan los días completos.')}</div>
   ${own?`<button class="toggle" data-act="dadauto" style="margin-top:10px"><span>${L('Aplicar o ajuste sozinho a cada 2 semanas','Apply the adjustment automatically every 2 weeks','Aplicar el ajuste solo cada 2 semanas')}</span><i class="sw ${S.prefs.dAuto?'on':''}"></i></button><div class="sub">${L('Limite de 250 kcal por ajuste. Você recebe um aviso e pode desfazer em Ajustar manualmente.','Capped at 250 kcal per change. You get a notice and can undo it in Adjust manually.','Límite de 250 kcal por ajuste.')}</div>`:`<div class="sub" style="margin-top:8px">${L('Seu plano é do nutricionista: o app só sugere, quem ajusta é ele.','Your plan comes from your nutritionist: the app only suggests, they adjust it.','Tu plan es del nutricionista.')}</div>`}</div>`;}
function adaptAuto(){try{const D=S.diet;if(!D||D.coach||!S.prefs.dAuto||!adaptDue())return;const r=dAdapt();if(!r||!r.ok)return;if(!r.step){S.prefs.dAd={at:today(),tdee:Math.round(r.tdee),step:0};persist('prefs');return;}
  if(adaptApply(r.step)){setTimeout(()=>toast(L('Meta de calorias ajustada automaticamente: ','Calorie target adjusted automatically: ','Meta ajustada automáticamente: ')+(r.step>0?'+':'−')+Math.abs(r.step)+' kcal'),1500);}}catch(e){if(typeof logErr==='function')logErr('adapt',e);}}
Object.assign(A,{
 dadapt:b=>{if(adaptApply(+b.dataset.v)){toast(L('Nova meta: ','New target: ','Nueva meta: ')+dK(S.diet.targets.kcal)+' kcal');render();}},
 dadaptno:()=>{S.prefs.dAd=Object.assign({},S.prefs.dAd||{},{at:addD(today(),-7)});persist('prefs');render();},
 dadauto:()=>{S.prefs.dAuto=!S.prefs.dAuto;persist('prefs');render();}
});
setTimeout(adaptAuto,6000);

/* ---------- Personal: resumo extra, painel de alertas, comentários e relatório ---------- */
function sumExtra(o){const out={};try{const ws=(o.sessions||[]).filter(s=>s.type==='workout'&&s.exercises).sort((a,b)=>a.date.localeCompare(b.date)||(a.endedAt||0)-(b.endedAt||0));const best={};let pr=null;
  ws.forEach(s=>s.exercises.forEach(e=>{if(e.unit==='s')return;const d=(e.sets||[]).filter(x=>x.done&&num(x.kg)>0&&num(x.reps));if(!d.length)return;const b=Math.max(...d.map(x=>e1rm(num(x.kg),num(x.reps))));
    if(best[e.id]!=null&&b>best[e.id]*1.001)pr={d:s.date,n:String(P(e,'name')||'').slice(0,60)};if(best[e.id]==null||b>best[e.id])best[e.id]=b;}));if(pr)out.pr=pr;}catch(e){}
  if(o.body&&o.body.length)out.wl=o.body.reduce((a,b)=>b.date>a?b.date:a,'');return out;}
function proAlertsHtml(){const ls=PRO.links||[];if(!ls.length)return '';const sm=l=>(l.meta&&l.meta.sum)||{},nm=l=>l.studentName||(l.meta&&l.meta.name)||L('Aluno','Student','Alumno');
  const da=d=>{const x=daysAgo(d);return x==null?999:x;};
  const groups=[
   ['bad',L('Sem treinar há 7+ dias','No workout in 7+ days','Sin entrenar hace 7+ días'),ls.filter(l=>l.kind!=='nutri'&&da(sm(l).last)>=7),l=>sm(l).last?agoDay(sm(l).last):L('nunca treinou','never trained','nunca entrenó')],
   ['ok',L('Recorde nos últimos 7 dias','Record in the last 7 days','Récord en los últimos 7 días'),ls.filter(l=>sm(l).pr&&da(sm(l).pr.d)<=7),l=>sm(l).pr.n],
   ['warn',L('Sem registrar o peso há 14+ dias','No weigh-in in 14+ days','Sin pesarse hace 14+ días'),ls.filter(l=>l.meta&&l.meta.body&&da(sm(l).wl)>=14),l=>sm(l).wl?agoDay(sm(l).wl):L('sem pesagens','no weigh-ins','sin pesajes')],
   ['warn',L('Sem registrar a dieta há 3+ dias','No diet log in 3+ days','Sin registrar la dieta hace 3+ días'),nutriOn()?ls.filter(l=>{const s=sm(l);return (s.diet!=null||s.dlast)&&da(s.dlast)>=3;}):[],l=>sm(l).dlast?agoDay(sm(l).dlast):''],
   ['warn',L('Pedidos de ajuste na dieta','Diet change requests','Pedidos de ajuste'),nutriOn()?ls.filter(l=>(sm(l).drq||0)>0):[],l=>sm(l).drq+' '+L('pedido(s)','request(s)','pedido(s)')]].filter(g=>g[2].length);
  const act=ls.filter(l=>(sm(l).n30||0)>0||da(sm(l).dlast)<=30).length;
  let h=`<div class="card proal"><div class="row"><div class="grow"><div class="hd" style="font-size:18px">${L('Painel da semana','This week’s board','Panel de la semana')}</div><div class="sub">${act} ${L('de','of','de')} ${ls.length} ${L('alunos ativos nos últimos 30 dias','students active in the last 30 days','alumnos activos en los últimos 30 días')}</div></div></div>`;
  if(!groups.length)h+=`<div class="sub" style="margin-top:8px">✓ ${L('Tudo em dia: ninguém parado, sem pendências.','All good: nobody idle, nothing pending.','Todo al día.')}</div>`;
  groups.forEach(([c,t,arr,det])=>{h+=`<div class="proal-g ${c}"><div class="proal-t">${t} · ${arr.length}</div>${arr.slice(0,8).map(l=>`<button class="proal-r" data-act="alsel" data-id="${esc(l.id)}"><b>${esc(nm(l))}</b><span>${esc(det(l)||'')}</span></button>`).join('')}${arr.length>8?`<div class="sub">+${arr.length-8}</div>`:''}</div>`;});
  return h+'</div>';}
function proFbHtml(sh,x){if(x.type!=='workout')return '';const f=(sh.fb||{})[x.id];
  return `<div class="cfb-pro">${f?`<div class="note-box cfb"><b>${L('Seu comentário','Your comment','Tu comentario')}:</b> ${esc(f.t)}</div>`:''}<button class="btn sm ${f?'':'outline'}" data-act="alfb" data-id="${esc(x.id)}">${svgSz(IC.chat,14)} ${f?L('Editar comentário','Edit comment','Editar comentario'):L('Comentar este treino','Comment on this workout','Comentar este entreno')}</button></div>`;}
function applyCoachFb(l,d){if(!d||!d.fb)return;S.coachFb=S.coachFb||{};let nw=0;const seen=S.prefs.cfbSeen||0;let mx=seen;
  Object.keys(d.fb).forEach(sid=>{const v=d.fb[sid];if(!v||!v.t)return;const c=S.coachFb[sid];if(!c||(c.at||0)<(v.at||0)){S.coachFb[sid]={t:String(v.t).slice(0,600),at:v.at||Date.now(),name:v.by||l.proName||''};if((v.at||0)>seen)nw++;}if((v.at||0)>mx)mx=v.at;});
  if(mx>seen){S.prefs.cfbSeen=mx;persist('prefs');}persist('coachFb');if(nw){toast(L('Seu personal comentou seu treino. Veja no histórico.','Your trainer commented on your workout. See your history.','Tu entrenador comentó tu entreno.'));softRender();}}
Object.assign(A,{
 alfb:b=>{const l=PRO.links.find(x=>x.id===PRO.sel),sh=l&&PRO.share[l.id];if(!l||!sh)return;const sid=b.dataset.id,f=(sh.fb||{})[sid];
   modal(L('Comentar treino','Comment on workout','Comentar entreno'),`<div class="field"><label for="fb-t">${L('O aluno vê no histórico e recebe um aviso.','The student sees it in their history and gets a notice.','El alumno lo ve en su historial.')}</label><textarea id="fb-t" maxlength="600" style="min-height:110px" placeholder="${L('Ex.: Boa! No agachamento, desça mais e mantenha o tronco firme. Semana que vem tente +2,5 kg.','E.g.: Nice! On squats, go deeper and keep your torso tight.','Ej.: ¡Bien! En la sentadilla baja más.')}">${esc(f?f.t:'')}</textarea></div>`,
    [{l:L('Cancelar','Cancel','Cancelar'),fn:closeModal},{l:L('Enviar','Send','Enviar'),c:'primary',fn:async()=>{const t=($('#fb-t').value||'').trim().slice(0,600);if(!t){toast(L('Escreva o comentário','Write the comment','Escribe el comentario'));return;}
      const me=CL.user.uid,v={t,at:Date.now(),by:(PRO.me&&PRO.me.name)||S.profile.name||''};
      try{await FB.setDoc(D_('coach',l.id),{pro:me,student:l.student,fb:{[sid]:v}},{merge:true});sh.fb=Object.assign({},sh.fb||{},{[sid]:v});closeModal();toast(L('Comentário enviado','Comment sent','Comentario enviado'));render();}
      catch(e){toast(e&&e.code==='permission-denied'?L('O servidor recusou: falta liberar comentários nas regras do Firestore.','The server refused: comments need to be allowed in the Firestore rules.','El servidor lo rechazó: faltan las reglas.'):cErr(e));if(typeof logErr==='function')logErr('alfb',e);}}}]);},
 alpdf:async b=>{const l=PRO.links.find(x=>x.id===PRO.sel),sh=l&&PRO.share[l.id];if(!l||!sh)return;if(b.disabled)return;b.disabled=true;toast(L('Gerando PDF…','Building PDF…','Generando PDF…'));
   try{const blob=await proPdf(l,sh);if(blob)await download(dNorm(L('relatorio-','report-','informe-')+(l.studentName||'aluno')).replace(/[^a-z0-9]+/g,'-')+'-'+today().slice(0,7)+'.pdf',blob);}catch(e){console.error(e);toast(L('Não foi possível gerar o PDF','Could not build the PDF','No se pudo generar el PDF'));if(typeof logErr==='function')logErr('alpdf',e);}
   b.disabled=false;}
});
async function proPdf(l,sh){if(!window.jspdf){toast(L('Gerador de PDF indisponível','PDF generator unavailable','Generador de PDF no disponible'));return null;}
  const {jsPDF}=window.jspdf;const doc=new jsPDF({unit:'pt',format:'a4',compress:true});const hasF=pdfFonts(doc);const W=595.28,H=841.89,M=40,CW=W-2*M;
  const k=(typeof kitCur==='function'&&kitCur())||{};const hx=h=>{h=String(h||'#C2EA4F').replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];};
  const acc=hx(k.accL||k.acc),dark=[20,20,20],mut=[110,110,110],line=[225,225,225];
  const F=(st,sz,fam)=>{doc.setFont(hasF?(fam||'Inter'):'helvetica',st);doc.setFontSize(sz);};const tc=c=>doc.setTextColor(c[0],c[1],c[2]);const fc=c=>doc.setFillColor(c[0],c[1],c[2]);
  const end=today(),start=addD(end,-29),imp=sh.units==='imp',U=imp?'lb':'kg';const nm=l.studentName||sh.name||L('Aluno','Student','Alumno');
  const ws=(sh.sessions||[]).filter(s=>s.type==='workout'&&s.exercises).sort((a,b)=>a.date.localeCompare(b.date));const mo=ws.filter(s=>s.date>=start&&s.date<=end),prev=ws.filter(s=>s.date>=addD(start,-30)&&s.date<start);
  const vol=a=>a.reduce((t,x)=>t+sesStats(x).vol,0),v1=vol(mo),v0=vol(prev);
  let plan=0;try{plan=sh.plan&&sh.plan.phases&&sh.plan.phases[0]?sh.plan.phases[0].schedule.filter(c=>sh.plan.workouts[c]).length:0;}catch(e){}
  /* cabeçalho com a marca */
  fc(dark);doc.rect(0,0,W,96,'F');fc(acc);doc.rect(0,96,W,5,'F');let x0=M;
  if(k.logo){try{doc.addImage(k.logo,'PNG',M,22,52,52);x0=M+64;}catch(e){}}
  tc([255,255,255]);F('bold',22,'Oswald');doc.text(String(k.name||'Grow Up').toUpperCase(),x0,52);F('normal',10);tc([200,200,200]);doc.text(L('Relatório mensal do aluno','Monthly student report','Informe mensual del alumno')+' · '+fmtD(start)+' – '+fmtD(end),x0,70);
  let y=136;tc(dark);F('bold',20);doc.text(String(nm),M,y);y+=18;F('normal',10);tc(mut);const p=sh.profile||{};doc.text([p.goal?goalName(p.goal):'',p.level?lvName(p.level):'',(PRO.me&&PRO.me.name)?L('Personal: ','Trainer: ','Entrenador: ')+PRO.me.name:''].filter(Boolean).join('  ·  '),M,y);y+=24;
  /* indicadores */
  const body=(sh.body||[]).filter(b=>b.kg).sort((a,b)=>a.date.localeCompare(b.date));const bIn=body.filter(b=>b.date>=start);const dW=bIn.length>1?bIn[bIn.length-1].kg-bIn[0].kg:null;
  const adh=sh.diet&&sh.dietLog?dietAdh(sh.diet,sh.dietLog):null;
  const kpis=[[String(mo.length),L('treinos no mês','workouts this month','entrenos en el mes'),plan?L('meta ','goal ','meta ')+plan*4:''],[v1?fmtN(v1/1000,1)+' t':'—',L('volume total','total volume','volumen total'),v0?(v1>=v0?'+':'')+Math.round((v1/v0-1)*100)+'% '+L('vs mês anterior','vs last month','vs mes anterior'):''],
    [dW!=null?(dW>0?'+':'')+fmtN(Math.round(dW*10)/10)+' '+U:'—',L('variação do peso','weight change','variación del peso'),bIn.length?bIn.length+L(' pesagens',' weigh-ins',' pesajes'):L('peso não compartilhado','weight not shared','peso no compartido')],[adh!=null?adh+'%':'—',L('adesão à dieta (7 dias)','diet adherence (7 days)','adherencia a la dieta'),'']];
  const kw=(CW-24)/4;kpis.forEach((q,i)=>{const x=M+i*(kw+8);fc([245,245,245]);doc.roundedRect(x,y,kw,74,8,8,'F');fc(acc);doc.rect(x,y+10,3,22,'F');tc(dark);F('bold',20,'Oswald');doc.text(q[0],x+12,y+30);F('normal',8.5);tc(mut);doc.text(doc.splitTextToSize(q[1],kw-18),x+12,y+46);if(q[2]){F('normal',7.5);doc.text(doc.splitTextToSize(q[2],kw-18),x+12,y+64);}});y+=96;
  /* frequência por semana */
  tc(dark);F('bold',13);doc.text(L('Frequência por semana','Weekly frequency','Frecuencia semanal'),M,y);y+=14;const cur=weekStart(end);const wk=[];for(let i=7;i>=0;i--){const a=addD(cur,-7*i),b2=addD(a,6);wk.push([a,ws.filter(s=>s.date>=a&&s.date<=b2).length]);}
  const mx=Math.max(plan||1,...wk.map(w=>w[1])),bw=CW/8;wk.forEach(([a,n],i)=>{const h2=n/mx*70,x=M+i*bw+8;fc([235,235,235]);doc.rect(x,y,bw-16,70,'F');fc(plan&&n>=plan?acc:[150,150,150]);doc.rect(x,y+70-h2,bw-16,h2,'F');F('bold',9);tc(dark);doc.text(String(n),x+(bw-16)/2,y+84,{align:'center'});F('normal',7);tc(mut);doc.text(fmtD(a).replace(/\/\d{4}$/,''),x+(bw-16)/2,y+95,{align:'center'});});y+=116;
  /* evolução por exercício */
  tc(dark);F('bold',13);doc.text(L('Evolução nos exercícios (1RM estimado)','Lift progress (estimated 1RM)','Evolución en los ejercicios'),M,y);y+=8;
  const ex={};ws.forEach(s=>s.exercises.forEach(e=>{if(e.unit==='s')return;const d=(e.sets||[]).filter(t=>t.done&&num(t.kg)>0&&num(t.reps));if(!d.length)return;const b=Math.max(...d.map(t=>e1rm(num(t.kg),num(t.reps))));const top=d.reduce((m,t)=>num(t.kg)>num(m.kg)?t:m,d[0]);
    const o=ex[e.id]=ex[e.id]||{n:String(P(e,'name')||''),pre:null,first:null,last:null,lt:null,best:0,prs:0};if(s.date<start){o.pre=Math.max(o.pre||0,b);}else{if(o.first==null)o.first=b;o.last=b;o.lt=top;if(b>Math.max(o.best,o.pre||0)*1.001&&(o.pre||o.best))o.prs++;}o.best=Math.max(o.best,b);}));
  const rows=Object.values(ex).filter(o=>o.last!=null).map(o=>Object.assign(o,{base:o.pre||o.first})).sort((a,b)=>(b.last/b.base)-(a.last/a.base)).slice(0,14);
  y+=10;F('bold',8.5);tc(mut);doc.text(L('Exercício','Exercise','Ejercicio'),M,y);doc.text(L('Última série top','Last top set','Última serie top'),M+260,y);doc.text(L('Variação','Change','Variación'),M+400,y);doc.text(L('Recordes','Records','Récords'),M+470,y);y+=6;fc(line);doc.rect(M,y,CW,.8,'F');y+=14;
  if(!rows.length){F('normal',10);tc(mut);doc.text(L('Sem treinos com carga no período.','No loaded workouts in the period.','Sin entrenos con carga.'),M,y);y+=16;}
  rows.forEach(o=>{if(y>H-90){doc.addPage();y=60;}const ch=o.base?(o.last/o.base-1)*100:0;F('normal',9.5);tc(dark);doc.text(doc.splitTextToSize(o.n,250)[0],M,y);doc.text(o.lt?fmtN(num(o.lt.kg))+' '+U+' × '+o.lt.reps:'—',M+260,y);
    tc(ch>0.5?[40,140,60]:ch<-0.5?[190,60,40]:mut);F('bold',9.5);doc.text((ch>0?'+':'')+fmtN(Math.round(ch*10)/10)+'%',M+400,y);tc(dark);F('normal',9.5);doc.text(o.prs?String(o.prs):'—',M+470,y);y+=8;fc([240,240,240]);doc.rect(M,y,CW,.6,'F');y+=13;});
  /* comentários e observações */
  const fb=sh.fb||{};const cs=mo.filter(s=>fb[s.id]).slice(-5);if(cs.length){if(y>H-140){doc.addPage();y=60;}y+=10;tc(dark);F('bold',13);doc.text(L('Seus comentários no mês','Your comments this month','Tus comentarios del mes'),M,y);y+=16;
    cs.forEach(s=>{F('bold',9);tc(mut);doc.text(fmtD(s.date),M,y);F('normal',9.5);tc(dark);const ln=doc.splitTextToSize(fb[s.id].t,CW-70);doc.text(ln,M+70,y);y+=ln.length*12+6;});}
  /* rodapé */
  const pages=doc.getNumberOfPages();for(let i=1;i<=pages;i++){doc.setPage(i);fc(acc);doc.rect(0,H-6,W,6,'F');F('normal',7.5);tc(mut);doc.text(String(k.name||'Grow Up')+' · '+L('gerado em ','generated on ','generado el ')+fmtD(end)+' · Grow Up',M,H-18);doc.text(i+'/'+pages,W-M,H-18,{align:'right'});}
  return doc.output('blob');}

/* ---------- Qualidade: telas mais usadas (contagem anônima por aparelho) ---------- */
const SCRK='gu:scr';let SCR_LAST='';
function scrKey(){const t=ui.tab||'home';let k=t;if(t==='diet')k+='/'+(ui.dv||'hoje');else if(t==='prog'&&ui.pv)k+='/'+ui.pv;else if(t==='profile'&&ui.pf)k+='/'+ui.pf;if(t==='workout'&&S.active)k='workout/ativo';return String(k).slice(0,40);}
function scrTrack(){try{const k=scrKey();if(k===SCR_LAST)return;SCR_LAST=k;const o=JSON.parse(localStorage.getItem(SCRK)||'{}'),d=today();o[d]=o[d]||{};o[d][k]=(o[d][k]||0)+1;
  const lim=addD(d,-30);Object.keys(o).forEach(x=>{if(x<lim)delete o[x];});localStorage.setItem(SCRK,JSON.stringify(o));}catch(e){}}
{const _r0=render;render=function(){const r=_r0.apply(this,arguments);scrTrack();return r;};}
async function usageFlush(){try{if(!IN_APP||!cloudOn()||owner()==='sim')return;const last=+localStorage.getItem(SCRK+':at')||0;if(Date.now()-last<20*3600e3)return;
  const o=JSON.parse(localStorage.getItem(SCRK)||'{}'),tot={};let days=0;Object.keys(o).forEach(d=>{days++;Object.keys(o[d]).forEach(k=>{tot[k.replace(/[.\/]/g,'_')]=(tot[k.replace(/[.\/]/g,'_')]||0)+o[d][k];});});if(!days)return;
  await cloudInit();await FB.setDoc(FB.doc(fbDb,'usage',devId()),{at:Date.now(),ver:String(appVer()).slice(0,24),plat:appPlat(),days,tot});localStorage.setItem(SCRK+':at',String(Date.now()));}catch(e){}}
setTimeout(usageFlush,15000);
function admUsageHtml(){if(ADM.usage===undefined&&!ADM.usageBusy){ADM.usageBusy=true;(async()=>{try{const sn=await FB.getDocs(FB.query(FB.collection(fbDb,'usage'),FB.limit(500)));ADM.usage=sn.docs.map(d=>d.data());}catch(e){ADM.usage=null;}ADM.usageBusy=false;if(ui.tab==='admin'||document.querySelector('.kpis'))render();})();}
  const u=ADM.usage;const nm=k=>{const m={home:L('Início','Home','Inicio'),workout:L('Treino','Workout','Entreno'),workout_ativo:L('Treino em andamento','Workout in progress','Entreno en curso'),diet:L('Dieta','Diet','Dieta'),prog:L('Evolução','Progress','Evolución'),profile:L('Perfil','Profile','Perfil'),social:'Social',alunos:L('Alunos','Students','Alumnos')};const [a,b]=k.split('_');return (m[k]||m[a]||a)+(b&&!m[k]?' › '+b:'');};
  let body;if(u===undefined)body=`<div class="sub">${L('Carregando…','Loading…','Cargando…')}</div>`;else if(u===null)body=`<div class="sub">${L('Ainda sem acesso: falta liberar a coleção “usage” nas regras do Firestore.','No access yet: the “usage” collection needs to be allowed in the Firestore rules.','Sin acceso todavía: faltan las reglas.')}</div>`;
  else if(!u.length)body=`<div class="sub">${L('Os aparelhos enviam o resumo uma vez por dia. Volte amanhã.','Devices send a summary once a day. Check back tomorrow.','Vuelve mañana.')}</div>`;
  else{const tot={},dev={};u.forEach(d=>Object.keys(d.tot||{}).forEach(k=>{tot[k]=(tot[k]||0)+d.tot[k];dev[k]=(dev[k]||0)+1;}));const ks=Object.keys(tot).sort((a,b)=>tot[b]-tot[a]).slice(0,15);
    body=admBars(ks.map(k=>[nm(k)+` · ${Math.round(dev[k]/u.length*100)}% ${L('dos aparelhos','of devices','de los dispositivos')}`,tot[k]]))+`<div class="sub" style="font-size:11.5px">${u.length} ${L('aparelhos · aberturas de cada tela nos últimos 30 dias','devices · screen opens in the last 30 days','dispositivos · últimos 30 días')}</div>`;}
  return `<div class="card"><div class="hd" style="font-size:16px">${L('Telas mais usadas','Most used screens','Pantallas más usadas')}</div>${body}</div>`;}

/* ---------- LGPD: consentimento específico para dados de saúde ---------- */
function hcChk(){return `<label class="tchk thc"><input type="checkbox" id="hchk" ${ui.hchk?'checked':''}><span><b>${L('Consentimento para dados de saúde.','Health data consent.','Consentimiento para datos de salud.')}</b> ${L('Autorizo o Grow Up a tratar meus dados de saúde (peso, medidas, alimentação, sono, frequência cardíaca e passos) para registrar e acompanhar meu treino e minha dieta, inclusive o backup na nuvem se eu criar uma conta. Posso revogar quando quiser.','I authorize Grow Up to process my health data (weight, measurements, food, sleep, heart rate and steps) to log and track my training and diet, including the cloud backup if I create an account. I can withdraw this at any time.','Autorizo a Grow Up a tratar mis datos de salud (peso, medidas, alimentación, sueño, frecuencia cardíaca y pasos) para registrar y seguir mi entreno y mi dieta, incluida la copia en la nube si creo una cuenta. Puedo revocarlo cuando quiera.')}</span></label>`;}
function hcSettings(){const hc=S.prefs.hc;return `<div class="sub" style="margin-top:8px;font-size:12px">${hc?L('Consentimento para dados de saúde dado em ','Health data consent given on ','Consentimiento de datos de salud dado el ')+fmtD(String(hc.at).slice(0,10)):L('Consentimento para dados de saúde pendente.','Health data consent pending.','Consentimiento pendiente.')} · <button class="linkbtn" data-act="hcrev" style="font-size:12px">${L('Revogar','Withdraw','Revocar')}</button></div>`;}
Object.assign(A,{hcrev:()=>modal(L('Revogar consentimento','Withdraw consent','Revocar consentimiento'),`<p>${L('O Grow Up precisa dos dados de saúde para funcionar (peso, medidas, dieta e treinos são o próprio acompanhamento). Para revogar, escolha:','Grow Up needs health data to work (weight, measurements, diet and workouts are the tracking itself). To withdraw, choose:','Grow Up necesita los datos de salud para funcionar. Para revocar, elige:')}</p>
  <ul style="margin:8px 0 0 18px;line-height:1.5"><li>${L('<b>Excluir a conta</b>: apaga os dados da nuvem e os vínculos com profissionais.','<b>Delete account</b>: erases the cloud data and professional links.','<b>Eliminar la cuenta</b>: borra los datos de la nube.')}</li><li>${L('<b>Apagar os dados deste aparelho</b>: Android › Configurações › Apps › Grow Up › Armazenamento › Limpar dados.','<b>Erase this device’s data</b>: Android › Settings › Apps › Grow Up › Storage › Clear data.','<b>Borrar los datos de este dispositivo</b>.')}</li></ul>
  <p class="sub" style="margin-top:8px">${L('Antes, se quiser, use “Baixar backup” nos Ajustes.','If you want, use “Download backup” in Settings first.','Si quieres, exporta antes una copia.')}</p>`,[{l:L('Fechar','Close','Cerrar'),fn:closeModal}].concat(typeof logged==='function'&&logged()?[{l:L('Excluir conta','Delete account','Eliminar cuenta'),c:'primary',fn:()=>{closeModal();const b=document.createElement('button');b.dataset.act='cldel';if(A.cldel)A.cldel(b);}}]:[]))});
if(/[?&]gutest=1/.test(location.search))window.__T={S,ui,A,suggestion,alerts,dAdapt,dayValid,myItems,foodIdx,sumExtra,proAlertsHtml,render,scanLookup,proPdf,PRO,adaptCard,adaptBanner,proLogsHtml,renderHist,applyCoachFb,XL,VIDS,THS,EXST,EXIMG,splash,kitCur,applyTheme};

/* ---------- Kit Kalo: abertura grega (medalhão, anel de ouro, KALO e faixa grega) ---------- */
function kaloSplash(k){return `<div class="kl-medal"><svg class="kl-ring" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="76"/></svg><img src="${k.logo}" alt=""></div>`
  +`<span class="kl-wm" style="-webkit-mask-image:url(${k.word});mask-image:url(${k.word});width:${Math.round(42*k.wr)}px"></span>`
  +`<div class="kl-key"><svg viewBox="-2 0 200 16" aria-hidden="true"><path d="${KALO_KEY}"/></svg></div><div class="kl-gr">ΚΑΛΟΣ</div>`;}
