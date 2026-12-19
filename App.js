import React,{useState} from 'react';
import {View,Text,ScrollView,Pressable,Image,Linking,ActivityIndicator,StatusBar,Platform,TextInput} from 'react-native';
import * as Location from 'expo-location';
import * as Speech from 'expo-speech';
import {T,SCHEMES,DOCS} from './data';

const REPO='Ananya-Mittal/VARCHAS-Crop-Yield-Prediction'; // Colab publishes server.json here
const UA='varchas-student-app/1.0';
const C={g:'#1B5E20',g2:'#2E7D32',bg:'#F7F3E8',ink:'#1F2A1F',mut:'#5C6B5C',gold:'#F2A900',red:'#B3261E',line:'#E3DCC8'};
const top=Platform.OS==='android'?(StatusBar.currentHeight||24):50;
const get=async(u,o={},ms=20000)=>{const c=new AbortController();const id=setTimeout(()=>c.abort(),ms);try{const r=await fetch(u,{...o,signal:c.signal});if(!r.ok)throw Error(r.status);return await r.json();}finally{clearTimeout(id);}};
const km=(a,b,c,d)=>{const p=Math.PI/180,x=Math.sin((c-a)*p/2)**2+Math.cos(a*p)*Math.cos(c*p)*Math.sin((d-b)*p/2)**2;return 12742*Math.asin(Math.sqrt(x));};
const nz=s=>(s||'').toLowerCase().replace(/district|taluk/g,'').replace('bangalore','bengaluru').replace('mysore','mysuru').replace('belgaum','belagavi').replace('bellary','ballari').replace('bijapur','vijayapura').replace('gulbarga','kalaburagi').replace('shimoga','shivamogga').replace('tumkur','tumakuru').replace('chikmagalur','chikkamagaluru').replace('bagalkot','bagalkote').trim();
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');

const Card=({title,children})=><View style={{backgroundColor:'#fff',borderRadius:16,padding:16,marginBottom:14,borderWidth:1,borderColor:C.line,elevation:2,shadowColor:'#000',shadowOpacity:.06,shadowRadius:6,shadowOffset:{width:0,height:2}}}>{!!title&&<Text style={{fontSize:13,fontWeight:'700',color:C.mut,letterSpacing:.5,marginBottom:8}}>{title.toUpperCase()}</Text>}{children}</View>;
const Btn=({label,onPress,kind,small})=><Pressable accessibilityRole="button" onPress={onPress} style={({pressed})=>({backgroundColor:kind==='ghost'?'#fff':kind==='gold'?C.gold:C.g,borderWidth:kind==='ghost'?2:0,borderColor:C.g,paddingVertical:small?10:16,paddingHorizontal:18,borderRadius:14,marginVertical:5,opacity:pressed?.8:1})}><Text style={{color:kind==='ghost'?C.g:kind==='gold'?'#1F2A1F':'#fff',fontSize:small?15:18,fontWeight:'700',textAlign:'center'}}>{label}</Text></Pressable>;
const P=({children,mut,big,color})=><Text style={{fontSize:big?34:16,fontWeight:big?'800':'400',color:color||(mut?C.mut:C.ink),marginVertical:2}}>{children}</Text>;
const Input=p=><TextInput {...p} placeholderTextColor="#8a8a8a" style={{backgroundColor:'#fff',color:'#000',borderWidth:1.5,borderColor:C.line,borderRadius:12,padding:14,fontSize:17,marginVertical:5}}/>;
const Wait=({text})=><View style={{flexDirection:'row',alignItems:'center'}}><ActivityIndicator color={C.g}/><Text style={{marginLeft:10,color:C.mut,fontSize:15}}>{text}</Text></View>;

