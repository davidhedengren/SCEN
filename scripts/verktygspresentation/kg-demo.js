async () => {
  // Local fixture only. The browser blocks every Supabase request.
  const groups=[{id:11,namn:'Fysik · NA26a',kurs:'fy1',kod:'DEMO26',elever:24,aktiva:21,larare:['Alex Lind'],synlig:true},
    {id:12,namn:'Matematik · NA26a',kurs:'ma2',kod:'DEMO27',elever:24,aktiva:21,larare:['Alex Lind'],synlig:true}];
  const areas=['arbete','rorelseenergi','effekt'];
  const pass={id:91,titel:'Inför Prov v.50',kurs:'fy1',aktiv:true,grupper:[groups[0]],antal:15,kod:'PROV50',
    omraden:areas,nivaer:['E','C','A'],spar:null,datum:'2026-12-11',tranat:21,alla:false,klara:0};
  const names=['Alva Berg','Amir Dahlin','Elin Ek','Elliot Falk','Freja Holm','Hugo Järv','Ida Lind','Isak Lund','Julia Moss','Leo Nord','Livia Sand','Malte Vik',
    'Maja Alm','Milo Bo','Mira Ed','Noah Flor','Nora Hall','Olivia Hav','Omar Lid','Sara Löv','Thea Nor','Vera Ryd','Viggo Sjö','Zoe Ås'];
  // Fiktiva matematiksvar på uppgifter ur kursens riktiga bank, för förmågorna.
  const tal=n=>{let x=n*2654435761>>>0;return()=>(x=Math.imul(x^x>>>15,2246822519)+0x9e3779b9>>>0,(x>>>8)/16777216);};
  const styrka={begrepp:.74,procedur:.83,'problemlösning':.52,modellering:.6,resonemang:.46};
  const svar=async(kurs,i)=>{
    const kd=await provKursData(kurs),slump=tal(i+7),bank=kd.bank.filter(t=>formagorFor(t).length&&!t.ursprungsId);
    const per=Object.keys(styrka).map(k=>bank.filter(t=>formagorFor(t).includes(k)));
    return Array.from({length:40},(_,n)=>{const u=per[n%per.length],t=u[Math.floor(slump()*u.length)],f=formagorFor(t);
      const p=f.reduce((a,k)=>a+styrka[k],0)/f.length+((i*7)%9-4)*.035;return[t.id,slump()<p,null];});};
  const matte=async()=>{const kd=await provKursData('ma2'),o=kd.kapitel[0].omraden;
    return{kurs:'ma2',forsok:40,ratt:25,vecka:6,senast:new Date().toISOString(),
      omraden:[[.81,12,10],[.72,10,7],[.51,9,4],[.44,9,4]].map(([m,f,r],i)=>({omr:o[i],m,f,r}))};};
  const students=names.map((namn,i)=>({id:'demo-'+i,namn,epost:'',vecka:i<21?(i?12+i:18):0,vecka_ratt:i<21?9+Math.floor(i*.7):0,
    senaste:40,senaste_ratt:24+i%14,uppgifter:80+i*11,senast:i<21?new Date().toISOString():null,klass:{id:41,namn:'NA26a'}}));
  window.demo={groups,pass,students,matte,medlem:false,calls:[],assigned:true};
  klassRpc=async(name,args={})=>{
    demo.calls.push({name,args});
    if(name==='kg_lar_grupper')return{ok:true,kursstod:true,grupper:groups};
    if(name==='kg_lar_elever'&&Number(args.p_grupp)===13)return{ok:true,elever:[]};
    if(name==='kg_lar_elever')return{ok:true,elever:students};
    if(name==='kg_prov_elevval')return{ok:true,elevval:true,elever:students.map(e=>({id:e.id,namn:e.namn,grupper:[11]}))};
    if(name==='kg_lar_elev')return{ok:true,namn:'Alva Berg',epost:'',uppgifter:80,streak:2,
      dagar:Object.fromEntries([[0,4],[1,6],[3,8],[8,6],[10,8]].map(([offset,n])=>{
        const d=new Date(Date.now()-offset*864e5);return[d.toLocaleDateString('sv-SE'),n];})),
      kurser:[{kurs:'fy1',forsok:40,ratt:24,vecka:12,senast:new Date().toISOString(),omraden:[
        {omr:'effekt',m:.39,f:10,r:4},{omr:'rorelseenergi',m:.47,f:8,r:4},
        {omr:'arbete',m:.79,f:10,r:8},{omr:'enheter',m:.82,f:6,r:5},{omr:'densitet',m:.58,f:6,r:3}]},await demo.matte()],
      pass:[{titel:pass.titel,antal:15,klara:15,ratt:15,aktiv:true}]};
    if(name==='kg_prov_mina')return{ok:true,prov:[pass]};
    if(name==='kg_prov_for_mig')return demo.assigned?[pass]:[];
    if(name==='kg_lar_grupp_omraden')return{ok:true,omraden:{arbete:{m:.78,elever:21,forsok:105,ratt:87},rorelseenergi:{m:.63,elever:19,forsok:95,ratt:67},effekt:{m:.42,elever:18,forsok:90,ratt:43}}};
    if(name==='kg_prov_sammanstallning')return{ok:true,prov:pass,elever:24,tranat:21,uppgifter:258,
      elevlista:students.map((e,i)=>({namn:e.namn,klara:[15,15,15,15,15,15,15,15,15,15,15,15,12,11,10,10,9,8,7,6,5,0,0,0][i],
        ratt:[15,14,13,13,12,12,11,11,10,10,9,8,7,6,5,5,4,3,3,2,2,0,0,0][i]})),
      omraden:{arbete:{forsok:90,ratt:75,elever:21},rorelseenergi:{forsok:90,ratt:63,elever:21},effekt:{forsok:78,ratt:37,elever:18}}};
    if(name==='kg_prov_skapa'||name==='kg_prov_skapa_med_elever'){
      Object.assign(pass,{titel:args.p_titel,omraden:args.p_omraden,nivaer:args.p_nivaer,antal:args.p_antal});
      return{ok:true,id:91,kod:pass.kod};
    }
    if(name==='kg_lar_grupp_svar')return{ok:true,elever:await Promise.all(students.map(async(e,i)=>({id:e.id,namn:e.namn,svar:i<21?await svar(args.p_kurs,i):[]})))};
    if(name==='kg_lar_elev_svar')return{ok:true,kurser:{ma2:await svar('ma2',0)}};
    if(name==='kg_lar_fokus'){const nu=Date.now(),for_=s=>new Date(nu-s*1000).toISOString();
      return{ok:true,nu:new Date(nu).toISOString(),elever:students.map((e,i)=>({namn:e.namn,online:i<21,fokus:i<21?![4,11].includes(i):null,
        sedan:i<21?for_([4,11].includes(i)?45+i*9:240+i*31):null,senast:i<21?for_(5):null,borta_sek:[4,11].includes(i)?60+i*14:i%4===0&&i<21?35+i*12:0,byten:[4,11].includes(i)?2:i%4===0&&i<21?1+i%3:0,uppgifter_idag:i<21?5+(i*5)%9:0}))};}
    if(name==='kg_lar_grupp_skapa_kurs'){const g={id:13,namn:args.p_namn,kurs:args.p_kurs,kod:'K7M4XQ',elever:0,aktiva:0,larare:['Alex Lind'],synlig:true};groups.push(g);return{ok:true,...g};}
    if(name==='kg_bli_larare')return{ok:true,larare:true,profil:{namn:args.p_namn,skola:{id:10,namn:args.p_skola}}};
    if(name==='kg_min_larprofil')return{ok:true,profil:larProfil,larare:arGruppLarare,elev:arElevRoll};
    if(name==='kg_min_klass')return{id:41,namn:'NA26a'};
    if(name==='kg_min_skola')return{ok:true,skola:null};
    if(name==='kg_klasser')return['NA26a','NA26b','TE26a','SA26a','EK26a','ES26a'].map((namn,i)=>({id:41+i,namn}));
    if(name==='kg_skolor'||name==='kg_skola_sok')return[{id:10,namn:'Exempelgymnasiet',larare:3},{id:11,namn:'Norra Exempelgymnasiet',larare:2},{id:12,namn:'Södra Exempelgymnasiet',larare:1}];
    if(name==='kg_skola_larare')return[{namn:'Alex Lind',godkand:true,grupper:groups.map(g=>({id:g.id,namn:g.namn,med:demo.medlem}))},{namn:'Sara Ek',godkand:true,grupper:[{id:31,namn:'Matematik · TE26a',med:false}]},{namn:'Kim Dal',godkand:false,grupper:[]}];
    if(name==='kg_anslut_kod'||name==='kg_grupp_ga_med'){demo.medlem=demo.assigned=true;return{ok:true,typ:'grupp',grupp:groups[0]};}
    if(name==='kg_mina_grupper')return demo.medlem?[groups[0]]:[];
    if(name==='kg_lar_elevlista'&&Number(args.p_grupp)===13)return{ok:true,klassimport:true,elever:students.map((e,i)=>({...e,klass:i%6===5?{id:42,namn:'NA26b'}:e.klass,medlem:false,grupper:[]}))};
    if(name==='kg_lar_elevlista')return{ok:true,klassimport:true,elever:students.map(e=>({...e,medlem:true,grupper:[groups[0]]}))};
    return{ok:true};
  };
  // Authentication is a synthetic browser-local account, never a usable credential.
  session={access_token:'local-demo-only',user:{id:'demo-teacher',email:'alex@example.test',user_metadata:{full_name:'Alex Lind'}}};
  larProfil={namn:'Alex Lind',skola:{id:10,namn:'Exempelgymnasiet'}};
  arLarare=false;arGruppLarare=true;arAdmin=false;
  document.documentElement.dataset.theme='light';
  kgRegistreraForsok=()=>{};kgLoggaHandelse=()=>{};
  renderHome();
}
