// All economic and social values below are fictional scenario parameters, not country rankings.
export const continents=['Северная Америка','Южная Америка','Европа','Африка','Азия','Океания'];
const rows=[
['Канада',0,2,185,100],['США',0,2,195,145],['Мексика',0,1,190,192],['Гватемала',0,0,216,219],['Куба',0,1,248,197],['Гаити',0,0,269,210],['Панама',0,1,248,240],
['Колумбия',1,1,262,271],['Венесуэла',1,1,293,262],['Эквадор',1,1,251,300],['Перу',1,1,269,326],['Бразилия',1,1,315,307],['Боливия',1,0,293,346],['Чили',1,1,278,389],['Аргентина',1,1,299,397],['Парагвай',1,1,316,359],['Уругвай',1,2,321,384],
['Исландия',2,2,429,95],['Норвегия',2,2,474,100],['Швеция',2,2,489,111],['Финляндия',2,2,508,103],['Великобритания',2,2,424,134],['Франция',2,2,454,159],['Испания',2,2,443,178],['Германия',2,2,480,145],['Польша',2,1,500,143],['Италия',2,2,484,176],['Греция',2,1,516,183],['Румыния',2,1,521,162],['Украина',2,1,539,145],
['Марокко',3,1,436,215],['Алжир',3,1,462,226],['Египет',3,1,533,225],['Сенегал',3,0,425,269],['Мали',3,0,454,260],['Нигерия',3,0,476,285],['Камерун',3,0,490,301],['Эфиопия',3,0,548,291],['Кения',3,0,539,318],['ДР Конго',3,0,504,321],['Танзания',3,0,530,340],['Ангола',3,0,489,346],['ЮАР',3,1,506,378],['Мадагаскар',3,0,580,359],
['Россия',4,1,685,107],['Турция',4,1,557,185],['Саудовская Аравия',4,2,586,235],['Иран',4,1,614,204],['Казахстан',4,1,651,166],['Пакистан',4,0,645,223],['Индия',4,1,672,249],['Бангладеш',4,0,703,248],['Китай',4,1,769,203],['Монголия',4,1,769,169],['Япония',4,2,870,190],['Южная Корея',4,2,837,215],['Таиланд',4,1,752,260],['Вьетнам',4,1,774,273],['Малайзия',4,1,789,299],['Индонезия',4,1,818,334],['Филиппины',4,1,838,288],
['Австралия',5,2,861,385],['Новая Зеландия',5,2,932,430],['Папуа — Новая Гвинея',5,0,890,329],['Фиджи',5,1,959,366]
];
export const economies=[{name:'Низкий доход',desc:'Ограниченные бюджеты усложняют восстановление; местные сообщества сдерживают эскалацию.',science:1,defense:25},{name:'Средний доход',desc:'Промышленный рост приносит ресурсы, но неравномерное развитие создаёт напряжение.',science:2,defense:45},{name:'Высокий доход',desc:'Сильные институты и наука сдерживают эскалацию; поляризация и соперничество сохраняются.',science:4,defense:65}];
export const causes=[
{id:'resources',name:'Дефицит ресурсов',desc:'Споры о доступе к воде, энергии и базовым благам.',strength:[1.35,1.05,.7]},
{id:'inequality',name:'Социальное неравенство',desc:'Разрыв между группами и неравный доступ к возможностям.',strength:[1.1,1.35,1.05]},
{id:'power',name:'Борьба за власть',desc:'Конкуренция элит и ослабление доверия к институтам.',strength:[1.2,1.1,.85]},
{id:'polarization',name:'Поляризация общества',desc:'Разделение общества и утрата готовности к компромиссу.',strength:[.85,1.1,1.35]},
{id:'rivalry',name:'Геополитическое соперничество',desc:'Конкуренция государств за влияние и престиж.',strength:[.75,1.15,1.3]},
{id:'drought',name:'Засуха',unlock:'drought',desc:'На 16 дней рост напряжённости +0,8. Затем 12 дней гуманитарной помощи: наука +6%, напряжённость −0,7/день в стране.',strength:[1.65,1.3,.85],duration:16,boost:12,science:.06,calm:.7,growth:.8},
{id:'famine',name:'Голод',unlock:'famine',desc:'На 14 дней рост напряжённости +1. Затем 14 дней продовольственной помощи: наука +8%, напряжённость −0,9/день.',strength:[1.8,1.35,.8],duration:14,boost:14,science:.08,calm:.9,growth:1},
{id:'religion',name:'Религиозный конфликт',unlock:'religion',desc:'Открытие: миролюбие +12, наука +9,6% постоянно. Каждый такой конфликт добавляет ещё +3 миролюбия (до 35). Миролюбие снижает напряжённость во всём мире.',strength:[1.5,1.5,1.5],growth:.65},
{id:'crisis',name:'Экономический кризис',unlock:'crisis',desc:'18 дней кризиса: рост напряжённости +0,9. Затем 18 дней подъёма: наука +12%, напряжённость −1/день в стране.',strength:[1.35,1.65,1.4],duration:18,boost:18,science:.12,calm:1,growth:.9},
{id:'trade',name:'Торговая война',unlock:'trade',desc:'22 дня торговой войны: рост напряжённости +0,6. Затем 14 дней восстановления торговли: наука +8%, напряжённость −0,7/день.',strength:[.85,1.5,1.7],duration:22,boost:14,science:.08,calm:.7,growth:.6}
];
export const countries=rows.map((r,i)=>({id:i,name:r[0],continent:r[1],economy:r[2],x:r[3],y:r[4],resilience:economies[r[2]].defense+(i*7%19)-9,science:economies[r[2]].science,cause:causes[(i*3+r[2])%5].id}));
export const difficulties={
easy:{name:'Полубог',tag:'Для знакомства',peaceChance:.008,peaceDays:5,income:6,science:.7,multiplier:1.6,event:.06,start:65,base:16,spread:1.3,prices:.8,mission:14,aid:1,exhaustion:.2,desc:'Щедрый старт, медленная наука, мягкая усталость от войны.'},
normal:{name:'Олимпиец',tag:'Обычная',peaceChance:.016,peaceDays:10,income:4,science:1.05,multiplier:1.8,event:.035,start:50,base:20,spread:1.15,prices:1,mission:10,aid:2,exhaustion:.4,desc:'Ограниченные ресурсы, мирные миссии и восстановление экономики.'},
hard:{name:'Титан',tag:'Сложная',peaceChance:.025,peaceDays:15,income:3.4,science:1.25,multiplier:2.2,event:.018,start:40,base:26,spread:1.05,prices:1.1,mission:7,aid:3,exhaustion:.55,desc:'Дорогая прокачка, сильная усталость от войны, три мирные миссии каждые 7 дней.'},
nightmare:{name:'Немезида',tag:'Сверхсложная',peaceChance:.035,peaceDays:15,income:3.1,science:1.28,multiplier:2.6,event:.016,start:36,base:28,spread:1.08,prices:1.1,mission:6,aid:3,exhaustion:.6,desc:'Скудный доход, быстрая наука и частые эпохи мира. Испытание для опытных игроков.'}
};
const skill=(id,name,branch,tier,parent,cost,icon,desc,effect={})=>({id,name,branch,tier,parent,cost,icon,desc,effect});
export const skills=[
// 14: arsenal. Numbers are additive unless the effect describes a percentage.
skill('arms','Клинки раздора',0,0,null,30,'⚔','Начальная напряжённость новой войны +8.',{start:8}),
skill('flame','Огненный дар',0,1,'arms',65,'✣','Рост напряжённости +0,15 в день.',{growth:.15}),
skill('forge','Кузница Ареса',0,1,'arms',65,'♜','Доход +1,5 влияния в день.',{income:1.5}),
skill('drought','Иссушение',0,2,'flame',90,'☀','Открывает засуху. После неё приходит гуманитарная помощь.',{unlock:'drought'}),
skill('famine','Пустые житницы',0,3,'drought',115,'♧','Открывает голод. После него приходит продовольственная помощь.',{unlock:'famine'}),
skill('tempered','Закалённая сталь',0,2,'flame',95,'⚒','Начальная напряжённость +6.',{start:6}),
skill('tribute','Дань Олимпу',0,2,'forge',100,'✧','Доход +1 влияния в день.',{income:1}),
skill('reserves','Военные резервы',0,3,'tribute',135,'▣','Поддержание войны дешевле на 15%.',{sustainDiscount:.15}),
skill('siege','Долгая осада',0,3,'tempered',130,'♜','Усталость от войны слабее на 15%.',{fatigue:.15}),
skill('embers','Тлеющие угли',0,3,'tempered',120,'✦','Рост в странах с низким доходом +0,2/день.',{poorGrowth:.2}),
skill('industry','Военная индустрия',0,3,'tribute',140,'⚙','Доход от войн +30%, но с общим пределом.',{warIncome:.3}),
skill('eternal','Вечная война',0,4,['siege','reserves'],210,'✶','Мирные миссии слабее на 20%.',{aid:.2}),
skill('inferno','Гнев Олимпа',0,4,['embers','famine'],220,'♨','Рост напряжённости +0,25/день.',{growth:.25}),
skill('mobilize','Второе дыхание',0,4,['industry','siege'],195,'✚','Поддержание войны даёт ещё +8 напряжённости.',{sustain:8}),
// 13: spread
skill('echo','Эхо конфликта',1,0,null,35,'⌁','Передача напряжённости +20%.',{spread:.2}),
skill('alliances','Цепь союзов',1,1,'echo',75,'◇','Случайное вовлечение +2 п.п./день.',{event:.02}),
skill('horizon','За горизонтом',1,1,'echo',85,'◎','Открывает передачу напряжённости между континентами.',{remote:.04}),
skill('crisis','Рецессия',1,2,'alliances',100,'▥','Открывает кризис: затем подъём экономики и ускорение науки.',{unlock:'crisis'}),
skill('trade','Торговые барьеры',1,2,'horizon',105,'▤','Открывает торговую войну: затем восстановление торговли.',{unlock:'trade'}),
skill('borders','Пограничное эхо',1,2,'alliances',100,'⌇','Региональная передача +15%.',{spread:.15}),
skill('sea','Морские пути',1,2,'horizon',110,'≈','Межконтинентальная передача +0,025.',{remote:.025}),
skill('pacts','Тайные пакты',1,3,'borders',145,'◇','Случайное вовлечение +1,5 п.п./день.',{event:.015}),
skill('diaspora','Дальние связи',1,3,'sea',155,'◉','Случайные события чаще выходят за пределы континента.',{global:.2}),
skill('shock','Ударная волна',1,3,'crisis',145,'⌁','Начальная напряжённость +5.',{start:5}),
skill('markets','Связанные рынки',1,3,'trade',150,'▦','Передача напряжённости +15%.',{spread:.15}),
skill('domino','Эффект домино',1,4,['pacts','diaspora'],240,'❖','Второе вовлечение при событии с вероятностью 35%.',{double:.35}),
skill('cascade','Каскад конфликтов',1,4,['shock','markets'],230,'⋈','Передача +20%; случайное вовлечение +1 п.п.',{spread:.2,event:.01}),
// 13: resistance to peace
skill('doubt','Туман сомнений',2,0,null,40,'☾','Скорость науки −8%.',{science:.08}),
skill('eclipse','Затмение разума',2,1,'doubt',90,'◐','Открывает откат науки на 5%. Перезарядка 20 дней.',{unlock:'eclipse'}),
skill('discord','Голос раздора',2,1,'doubt',80,'⛨','Рост напряжённости в богатых странах +0,18/день.',{richGrowth:.18}),
skill('religion','Спор о вере',2,2,'discord',95,'✺','Открывает религиозный конфликт. Миролюбие +12, наука +9,6%.',{unlock:'religion'}),
skill('veils','Покровы ночи',2,2,'eclipse',115,'◑','Скорость науки ещё −5%.',{science:.05}),
skill('defiance','Непокорность',2,2,'discord',110,'⛊','Мирные миссии слабее на 10%.',{aid:.1}),
skill('ritual','Ритуал затмения',2,3,'veils',145,'☽','Откат науки на 1 п.п. сильнее.',{eclipse:1}),
skill('silence','Час тишины',2,3,'veils',150,'◌','Перезарядка затмения короче на 4 дня.',{cooldown:4}),
skill('schism','Раскол',2,3,'religion',140,'✴','Религиозные конфликты растут на 0,25/день быстрее; миролюбие сохраняется.',{religionGrowth:.25}),
skill('tenacity','Упорство',2,3,'defiance',145,'⛨','Усталость от войны слабее на 15%.',{fatigue:.15}),
skill('oblivion','Забвение',2,4,['ritual','silence'],240,'⌬','Скорость науки ещё −10%.',{science:.1}),
skill('fracture','Разлом согласия',2,4,['schism','tenacity'],225,'✥','Рост напряжённости +0,2/день.',{growth:.2}),
skill('unyielding','Несломленная воля',2,4,'tenacity',210,'♜','Мирные миссии слабее ещё на 10%.',{aid:.1})
];
export function fresh(difficulty='normal',seed=Date.now()>>>0){return {version:4,peaceUntil:countries.map(()=>0),touristIncidents:0,enlightenments:0,difficulty,seed:seed||12345,day:1,power:difficulties[difficulty].start,peace:0,selected:24,continent:-1,cause:'polarization',manualWars:0,totalOutbreaks:0,randomWars:0,skills:[],eclipses:0,lastEclipse:-100,peaceLove:0,tension:countries.map(()=>0),activeCause:countries.map(()=>null),warSince:countries.map(()=>0),lastSustain:countries.map(()=>-100),cycles:countries.map(()=>null),speed:1,running:false,started:false,ended:null,events:[{day:1,text:'Эпоха равновесия: 40 даров, усталость от войны и ответ человечества.'}]}}
export const has=(s,id)=>s.skills.includes(id);
export function effects(s){const e={};for(const k of skills)if(has(s,k.id))for(const [key,n]of Object.entries(k.effect))if(typeof n==='number')e[key]=(e[key]||0)+n;return e}
export const protectedByPeace=(s,i)=>s.day<(s.peaceUntil?.[i]||0);
export const tourism=(s,i)=>Math.round((countries[i].economy+2)*1200*(1-s.tension[i]/110)*(protectedByPeace(s,i)?1.3:1));
export const warCount=s=>s.tension.filter(t=>t>=60).length;
export const average=s=>s.tension.reduce((a,b)=>a+b,0)/countries.length;
export const warCost=s=>Math.ceil(difficulties[s.difficulty].base*Math.pow(difficulties[s.difficulty].multiplier,s.manualWars));
export const skillCost=(s,k)=>Math.ceil(k.cost*difficulties[s.difficulty].prices*Math.pow(1.035,s.skills.length));
export function economy(s){const e=effects(s),wars=warCount(s),cfg=difficulties[s.difficulty];const base=cfg.income+(e.income||0);const tribute=Math.min(s.difficulty==='nightmare'?3:s.difficulty==='hard'?4:6,Math.sqrt(wars)*.65*(1+(e.warIncome||0)));const upkeep=wars*.045;return {base,tribute,upkeep,net:Math.max(1,base+tribute-upkeep)}}
export const income=s=>economy(s).net;
export const eclipseCost=s=>Math.ceil(65*Math.pow(1.65,s.eclipses)*difficulties[s.difficulty].prices);
export const eclipseCooldown=s=>Math.max(12,20-(effects(s).cooldown||0));
export const eclipseReady=s=>s.day-s.lastEclipse>=eclipseCooldown(s);
export const sustainCost=s=>Math.ceil((30+warCount(s)*1.2)*difficulties[s.difficulty].prices*(1-(effects(s).sustainDiscount||0)));
export const parents=k=>!k.parent?[]:Array.isArray(k.parent)?k.parent:[k.parent];
export const canBuy=(s,k)=>!s.ended&&s.started&&!has(s,k.id)&&s.power>=skillCost(s,k)&&parents(k).every(id=>has(s,id));
export const availableCause=(s,id)=>{const c=causes.find(c=>c.id===id);return !!c&&(!c.unlock||has(s,c.unlock))};
export function log(s,text){s.events.unshift({day:s.day,text});s.events=s.events.slice(0,40)}
function random(s){s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;return s.seed/4294967296}
export function affinity(s,i,cause=s.cause){const c=countries[i],a=causes.find(x=>x.id===cause)||causes[0];return a.strength[c.economy]*(c.cause===a.id?1.2:1)}
function outbreak(s,i,cause,start){if(protectedByPeace(s,i))return false;s.totalOutbreaks++;(s.pendingWarRewards??=[]).push({id:s.totalOutbreaks,country:i});s.tension[i]=Math.min(100,Math.max(60,start));s.activeCause[i]=cause;s.warSince[i]=s.day;const c=causes.find(c=>c.id===cause);if(c.duration&&!s.cycles[i])s.cycles[i]={cause,phase:'shock',until:s.day+c.duration};if(cause==='religion'){s.peaceLove=Math.min(35,s.peaceLove+3);log(s,`Ответ на религиозный конфликт: миролюбие выросло до ${s.peaceLove}.`)} }
export function ignite(s,i){if(!countries[i]||protectedByPeace(s,i)||s.ended||s.tension[i]>=60||s.power<warCost(s)||!availableCause(s,s.cause))return false;const paid=warCost(s);s.power-=paid;s.manualWars++;outbreak(s,i,s.cause,66+(effects(s).start||0)+Math.round((affinity(s,i)-1)*12));if(!s.started){s.started=true;s.running=true}log(s,`Дар Ареса: ${countries[i].name}. ${causes.find(c=>c.id===s.cause).name}. Цена: ${paid} ✧.`);checkEnd(s);return true}
export function buy(s,id){const k=skills.find(k=>k.id===id);if(!k||!canBuy(s,k))return false;s.power-=skillCost(s,k);s.skills.push(id);if(id==='religion'){s.peaceLove=Math.min(35,s.peaceLove+12);log(s,'Открыт спор о вере. Ответ человечества: миролюбие +12 и ускорение науки +9,6%.')}else log(s,`Открыто умение «${k.name}».`);return true}
export function eclipse(s){if(s.ended||!has(s,'eclipse')||s.power<eclipseCost(s)||s.peace<1||!eclipseReady(s))return false;const rollback=5+(effects(s).eclipse||0);s.power-=eclipseCost(s);s.eclipses++;s.lastEclipse=s.day;s.peace=Math.max(0,s.peace-rollback);log(s,`Затмение: наука отступила на ${rollback}%. Перезарядка ${eclipseCooldown(s)} дней.`);return true}
export function sustain(s,i){if(protectedByPeace(s,i)||s.ended||s.tension[i]<60||s.tension[i]>=100||s.day-s.lastSustain[i]<12||s.power<sustainCost(s))return false;s.power-=sustainCost(s);s.tension[i]=Math.min(100,s.tension[i]+16+(effects(s).sustain||0));s.lastSustain[i]=s.day;log(s,`Второе дыхание войны: ${countries[i].name}.`);return true}
export function counterFor(s,i){const c=s.cycles[i];if(!c)return null;const cause=causes.find(x=>x.id===c.cause);return {...c,name:c.phase==='shock'?cause.name:c.cause==='crisis'?'Экономический подъём':c.cause==='trade'?'Восстановление торговли':'Гуманитарная помощь',remaining:Math.max(0,c.until-s.day),science:c.phase==='recovery'?cause.science:0}}
export function scienceState(s){const e=effects(s);const recovery=Math.min(.6,s.cycles.reduce((n,c)=>n+(c?.phase==='recovery'?causes.find(x=>x.id===c.cause).science:0),0));const peaceLove=s.peaceLove*.008;const wartime=countries.reduce((a,c)=>a+c.science*(s.tension[c.id]>=60?.8:1),0)/countries.reduce((a,c)=>a+c.science,0);const multiplier=difficulties[s.difficulty].science*Math.max(.6,1-(e.science||0))*(1+recovery+peaceLove);const globalWarSlowdown=warCount(s)/countries.length>.75?.12:0;const rate=(.22+average(s)*.0018+Math.min(.18,s.day*.0006))*wartime*multiplier*(1-globalWarSlowdown);return {rate,recovery,peaceLove,multiplier,globalWarSlowdown}}
export function checkEnd(s){if(s.ended)return;if(s.peace>=100)s.ended='peace';else if(warCount(s)===countries.length)s.ended='win';if(s.ended){s.running=false;log(s,s.ended==='win'?'Все страны охвачены войной. Арес победил.':'Всеобщее благоденствие достигнуто. Человечество выбрало мир.')}}
export function tick(s){if(!s.running||!s.started||s.ended)return;s.day++;s.power+=income(s);const old=[...s.tension],cfg=difficulties[s.difficulty],e=effects(s);for(let i=0;i<countries.length;i++){const cycle=s.cycles[i];if(cycle&&s.day>=cycle.until){if(cycle.phase==='shock'){const c=causes.find(c=>c.id===cycle.cause);cycle.phase='recovery';cycle.until=s.day+c.boost;log(s,`${countries[i].name}: ${cycle.cause==='crisis'?'кризис сменился экономическим подъёмом':cycle.cause==='trade'?'торговля восстанавливается':'началась гуманитарная помощь'}. Наука +${Math.round(c.science*100)}% на ${c.boost} дней.`)}else{s.cycles[i]=null;log(s,`${countries[i].name}: временное ускорение науки завершилось.`)}}}
const wars=warCount(s),perCont=continents.map((_,j)=>countries.filter(c=>c.continent===j&&old[c.id]>=60).length);
s.tension=old.map((t,i)=>{if(protectedByPeace(s,i))return 0;const c=countries[i],local=perCont[c.continent]-(t>=60?1:0),remote=wars-perCont[c.continent];const transmission=(Math.sqrt(local)*.19*(1+(e.spread||0))+Math.sqrt(remote)*(e.remote||0))*cfg.spread;const vulnerability=affinity(s,i,s.activeCause[i]||c.cause);const active=causes.find(a=>a.id===s.activeCause[i]);const cycle=s.cycles[i];const shock=cycle?.phase==='shock'?(causes.find(a=>a.id===cycle.cause)?.growth||0):s.activeCause[i]==='religion'?.65+(e.religionGrowth||0):0;
const growth=t>0?(.13+vulnerability*.10+(e.growth||0)+(c.economy===0?e.poorGrowth||0:0)+(c.economy===2?e.richGrowth||0:0)+shock):0;
const calm=t>0?c.resilience*.002+s.peace*.0015+s.peaceLove*.005:0;
const fatigue=t>=60&&s.day-s.warSince[i]>25?cfg.exhaustion*(1-Math.min(.5,e.fatigue||0))*(1+Math.min(1,(s.day-s.warSince[i]-25)/100)):0;
const recovery=cycle?.phase==='recovery'?causes.find(a=>a.id===cycle.cause).calm:0;
return Math.max(0,Math.min(100,t+transmission+growth-calm-fatigue-recovery))});
s.tension.forEach((t,i)=>{if(t>=60&&old[i]<60){let source=countries.find(c=>c.continent===countries[i].continent&&old[c.id]>=60);const cause=source?s.activeCause[source.id]||countries[i].cause:countries[i].cause;outbreak(s,i,cause,t);log(s,`Распространение: ${countries[i].name} вступает в войну.`)}});
if(wars>0&&random(s)<Math.min(.16,cfg.event+(e.event||0))){const sources=countries.filter(c=>s.tension[c.id]>=60);if(sources.length){const source=sources[Math.floor(random(s)*sources.length)];const count=random(s)<(e.double||0)?2:1;for(let n=0;n<count;n++){let options=countries.filter(c=>s.tension[c.id]<60&&!protectedByPeace(s,c.id));if(!options.length)break;const nearby=options.filter(c=>c.continent===source.continent);if(nearby.length&&random(s)<.8-(e.global||0))options=nearby;const c=options[Math.floor(random(s)*options.length)];outbreak(s,c.id,s.activeCause[source.id]||c.cause,65);s.randomWars++;log(s,`Случайное вовлечение: ${c.name} вслед за ${source.name}. Влияние не потрачено.`)}}}
worldEvents(s);
s.peace=Math.min(100,s.peace+scienceState(s).rate);
if(s.day%cfg.mission===0){let active=countries.filter(c=>s.tension[c.id]>0);for(let j=0;j<cfg.aid&&active.length;j++){const k=Math.floor(random(s)*active.length),c=active.splice(k,1)[0],before=s.tension[c.id];const incident=random(s);if(incident<.16&&!protectedByPeace(s,c.id)){const attack=incident<.08;const rise=attack?10:7;s.tension[c.id]=Math.min(100,before+rise);if(before<60&&s.tension[c.id]>=60){outbreak(s,c.id,c.cause,s.tension[c.id]);s.randomWars++}log(s,`Миссия ООН: ${c.name}. ${attack?'Местная вооружённая группа напала на миротворцев':'Возникла борьба за гуманитарную помощь'}. Миссия сорвана, напряжённость +${rise}.${before<60&&s.tension[c.id]>=60?' Началась война.':''}`)}else{s.tension[c.id]=Math.max(0,before-(8+c.science)*(1-Math.min(.55,e.aid||0)));log(s,`Мирная миссия ООН: ${c.name}. ${before>=60&&s.tension[c.id]<60?'Подписано перемирие.':'Напряжённость снизилась.'}`)}}}
if(s.day%35===0)log(s,`Всеобщее благоденствие: ${Math.floor(s.peace)}%. Ускорения науки: +${Math.round((scienceState(s).recovery+scienceState(s).peaceLove)*100)}%.`);checkEnd(s)}
// Tourism events and peace protection use the same seeded simulation clock as wars.
export function worldEvents(s){
 const cfg=difficulties[s.difficulty];
 for(const c of countries)if(s.peaceUntil[c.id]===s.day)log(s,`${c.name}: эпоха мира завершилась. Страна снова подвержена напряжённости.`);
 if(random(s)<cfg.peaceChance){
  const candidates=countries.filter(c=>!protectedByPeace(s,c.id)&&s.tension[c.id]>0);
  if(candidates.length){const c=candidates[Math.floor(random(s)*candidates.length)];s.peaceUntil[c.id]=s.day+cfg.peaceDays;s.tension[c.id]=0;s.activeCause[c.id]=null;s.warSince[c.id]=0;s.enlightenments++;log(s,`${c.name}: просветление — эпоха мира на ${cfg.peaceDays} дней. Война прекращена; новые конфликты невозможны до дня ${s.peaceUntil[c.id]}.`)}
 }
 if(random(s)<.08){
  const host=countries[Math.floor(random(s)*countries.length)];
  const visitors=countries.filter(c=>c.id!==host.id);const origin=visitors[Math.floor(random(s)*visitors.length)];
  if(random(s)<tourism(s,host.id)/5000){
   s.touristIncidents++;const delta=8+Math.floor(random(s)*15);const changed=[];
   for(const [c,amount]of [[host,delta],[origin,Math.ceil(delta*.6)]]){
    if(protectedByPeace(s,c.id)){changed.push(`${c.name}: мирная защита`);continue}
    const before=s.tension[c.id];s.tension[c.id]=Math.min(100,before+amount);
    if(before<60&&s.tension[c.id]>=60){outbreak(s,c.id,c.cause,s.tension[c.id]);s.randomWars++;changed.push(`${c.name}: началась война`)}else changed.push(`${c.name}: напряжённость +${amount}`);
   }
   log(s,`Туризм: преступление против путешественников из ${origin.name} в стране ${host.name}. ${changed.join('; ')}.`);
  }
 }
}
export function migrateSave(s){if(s?.version===2){const n={...fresh(s.difficulty),...s,version:3,lastEclipse:-100,peaceLove:0,warSince:countries.map((_,i)=>s.tension?.[i]>=60?s.day:0),lastSustain:countries.map(()=>-100),cycles:countries.map(()=>null),running:false};log(n,'Партия обновлена: действуют 40 умений и новый баланс.');return migrateSave(n)}if(s?.version===3){return {...s,version:4,peaceUntil:countries.map(()=>0),touristIncidents:0,enlightenments:0,running:false}}return s}
export function validSave(s){return !!(s&&s.version===4&&Array.isArray(s.peaceUntil)&&s.peaceUntil.length===countries.length&&s.peaceUntil.every(n=>Number.isInteger(n)&&n>=0)&&Number.isInteger(s.touristIncidents)&&Number.isInteger(s.enlightenments)&&difficulties[s.difficulty]&&Array.isArray(s.tension)&&s.tension.length===countries.length&&s.tension.every(t=>Number.isFinite(t)&&t>=0&&t<=100)&&Array.isArray(s.skills)&&s.skills.every(id=>skills.some(k=>k.id===id))&&Array.isArray(s.activeCause)&&s.activeCause.length===countries.length&&[s.warSince,s.lastSustain,s.cycles].every(a=>Array.isArray(a)&&a.length===countries.length)&&s.cycles.every(c=>c===null||(causes.some(a=>a.id===c.cause)&&['shock','recovery'].includes(c.phase)&&Number.isFinite(c.until)))&&Number.isFinite(s.peaceLove)&&s.peaceLove>=0&&s.peaceLove<=35&&Number.isFinite(s.power)&&s.power>=0&&Number.isFinite(s.peace)&&s.peace>=0&&s.peace<=100&&Number.isInteger(s.manualWars)&&s.manualWars>=0&&Number.isInteger(s.day)&&s.day>0&&countries[s.selected]&&causes.some(c=>c.id===s.cause)&&Array.isArray(s.events)&&s.events.every(e=>typeof e.text==='string'&&Number.isFinite(e.day)))}