export default function App(){
  const [lang,setLang]=useState(null),[tab,setTab]=useState('home'),[loc,setLoc]=useState(null),[busy,setBusy]=useState(false),[err,setErr]=useState('');
  const [rain,setRain]=useState(null),[sat,setSat]=useState(null),[est,setEst]=useState({}),[banks,setBanks]=useState(null);
  const [api,setApi]=useState(null),[ds,setDs]=useState([]),[district,setDistrict]=useState(null);
  const [place,setPlace]=useState(''),[area,setArea]=useState('1'),[price,setPrice]=useState(''),[q,setQ]=useState(''),[ans,setAns]=useState(''),[asking,setAsking]=useState(false);
  const t=T[lang||'en'];

  const say=s=>{Speech.stop();Speech.speak(s,{language:{en:'en-IN',kn:'kn-IN',hi:'hi-IN'}[lang]||'en-IN'});};
  const findServer=async()=>{try{
    const s=await get(`https://raw.githubusercontent.com/${REPO}/main/server.json?t=${Date.now()}`,{},10000);
    const m=await get(s.url+'/meta',{},20000);setApi(s.url);setDs(m.districts);return{url:s.url,ds:m.districts};
  }catch(e){return null;}};
  const predict=async(url,d)=>{setDistrict(d);
    for(const c of ['paddy','ragi'])get(`${url}/predict?district=${encodeURIComponent(d)}&crop=${c}`,{},20000).then(r=>setEst(o=>({...o,[c]:r}))).catch(()=>setEst(o=>({...o,[c]:false})));};
  const findBanks=async(lat,lon)=>{
    const qy=`[out:json][timeout:25];nwr[amenity=bank](around:15000,${lat},${lon});out center 60;`;
    for(const ep of ['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']){try{
      const r=await get(ep+'?data='+encodeURIComponent(qy),{headers:{'User-Agent':UA}},25000);
      setBanks(r.elements.map(e=>{const a=e.lat??e.center?.lat,b=e.lon??e.center?.lon;return{id:e.id,lat:a,lon:b,name:e.tags?.name||'Bank',d:km(lat,lon,a,b)};}).filter(b=>b.lat!=null).sort((x,y)=>x.d-y.d).slice(0,8));return;
    }catch(e){}}
    setBanks(false);};
  const load=async(lat,lon,name,addr)=>{
    setLoc({lat,lon,name,addr});setRain(null);setSat(null);setEst({});setBanks(null);setAns('');setDistrict(null);setErr('');
    get(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=precipitation_sum&timezone=Asia%2FKolkata`)
      .then(w=>setRain(w.daily.precipitation_sum.reduce((a,b)=>a+(b||0),0))).catch(()=>setRain(false));
    findBanks(lat,lon);
    const sv=api?{url:api,ds}:await findServer();
    if(!sv){setSat(false);setEst({paddy:false,ragi:false});return;}
    get(`${sv.url}/satellite?lat=${lat}&lon=${lon}`,{},90000).then(setSat).catch(()=>setSat(false));
    const guess=[addr?.state_district,addr?.county,addr?.city_district,addr?.city].filter(Boolean).map(nz);
    const d=sv.ds.find(x=>guess.some(g=>g&&(nz(x)===g||g.includes(nz(x))||nz(x).includes(g))));
    if(d)predict(sv.url,d);
  };
  const short=r=>{const a=r.address||{};return [a.village||a.town||a.city||a.suburb,a.state_district].filter(Boolean).join(', ')||r.display_name;};
  const fromGps=async()=>{setBusy(true);setErr('');try{
    const {status}=await Location.requestForegroundPermissionsAsync();if(status!=='granted')throw Error('perm');
    const {coords:c}=await Location.getCurrentPositionAsync({accuracy:Location.Accuracy.Balanced});
    const r=await get(`https://nominatim.openstreetmap.org/reverse?format=json&addressdetails=1&lat=${c.latitude}&lon=${c.longitude}`,{headers:{'User-Agent':UA}});
    if(r.address?.state!=='Karnataka')setErr(t.notKa);else await load(c.latitude,c.longitude,short(r),r.address);
  }catch(e){setErr(t.err);}setBusy(false);};
  const fromName=async()=>{if(!place.trim())return;setBusy(true);setErr('');try{
    const r=await get(`https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=in&limit=5&q=${encodeURIComponent(place+', Karnataka')}`,{headers:{'User-Agent':UA}});
    const h=r.find(x=>x.address?.state==='Karnataka');if(!h)setErr(t.notKa);else await load(+h.lat,+h.lon,short(h),h.address);
  }catch(e){setErr(t.err);}setBusy(false);};
  const askAi=async()=>{if(!q.trim())return;setAsking(true);setAns('');try{
    const sv=api?{url:api}:await findServer();if(!sv)throw Error('srv');
    const context={place:loc?.name,rain7d_mm:rain||null,ndvi:sat?.ndvi,ndwi:sat?.ndwi,district,estimates:est,schemes:SCHEMES.map(([n,u,x])=>[n,x.en,u])};
    const r=await get(sv.url+'/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,lang,context})},45000);
    setAns(r.answer);
  }catch(e){setAns(t.wake);}setAsking(false);};

  if(!lang)return <View style={{flex:1,backgroundColor:C.g,justifyContent:'center',padding:28}}>
    <Text style={{fontSize:46,color:'#fff',fontWeight:'800',textAlign:'center'}}>ವರ್ಚಸ್</Text>
    <Text style={{fontSize:20,color:'#cfe8cf',textAlign:'center',marginBottom:36}}>Varchas</Text>
    {[['kn','ಕನ್ನಡ'],['hi','हिन्दी'],['en','English']].map(([k,l])=><Pressable key={k} onPress={()=>setLang(k)} style={{backgroundColor:'#fff',padding:20,borderRadius:16,marginVertical:7}}><Text style={{fontSize:24,fontWeight:'700',color:C.g,textAlign:'center'}}>{l}</Text></Pressable>)}
  </View>;

  if(!loc)return <ScrollView keyboardShouldPersistTaps="handled" style={{flex:1,backgroundColor:C.bg}} contentContainerStyle={{padding:24,paddingTop:top+40}}>
    <Text style={{fontSize:56,textAlign:'center'}}>🌾</Text>
    <Text style={{fontSize:22,fontWeight:'700',color:C.g,textAlign:'center',marginVertical:18}}>{t.welcome}</Text>
    <Btn label={'📍  '+t.allow} onPress={fromGps}/>
    <Text style={{textAlign:'center',color:C.mut,marginVertical:14}}>{t.or}</Text>
    <Input value={place} onChangeText={setPlace} placeholder="Mandya, Hassan, Tumakuru…" onSubmitEditing={fromName} returnKeyType="search"/>
    <Btn kind="ghost" label={t.search} onPress={fromName}/>
    {busy&&<Wait text="…"/>}{!!err&&<P color={C.red}>{err}</P>}
    <Btn small kind="ghost" label="🌐 ಕನ್ನಡ / हिन्दी / English" onPress={()=>setLang(null)}/>
  </ScrollView>;

  const ndvi=sat?.ndvi,gl=ndvi>=.5?t.g1:ndvi>=.3?t.g2:t.g3,gc=ndvi>=.5?C.g2:ndvi>=.3?'#B26A00':C.red;
  const rev=c=>est[c]?est[c].yield_kgha*(+area||0)*(+price||0):0;
  const Home=<>
    <Card title={t.rain}>{rain===null?<Wait text="…"/>:rain===false?<P mut>{t.none}</P>:<P big color={C.g}>🌧 {rain.toFixed(0)} <Text style={{fontSize:18}}>{t.mm}</Text></P>}</Card>
    <Card title={t.sat}>{sat===null?<Wait text="…"/>:sat===false?<><P mut>{t.wake}</P><Btn small kind="ghost" label={t.retry} onPress={()=>load(loc.lat,loc.lon,loc.name,loc.addr)}/></>:<>
      <P big color={gc}>{gl}</P><P mut>NDVI {ndvi?.toFixed(2)} · NDWI {sat.ndwi?.toFixed(2)} · {sat.start} → {sat.end}</P>
      <View style={{flexDirection:'row',marginTop:8}}>{[sat.rgb_url,sat.ndvi_url].map(u=><Image key={u} source={{uri:u}} style={{flex:1,aspectRatio:1,borderRadius:10,margin:3}}/>)}</View>
      <P mut>{t.satNote}</P><Text style={{fontSize:11,color:C.mut}}>Copernicus Sentinel-2 · Google Earth Engine</Text></>}</Card>
    <Card title={t.yt}>
      {!api&&sat===false?<P mut>{t.wake}</P>:!district&&ds.length>0?<><P>{t.pick}</P><ScrollView horizontal showsHorizontalScrollIndicator={false}>{ds.map(x=><Pressable key={x} onPress={()=>predict(api,x)} style={{backgroundColor:'#E8F0E3',borderRadius:20,paddingHorizontal:14,paddingVertical:9,marginRight:8}}><Text style={{color:C.g,fontWeight:'600'}}>{x}</Text></Pressable>)}</ScrollView></>:!district?<Wait text="…"/>:<>
      <P mut>📍 {district}</P>
      {['paddy','ragi'].map(c=>est[c]===undefined?<Wait key={c} text={t[c]}/>:est[c]===false?null:<View key={c} style={{backgroundColor:'#F1F6EC',borderRadius:12,padding:12,marginVertical:5}}>
        <Text style={{fontSize:16,fontWeight:'700',color:C.g}}>{c==='paddy'?'🌾':'🌿'} {t[c]}</Text>
        <P big>{Math.round(est[c].yield_kgha).toLocaleString('en-IN')}</P><P mut>{t.kgha}</P>
        {rev(c)>0&&<P>{t.inc}: {inr(rev(c))}  ·  {t.loan}: {inr(rev(c)*.3)}</P>}</View>)}
      <View style={{flexDirection:'row'}}><View style={{flex:1,marginRight:6}}><P mut>{t.area}</P><Input value={area} onChangeText={setArea} keyboardType="decimal-pad"/></View><View style={{flex:1}}><P mut>{t.price}</P><Input value={price} onChangeText={setPrice} keyboardType="decimal-pad"/></View></View>
      <P mut>{t.warn}</P><Btn small kind="ghost" label={'🔊 '+t.listen} onPress={()=>say(t.warn)}/></>}</Card>
  </>;
  const Banks=<Card title={t.near}>{banks===null?<Wait text="…"/>:banks===false?<><P mut>{t.err}</P><Btn small kind="ghost" label={t.retry} onPress={()=>{setBanks(null);findBanks(loc.lat,loc.lon);}}/></>:banks.length===0?<P mut>{t.none}</P>:banks.map(b=><View key={b.id} style={{borderTopWidth:1,borderColor:C.line,paddingVertical:10}}>
    <P>🏦 {b.name}</P><P mut>{b.d.toFixed(1)} {t.km}</P><Btn small kind="gold" label={t.dir} onPress={()=>Linking.openURL(`https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lon}`)}/></View>)}
    <Text style={{fontSize:11,color:C.mut,marginTop:6}}>© OpenStreetMap contributors</Text></Card>;
  const Schemes=<>
    <Card><P>📄 {DOCS[lang]}</P></Card>
    {SCHEMES.map(([n,u,x])=><Card key={n}><Text style={{fontSize:20,fontWeight:'800',color:C.g}}>{n}</Text><P>{x[lang]}</P>
      <View style={{flexDirection:'row'}}><View style={{flex:1}}><Btn small kind="ghost" label={'🔊 '+t.listen} onPress={()=>say(x[lang])}/></View><View style={{flex:1}}><Btn small label={t.open} onPress={()=>Linking.openURL(u)}/></View></View></Card>)}</>;
  const Ask=<Card><Input value={q} onChangeText={setQ} placeholder={t.askph} multiline style={{minHeight:80}}/><Btn label={t.send} onPress={askAi}/>
    {asking&&<Wait text="…"/>}{!!ans&&<><P>{ans}</P><Btn small kind="ghost" label={'🔊 '+t.listen} onPress={()=>say(ans)}/><P mut>{t.aiWarn}</P></>}</Card>;
  const Help=<><Card><Btn label={'☎  '+t.call+' 1800-180-1551'} onPress={()=>Linking.openURL('tel:18001801551')}/><Btn kind="ghost" label={t.grv} onPress={()=>Linking.openURL('https://pgportal.gov.in')}/></Card><Card><P>📄 {DOCS[lang]}</P></Card></>;
  const tabs=[['home','🏠',Home],['banks','🏦',Banks],['schemes','📜',Schemes],['ask','🤖',Ask],['help','☎️',Help]];

  return <View style={{flex:1,backgroundColor:C.bg}}>
    <View style={{backgroundColor:C.g,paddingTop:top+6,paddingBottom:14,paddingHorizontal:16,flexDirection:'row',alignItems:'center'}}>
      <View style={{flex:1}}><Text style={{color:'#fff',fontSize:20,fontWeight:'800'}}>ವರ್ಚಸ್ Varchas</Text><Text numberOfLines={1} style={{color:'#cfe8cf',fontSize:14}}>📍 {loc.name}</Text></View>
      <Pressable onPress={()=>{setLoc(null);setPlace('');}}><Text style={{color:'#fff',fontSize:15,padding:8,fontWeight:'700'}}>{t.change}</Text></Pressable>
      <Pressable onPress={()=>setLang(null)}><Text style={{fontSize:22,padding:6}}>🌐</Text></Pressable></View>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{padding:14}}>{tabs.find(x=>x[0]===tab)[2]}</ScrollView>
    <View style={{flexDirection:'row',backgroundColor:'#fff',borderTopWidth:1,borderColor:C.line,paddingBottom:Platform.OS==='ios'?18:6}}>
      {tabs.map(([k,e])=><Pressable key={k} onPress={()=>setTab(k)} style={{flex:1,alignItems:'center',paddingVertical:8,borderTopWidth:3,borderColor:k===tab?C.g:'transparent'}}>
        <Text style={{fontSize:22}}>{e}</Text><Text style={{fontSize:11,fontWeight:'700',color:k===tab?C.g:C.mut}}>{t[k]}</Text></Pressable>)}</View>
  </View>;
}