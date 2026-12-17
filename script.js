const SAVE_KEY = "empire_builder_v3";

const CLEAN_BUSINESSES = [
  { id:"coffee", name:"Coffee Shop", icon:"☕", price:5000, income:450, expense:120, value:4000, desc:"A neighborhood coffee business." },
  { id:"laundry", name:"Laundromat", icon:"🧺", price:9000, income:700, expense:180, value:7500, desc:"Reliable daily customer traffic." },
  { id:"carwash", name:"Car Wash", icon:"🚘", price:14000, income:1050, expense:300, value:11500, desc:"A growing local service business." },
  { id:"restaurant", name:"Restaurant", icon:"🍽️", price:22000, income:1600, expense:550, value:18000, desc:"Build a recognizable dining brand." },
  { id:"gas", name:"Gas Station", icon:"⛽", price:35000, income:2300, expense:850, value:29000, desc:"A high-volume retail operation." },
  { id:"gym", name:"Fitness Center", icon:"🏋️", price:50000, income:3100, expense:1100, value:42000, desc:"Memberships create recurring income." },
  { id:"supermarket", name:"Supermarket", icon:"🛒", price:75000, income:4600, expense:1700, value:63000, desc:"A larger retail operation." },
  { id:"hotel", name:"Hotel", icon:"🏨", price:110000, income:6800, expense:2500, value:92000, desc:"A hospitality business with scale." },
  { id:"dealer", name:"Car Dealership", icon:"🚗", price:160000, income:9200, expense:3400, value:135000, desc:"A premium vehicle business." },
  { id:"shopping", name:"Shopping Center", icon:"🏬", price:250000, income:14500, expense:5200, value:210000, desc:"Multiple tenants and revenue streams." },
  { id:"office", name:"Office Building", icon:"🏢", price:400000, income:22000, expense:8000, value:340000, desc:"Long-term commercial property." },
  { id:"tech", name:"Tech Company", icon:"💻", price:650000, income:36000, expense:12500, value:550000, desc:"A scalable technology operation." }
];

const UNDERGROUND_BUSINESSES = [
  { id:"club", name:"Underground Club", icon:"🌃", price:2500, income:380, expense:110, value:2000, desc:"An exclusive nightlife operation." },
  { id:"gaming", name:"Private Gaming Room", icon:"🎲", price:5500, income:650, expense:180, value:4500, desc:"A private entertainment business." },
  { id:"exchange", name:"Black-Market Exchange", icon:"💱", price:9000, income:1100, expense:350, value:7500, desc:"A high-risk underground enterprise." },
  { id:"syndicate", name:"Syndicate Headquarters", icon:"🏛️", price:18000, income:2100, expense:700, value:15000, desc:"A major underground organization." },
  { id:"casino", name:"Underground Casino", icon:"🎰", price:35000, income:4200, expense:1500, value:29000, desc:"A large-scale underground venue." }
];

const BANKS = [
  { id:"harbor", name:"Harborline Community", fee:0, conversion:20 },
  { id:"meridian", name:"Meridian National", fee:25, conversion:15 },
  { id:"sterling", name:"Sterling Private", fee:75, conversion:10 }
];

const MISSIONS = {
  small: [
    { id:"gas", name:"Gas Station Score", icon:"⛽", min:600, max:1200, risk:12, rep:4, xp:15, heat:9, crew:1, desc:"A small-scale opportunity." },
    { id:"pawn", name:"Pawnshop Score", icon:"💎", min:1000, max:2200, risk:19, rep:6, xp:20, heat:13, crew:1, desc:"A more demanding opportunity." },
    { id:"jewel", name:"Small Jewelry Store", icon:"💍", min:1800, max:3500, risk:25, rep:8, xp:25, heat:16, crew:2, desc:"A higher-value mission." },
    { id:"convenience", name:"Convenience Bank", icon:"🏦", min:3000, max:5500, risk:32, rep:10, xp:30, heat:19, crew:2, desc:"A difficult small-tier mission." }
  ],
  big: [
    { id:"bank", name:"Regular Bank", icon:"🏦", min:10000, max:22000, risk:35, rep:15, xp:40, heat:22, crew:2, desc:"A major opportunity." },
    { id:"mediumjewel", name:"Medium Jewelry Store", icon:"💎", min:18000, max:35000, risk:42, rep:18, xp:50, heat:26, crew:3, desc:"A high-value mission." },
    { id:"privatebank", name:"Private-Owned Bank", icon:"🏛️", min:35000, max:70000, risk:49, rep:22, xp:65, heat:30, crew:3, desc:"An advanced mission." },
    { id:"bigjewel", name:"Major Jewelry Store", icon:"💍", min:70000, max:140000, risk:57, rep:28, xp:80, heat:35, crew:4, desc:"An elite-tier opportunity." },
    { id:"casino", name:"Casino Heist", icon:"🎰", min:300000, max:650000, risk:65, rep:40, xp:120, heat:42, crew:5, desc:"One of the biggest opportunities available." },
    { id:"international", name:"International Bank", icon:"🌐", min:600000, max:1200000, risk:75, rep:60, xp:180, heat:50, crew:6, desc:"The highest-value mission on the board." }
  ]
};

const ACHIEVEMENTS = [
  { id:"first", name:"First Steps", desc:"Purchase your first business.", test:s=>s.businesses.length>=1 },
  { id:"three", name:"Growing Portfolio", desc:"Own three legitimate businesses.", test:s=>s.businesses.filter(b=>b.type==="clean").length>=3 },
  { id:"five", name:"Business Builder", desc:"Own five businesses.", test:s=>s.businesses.length>=5 },
  { id:"ten", name:"Empire Status", desc:"Own ten businesses.", test:s=>s.businesses.length>=10 },
  { id:"profit", name:"First $10K", desc:"Earn $10,000 lifetime profit.", test:s=>s.lifetimeProfit>=10000 },
  { id:"rich", name:"Quarter Million", desc:"Reach $250,000 net worth.", test:s=>netWorth(s)>=250000 },
  { id:"crew", name:"Team Player", desc:"Hire three crew members.", test:s=>s.crew.length>=3 },
  { id:"level5", name:"Rising Star", desc:"Reach level five.", test:s=>s.level>=5 },
  { id:"rep", name:"Known Name", desc:"Reach 100 reputation.", test:s=>s.reputation>=100 },
  { id:"mission", name:"Mission Complete", desc:"Complete your first mission.", test:s=>s.missionsCompleted>=1 }
];

const UPGRADES = [
  { id:"marketing", name:"Marketing Campaign", desc:"+10% legitimate business revenue per level.", cost:5000, max:5 },
  { id:"efficiency", name:"Operational Efficiency", desc:"Reduce business expenses by 5% per level.", cost:6500, max:5 },
  { id:"management", name:"Management Training", desc:"Increase business reputation and daily XP.", cost:8000, max:5 },
  { id:"security", name:"Risk Management", desc:"Reduce mission risk slightly per level.", cost:10000, max:5 }
];

function freshGame(path) {
  return {
    path,
    day:1,
    cleanCash:path==="clean"?5000:0,
    dirtyCash:path==="underground"?5000:0,
    bankBalance:0,
    bankId:null,
    businesses:[],
    crew:[],
    heat:0,
    stress:0,
    reputation:0,
    xp:0,
    level:1,
    lifetimeProfit:0,
    missionsCompleted:0,
    missionsFailed:0,
    missionHistory:[],
    history:["Your empire has officially started."],
    financialHistory:[],
    achievements:[],
    upgrades:{marketing:0,efficiency:0,management:0,security:0},
    cleanUnlocked:false,
    undergroundUnlocked:path==="underground",
    dailyRevenue:0,
    dailyExpenses:0,
    dailyNet:0,
    filter:"all",
    missionFilter:"small",
    opportunity:"Advance the day to discover new opportunities.",
    marketEvent:null
  };
}

let game = null;

function money(n) {
  return "$" + Math.floor(n || 0).toLocaleString("en-US");
}
function rand(min,max) {
  return Math.floor(Math.random()*(max-min+1))+min;
}
function netWorth(s=game) {
  return s.cleanCash+s.dirtyCash+s.bankBalance+
    s.businesses.reduce((sum,b)=>sum+(b.value||0),0);
}
function log(message) {
  game.history.unshift(message);
  game.history = game.history.slice(0,12);
}
function addXP(amount) {
  game.xp += amount;
  while(game.xp >= game.level*100) {
    game.xp -= game.level*100;
    game.level++;
    game.reputation += 5;
    log(`Level up! You reached level ${game.level}.`);
  }
}
function save() {
  localStorage.setItem(SAVE_KEY,JSON.stringify(game));
}
function load() {
  try {
    const saved=JSON.parse(localStorage.getItem(SAVE_KEY));
    if(saved && saved.path) {
      game={...freshGame(saved.path),...saved};
      game.upgrades={...freshGame(saved.path).upgrades,...saved.upgrades};
      return true;
    }
  } catch(e) {}
  return false;
}
function cashFor(type) {
  return type==="clean" ? game.cleanCash : game.dirtyCash;
}
function setCash(type,value) {
  if(type==="clean") game.cleanCash=value;
  else game.dirtyCash=value;
}
function spend(type,amount) {
  if(cashFor(type)<amount) return false;
  setCash(type,cashFor(type)-amount);
  return true;
}
function addCash(type,amount) {
  setCash(type,cashFor(type)+amount);
}
function ownedCount(type) {
  return game.businesses.filter(b=>!type||b.type===type).length;
}
function cleanBusinessCount() {
  return ownedCount("clean");
}
function isUndergroundAvailable() {
  return game.path==="underground" || game.undergroundUnlocked;
}
function isCleanAvailable() {
  return game.path==="clean" || game.cleanUnlocked;
}

function startGame(path) {
  game=freshGame(path);
  document.getElementById("setup").classList.add("hidden");
  document.getElementById("game").classList.remove("hidden");
  document.getElementById("footer").classList.remove("hidden");
  log(path==="clean"?"You started a clean business empire.":"You started an underground empire.");
  render();
  save();
}

function unlockCheck() {
  if(game.path==="clean" && !game.undergroundUnlocked && cleanBusinessCount()>=3) {
    game.undergroundUnlocked=true;
    game.reputation+=10;
    addXP(50);
    log("Underground access unlocked! Your portfolio has reached three legitimate businesses.");
  }
  if(game.path==="underground" && !game.cleanUnlocked && game.cleanCash>=20000) {
    game.cleanUnlocked=true;
    game.reputation+=10;
    addXP(50);
    log("Legitimate businesses unlocked! You have reached $20,000 clean cash.");
  }
}

function buyBusiness(item,type) {
  if(type==="clean" && !isCleanAvailable()) return;
  if(type==="underground" && !isUndergroundAvailable()) return;
  if(game.businesses.some(b=>b.id===item.id)) {
    alert("You already own this business.");
    return;
  }
  const wallet=type==="clean"?"clean":"dirty";
  if(!spend(wallet,item.price)) {
    alert(`You need ${money(item.price)} ${wallet} cash.`);
    return;
  }
  game.businesses.push({
    ...item,
    type,
    level:1,
    employees:1,
    morale:80,
    reputation:10,
    value:item.value
  });
  game.reputation+=3;
  addXP(25);
  log(`Purchased ${item.name}.`);
  unlockCheck();
  render();
}

function upgradeBusiness(id) {
  const b=game.businesses.find(x=>x.id===id);
  if(!b) return;
  const cost=Math.floor(b.price*(.35+b.level*.15));
  if(!spend(b.type==="clean"?"clean":"dirty",cost)) {
    alert(`You need ${money(cost)} to upgrade this business.`);
    return;
  }
  b.level++;
  b.income=Math.floor(b.income*1.28);
  b.expense=Math.floor(b.expense*1.12);
  b.value=Math.floor(b.value*1.2);
  b.reputation=Math.min(100,b.reputation+5);
  addXP(20);
  log(`${b.name} upgraded to level ${b.level}.`);
  render();
}

function hireEmployee(id) {
  const b=game.businesses.find(x=>x.id===id);
  if(!b) return;
  const cost=350*b.employees;
  if(!spend(b.type==="clean"?"clean":"dirty",cost)) {
    alert(`You need ${money(cost)} to hire an employee.`);
    return;
  }
  b.employees++;
  b.income=Math.floor(b.income*1.08);
  b.expense+=80;
  log(`You hired an employee at ${b.name}.`);
  render();
}

function hireCrew() {
  if(!isUndergroundAvailable()) return;
  if(!spend("dirty",800)) {
    alert("You need $800 underground cash to hire a crew member.");
    return;
  }
  const names=["Alex","Morgan","Riley","Jordan","Casey","Taylor","Drew","Cameron"];
  game.crew.push({
    id:Math.random().toString(36).slice(2),
    name:names[rand(0,names.length-1)],
    experience:rand(30,70),
    morale:rand(65,95),
    wage:100,
    stress:rand(0,20)
  });
  log("A new crew member joined your organization.");
  render();
}

function restCrew() {
  if(game.crew.length===0) return alert("You do not have a crew yet.");
  if(!spend("dirty",150)) return alert("You need $150 underground cash.");
  game.crew.forEach(c=>{
    c.stress=Math.max(0,c.stress-35);
    c.morale=Math.min(100,c.morale+12);
  });
  game.stress=Math.max(0,game.stress-30);
  log("Your crew took a rest day.");
  render();
}

function runMission(mission) {
  if(!isUndergroundAvailable()) return;
  if(game.crew.length<mission.crew) {
    return alert(`This mission requires at least ${mission.crew} crew members.`);
  }
  const crewStress=game.crew.reduce((n,c)=>n+c.stress,0)/game.crew.length;
  if(crewStress>85) return alert("Your crew is too stressed. Let them rest first.");

  const avgExp=game.crew.reduce((n,c)=>n+c.experience,0)/game.crew.length;
  const avgMorale=game.crew.reduce((n,c)=>n+c.morale,0)/game.crew.length;
  const crewBonus=Math.min(18,game.crew.length*2+avgExp/12);
  const upgradeBonus=game.upgrades.security*2;
  const risk=Math.max(5,mission.risk-game.upgrades.security*2);
  const chance=Math.max(15,Math.min(90,100-risk+crewBonus+(avgMorale-70)/4-game.heat/8));
  const success=Math.random()*100<chance;

  game.heat=Math.min(100,game.heat+mission.heat);
  game.stress=Math.min(100,game.stress+12);
  game.crew.forEach(c=>{
    c.stress=Math.min(100,c.stress+rand(10,20));
    c.morale=Math.max(15,c.morale-rand(2,7));
    c.experience=Math.min(100,c.experience+rand(2,6));
  });

  if(success) {
    const reward=rand(mission.min,mission.max);
    addCash("dirty",reward);
    game.reputation+=mission.rep;
    game.missionsCompleted++;
    addXP(mission.xp);
    game.missionHistory.unshift(`${mission.name}: success, earned ${money(reward)}.`);
    log(`${mission.name} completed. Reward: ${money(reward)}.`);
  } else {
    const loss=rand(150,Math.min(1500,mission.max/4));
    const actualLoss=Math.min(game.dirtyCash,loss);
    game.dirtyCash-=actualLoss;
    game.heat=Math.min(100,game.heat+12);
    game.missionsFailed++;
    game.missionHistory.unshift(`${mission.name}: unsuccessful, lost ${money(actualLoss)}.`);
    log(`${mission.name} was unsuccessful. Your heat increased.`);
  }

  game.missionHistory=game.missionHistory.slice(0,12);
  render();
}

function chooseBank(id) {
  game.bankId=id;
  log(`You selected ${BANKS.find(b=>b.id===id).name}.`);
  render();
}
function bankAction(type) {
  const amount=Math.floor(Number(document.getElementById("bankAmount").value));
  const message=document.getElementById("bankMessage");
  if(!game.bankId) return message.textContent="Choose a bank first.";
  if(!Number.isFinite(amount)||amount<=0) return message.textContent="Enter a valid amount.";
  if(type==="deposit") {
    if(amount>game.cleanCash) return message.textContent="Not enough clean cash.";
    game.cleanCash-=amount;
    game.bankBalance+=amount;
    message.textContent=`Deposited ${money(amount)}.`;
  } else {
    if(amount>game.bankBalance) return message.textContent="Not enough in your bank account.";
    game.bankBalance-=amount;
    game.cleanCash+=amount;
    message.textContent=`Withdrew ${money(amount)}.`;
  }
  log(`${type==="deposit"?"Deposited":"Withdrew"} ${money(amount)}.`);
  render();
}

function advanceDay() {
  game.day++;
  let revenue=0, expenses=0;
  game.businesses.forEach(b=>{
    let multiplier=1+(game.upgrades.marketing*.10);
    let efficiency=1-(game.upgrades.efficiency*.05);
    let moraleMultiplier=.75+(b.morale/400);
    let income=Math.floor(b.income*multiplier*moraleMultiplier);
    let cost=Math.floor(b.expense*efficiency);
    revenue+=income;
    expenses+=cost;
    addCash(b.type==="clean"?"clean":"dirty",income-cost);
    b.morale=Math.max(35,b.morale-rand(0,3));
  });

  const wages=game.crew.reduce((n,c)=>n+c.wage,0);
  expenses+=wages;
  game.dirtyCash=Math.max(0,game.dirtyCash-wages);

  const net=revenue-expenses;
  game.dailyRevenue=revenue;
  game.dailyExpenses=expenses;
  game.dailyNet=net;
  game.lifetimeProfit+=Math.max(0,net);
  game.financialHistory.unshift({day:game.day,revenue,expenses,net});
  game.financialHistory=game.financialHistory.slice(0,10);

  game.crew.forEach(c=>{
    c.morale=Math.max(20,c.morale-rand(0,3));
    c.stress=Math.max(0,c.stress-rand(1,4));
  });

  if(game.heat>0) game.heat=Math.max(0,game.heat-rand(2,5));
  if(game.stress>0) game.stress=Math.max(0,game.stress-rand(2,5));

  if(game.bankId) {
    const bank=BANKS.find(b=>b.id===game.bankId);
    if(bank && bank.fee>0 && game.day%30===0) {
      const fee=Math.min(game.cleanCash,bank.fee);
      game.cleanCash-=fee;
      log(`${bank.name} charged a ${money(fee)} monthly account fee.`);
    }
  }

  game.reputation=Math.min(1000,game.reputation+Math.floor(game.businesses.length/3));
  addXP(5+game.businesses.length*2+game.upgrades.management*2);

  const events=[
    {text:"A local event increased customer traffic. Your businesses earned a bonus.",type:"clean",amount:500},
    {text:"A supplier discount lowered today's operating expenses.",type:"expense",amount:300},
    {text:"A surprise customer promotion brought in extra revenue.",type:"clean",amount:800},
    {text:"A slow business day reduced your revenue slightly.",type:"loss",amount:250},
    {text:"A new contact introduced an interesting business opportunity.",type:"xp",amount:20},
    {text:"Your business reputation attracted new customers.",type:"clean",amount:400}
  ];
  const event=events[rand(0,events.length-1)];
  if(event.type==="clean") game.cleanCash+=event.amount;
  if(event.type==="loss") game.cleanCash=Math.max(0,game.cleanCash-event.amount);
  if(event.type==="xp") addXP(event.amount);
  game.opportunity=event.text;
  log(`Day ${game.day}: ${event.text}`);

  if(game.heat>=90 && Math.random()<.3) {
    const loss=Math.floor(game.dirtyCash*.3);
    game.dirtyCash-=loss;
    game.heat=55;
    log(`A major setback cost ${money(loss)} of underground cash. Heat has cooled.`);
  }

  game.businesses.forEach(b=>{
    if(b.morale<35 && Math.random()<.15) {
      b.income=Math.floor(b.income*.95);
      log(`${b.name} had a staff morale setback.`);
    }
  });

  unlockCheck();
  checkAchievements();
  render();
}

function checkAchievements() {
  ACHIEVEMENTS.forEach(a=>{
    if(!game.achievements.includes(a.id) && a.test(game)) {
      game.achievements.push(a.id);
      game.reputation+=5;
      addXP(25);
      log(`Achievement unlocked: ${a.name}!`);
    }
  });
}

function buyUpgrade(id) {
  const u=UPGRADES.find(x=>x.id===id);
  if(!u) return;
  const level=game.upgrades[id]||0;
  const cost=u.cost*(level+1);
  if(level>=u.max) return alert("This upgrade is already maxed.");
  if(!spend("clean",cost)) return alert(`You need ${money(cost)} clean cash.`);
  game.upgrades[id]=level+1;
  addXP(20);
  log(`${u.name} upgraded to level ${level+1}.`);
  render();
}

function showTab(tab) {
  document.querySelectorAll(".tab-content").forEach(x=>x.classList.add("hidden"));
  document.getElementById("tab-"+tab).classList.remove("hidden");
  document.querySelectorAll(".nav-btn").forEach(x=>x.classList.toggle("active",x.dataset.tab===tab));
}
function renderBusinessCard(b,type) {
  const owned=game.businesses.find(x=>x.id===b.id&&x.type===type);
  if(game.filter==="owned"&&!owned) return "";
  if(game.filter==="available"&&owned) return "";
  const wallet=type==="clean"?"cleanCash":"dirtyCash";
  const affordable=game[wallet]>=b.price;
  if(owned) {
    const upgradeCost=Math.floor(owned.price*(.35+owned.level*.15));
    return `<article class="business-card">
      <div class="card-icon">${b.icon}</div>
      <h3>${b.name}</h3>
      <div class="card-meta"><span>LEVEL ${owned.level}</span><span>${owned.employees} employees</span></div>
      <div class="card-price">${money(owned.income)}/day</div>
      <div class="card-meta"><span>Expenses ${money(owned.expense)}</span><span>Morale ${owned.morale}%</span></div>
      <div class="card-meta"><span>Reputation ${owned.reputation}</span><span>Value ${money(owned.value)}</span></div>
      <button class="secondary-btn card-action" onclick="upgradeBusiness('${b.id}')">Upgrade · ${money(upgradeCost)}</button>
      <button class="text-btn card-action" onclick="hireEmployee('${b.id}')">Hire employee</button>
    </article>`;
  }
  return `<article class="business-card">
    <div class="card-icon">${b.icon}</div>
    <h3>${b.name}</h3>
    <p>${b.desc}</p>
    <div class="card-price">${money(b.price)}</div>
    <div class="card-meta"><span>Income/day</span><strong>${money(b.income)}</strong></div>
    <div class="card-meta"><span>Expenses/day</span><strong>${money(b.expense)}</strong></div>
    <button class="primary-btn card-action" ${affordable?"":"disabled"} onclick="buyBusinessById('${b.id}','${type}')">${affordable?"Purchase business":"Not enough cash"}</button>
  </article>`;
}
function buyBusinessById(id,type) {
  const list=type==="clean"?CLEAN_BUSINESSES:UNDERGROUND_BUSINESSES;
  const item=list.find(x=>x.id===id);
  if(item) buyBusiness(item,type);
}

function renderBusinesses() {
  let html="";
  if(isCleanAvailable()) html+=CLEAN_BUSINESSES.map(b=>renderBusinessCard(b,"clean")).join("");
  else html+=`<article class="panel"><h3>Legitimate businesses locked</h3><p class="muted">Reach $20,000 clean cash to unlock this marketplace.</p></article>`;
  if(isUndergroundAvailable()) html+=UNDERGROUND_BUSINESSES.map(b=>renderBusinessCard(b,"underground")).join("");
  else html+=`<article class="panel"><h3>Underground businesses locked</h3><p class="muted">Purchase three legitimate businesses to unlock this marketplace.</p></article>`;
  document.getElementById("businessMarket").innerHTML=html||"<p class='muted'>No businesses match this filter.</p>";
  document.getElementById("businessCounter").textContent=game.businesses.length+" owned";
}

function renderMissions() {
  const list=MISSIONS[game.missionFilter];
  document.getElementById("missionBoard").innerHTML=list.map(m=>{
    const unlocked=m.id!=="international"||game.missionsCompleted>=8;
    const affordableCrew=game.crew.length>=m.crew;
    return `<article class="mission-card">
      <div class="card-icon">${m.icon}</div>
      <h3>${m.name}</h3>
      <p>${m.desc}</p>
      <div class="reward">${money(m.min)} – ${money(m.max)}</div>
      <div class="card-meta"><span>Risk ${m.risk}%</span><span>Needs ${m.crew} crew</span></div>
      <div class="card-meta"><span>Reward XP ${m.xp}</span><span>Rep +${m.rep}</span></div>
      <button class="primary-btn card-action" ${(!unlocked||!affordableCrew)?"disabled":""} onclick="startMissionById('${m.id}')">${!unlocked?"Complete 8 missions first":!affordableCrew?"Need more crew":"Review mission"}</button>
    </article>`;
  }).join("");
}
function startMissionById(id) {
  const m=[...MISSIONS.small,...MISSIONS.big].find(x=>x.id===id);
  if(!m) return;
  const confirmMission=confirm(
    `${m.name}\n\nPotential reward: ${money(m.min)} – ${money(m.max)}\nRisk rating: ${m.risk}%\nCrew required: ${m.crew}\n\nYour crew's experience, morale, stress, and your current heat affect the result.\n\nAccept this mission?`
  );
  if(confirmMission) runMission(m);
}

function renderCrew() {
  document.getElementById("crewList").innerHTML=game.crew.length?game.crew.map(c=>`
    <div class="crew-item">
      <div><strong>${c.name}</strong><small>Daily wage: ${money(c.wage)}</small></div>
      <div class="crew-stats"><span>EXP ${c.experience}</span><span>Morale ${c.morale}</span><span>Stress ${c.stress}</span></div>
    </div>`).join(""):"<p class='muted'>Your crew is empty. Hire your first member to unlock missions.</p>";
}

function renderBank() {
  document.getElementById("bankChoices").innerHTML=BANKS.map(b=>`
    <button class="bank-option ${game.bankId===b.id?"selected":""}" onclick="chooseBank('${b.id}')">
      <strong>${b.name}</strong><small>Monthly fee: ${money(b.fee)}</small>
      <small>Account conversion fee: ${b.conversion}%</small>
    </button>`).join("");
  const selected=BANKS.find(b=>b.id===game.bankId);
  document.getElementById("selectedBank").textContent=selected?selected.name:"None selected";
  document.getElementById("bankDisplay").textContent=money(game.bankBalance);
  document.getElementById("bankBalance").textContent=money(game.bankBalance);
}

function renderAchievements() {
  document.getElementById("achievements").innerHTML=ACHIEVEMENTS.map(a=>{
    const done=game.achievements.includes(a.id);
    return `<div class="achievement-card ${done?"":"locked"}">
      <span>${done?"🏆":"🔒"}</span><strong>${a.name}</strong><small>${a.desc}</small>
      <div class="card-meta">${done?"UNLOCKED":"LOCKED"}</div>
    </div>`;
  }).join("");
}

function renderUpgrades() {
  document.getElementById("upgrades").innerHTML=UPGRADES.map(u=>{
    const level=game.upgrades[u.id]||0;
    const cost=u.cost*(level+1);
    return `<div class="upgrade-item">
      <div><strong>${u.name} · Lv ${level}/${u.max}</strong><p>${u.desc}</p></div>
      <button class="secondary-btn" onclick="buyUpgrade('${u.id}')" ${level>=u.max?"disabled":""}>${level>=u.max?"MAXED":money(cost)}</button>
    </div>`;
  }).join("");
}

function renderHistory() {
  document.getElementById("activity").innerHTML=game.history.map((h,i)=>`
    <div class="activity-item"><span>•</span><div>${h}<small>${i===0?"Most recent":"Previous activity"}</small></div></div>`).join("");
  document.getElementById("missionHistory").innerHTML=game.missionHistory.length?
    game.missionHistory.map(x=>`<div class="activity-item">${x}</div>`).join(""):"<p class='muted'>No missions completed yet.</p>";
  document.getElementById("financialHistory").innerHTML=game.financialHistory.length?
    game.financialHistory.map(x=>`<div class="activity-item"><div>Day ${x.day}<small>Revenue ${money(x.revenue)} · Expenses ${money(x.expenses)}</small></div><strong>${money(x.net)}</strong></div>`).join(""):"<p class='muted'>Your financial history will appear after your first day.</p>";
}

function render() {
  if(!game) return;
  unlockCheck();
  checkAchievements();

  document.getElementById("day").textContent=game.day;
  document.getElementById("empireName").textContent=game.path==="clean"?"Clean Empire":"Underground Empire";
  document.getElementById("empireLabel").textContent=game.path==="clean"?"LEGITIMATE BUSINESS NETWORK":"UNDERGROUND NETWORK";
  document.getElementById("empireDescription").textContent=game.path==="clean"?"Build a powerful portfolio of legitimate businesses.":"Grow your organization while managing risk and reputation.";

  document.getElementById("netWorth").textContent=money(netWorth());
  document.getElementById("cleanCash").textContent=money(game.cleanCash);
  document.getElementById("dirtyCash").textContent=money(game.dirtyCash);
  document.getElementById("businessCount").textContent=game.businesses.length;
  document.getElementById("lifetimeProfit").textContent=money(game.lifetimeProfit);
  document.getElementById("bankBalance").textContent=money(game.bankBalance);

  document.getElementById("level").textContent=game.level;
  document.getElementById("xpValue").textContent=game.xp+" XP";
  document.getElementById("xpText").textContent=`${game.xp} / ${game.level*100} XP`;
  document.getElementById("xpFill").style.width=(game.xp/(game.level*100)*100)+"%";
  document.getElementById("reputation").textContent=game.reputation;
  document.getElementById("repFill").style.width=Math.min(100,game.reputation%100)+"%";
  document.getElementById("ownedCount").textContent=game.businesses.length;
  document.getElementById("employeeCount").textContent=game.businesses.reduce((n,b)=>n+b.employees,0);

  document.getElementById("dailyProfit").textContent=money(game.dailyNet);
  document.getElementById("dailyRevenue").textContent=money(game.dailyRevenue);
  document.getElementById("dailyExpenses").textContent=money(game.dailyExpenses);
  document.getElementById("dailyNet").textContent=money(game.dailyNet);
  document.getElementById("dashboardBusinesses").innerHTML=game.businesses.slice(0,5).map(b=>`
    <div class="mini-item"><div><strong>${b.icon} ${b.name}</strong><small>Level ${b.level} · ${b.employees} employees</small></div><strong>${money(b.income)}/day</strong></div>
  `).join("")||"<p class='muted'>Your first business is waiting to be purchased.</p>";

  document.getElementById("opportunity").innerHTML=`<p>${game.opportunity}</p>`;
  document.getElementById("heatValue").textContent=game.heat+"%";
  document.getElementById("heatFill").style.width=game.heat+"%";
  document.getElementById("stressValue").textContent=game.stress+"%";
  document.getElementById("stressFill").style.width=game.stress+"%";

  const undergroundOpen=isUndergroundAvailable();
  document.getElementById("undergroundLocked").classList.toggle("hidden",undergroundOpen);
  document.getElementById("undergroundContent").classList.toggle("hidden",!undergroundOpen);
  document.getElementById("undergroundStatus").textContent=undergroundOpen?"Unlocked":"Locked";

  if(game.path==="clean") {
    const count=cleanBusinessCount();
    document.getElementById("unlockMessage").textContent="Purchase three different legitimate businesses to unlock Underground.";
    document.getElementById("unlockProgress").textContent=`${Math.min(count,3)} / 3 businesses owned`;
    document.getElementById("unlockFill").style.width=(Math.min(count,3)/3*100)+"%";
  } else {
    document.getElementById("unlockMessage").textContent="Build up $20,000 in clean cash to unlock legitimate businesses.";
    document.getElementById("unlockProgress").textContent=`${money(game.cleanCash)} / $20,000 clean cash`;
    document.getElementById("unlockFill").style.width=Math.min(100,game.cleanCash/20000*100)+"%";
  }

  document.getElementById("cleanCash").textContent=money(game.cleanCash);
  document.getElementById("undergroundMarket").innerHTML=UNDERGROUND_BUSINESSES.map(b=>renderBusinessCard(b,"underground")).join("");
  renderBusinesses();
  renderCrew();
  renderMissions();
  renderBank();
  renderAchievements();
  renderUpgrades();
  renderHistory();

  document.getElementById("empireLevel").textContent=game.level;
  document.getElementById("empireRep").textContent=game.reputation;
  document.getElementById("achievementCount").textContent=game.achievements.length;
  document.getElementById("empireDays").textContent=game.day;
  document.getElementById("progressLabel").textContent="Level "+game.level;
  document.getElementById("empireXpText").textContent=`${game.xp} / ${game.level*100} XP`;
  document.getElementById("empireXpFill").style.width=(game.xp/(game.level*100)*100)+"%";

  save();
}

document.querySelectorAll("[data-start]").forEach(btn=>{
  btn.addEventListener("click",()=>startGame(btn.dataset.start));
});
document.querySelectorAll(".nav-btn").forEach(btn=>{
  btn.addEventListener("click",()=>showTab(btn.dataset.tab));
});
document.querySelectorAll("[data-goto]").forEach(btn=>{
  btn.addEventListener("click",()=>showTab(btn.dataset.goto));
});
document.querySelectorAll(".filter-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    game.filter=btn.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach(x=>x.classList.toggle("active",x===btn));
    renderBusinesses();
  });
});
document.querySelectorAll(".mission-tab").forEach(btn=>{
  btn.addEventListener("click",()=>{
    game.missionFilter=btn.dataset.missions;
    document.querySelectorAll(".mission-tab").forEach(x=>x.classList.toggle("active",x===btn));
    renderMissions();
  });
});
document.getElementById("advanceDay").addEventListener("click",advanceDay);
document.getElementById("hireCrew").addEventListener("click",hireCrew);
document.getElementById("restCrew").addEventListener("click",restCrew);
document.getElementById("deposit").addEventListener("click",()=>bankAction("deposit"));
document.getElementById("withdraw").addEventListener("click",()=>bankAction("withdraw"));
document.getElementById("resetGame").addEventListener("click",()=>{
  if(confirm("Reset your Empire Builder V3 save? This cannot be undone.")) {
    localStorage.removeItem(SAVE_KEY);
    location.reload();
  }
});

if(load()) {
  document.getElementById("setup").classList.add("hidden");
  document.getElementById("game").classList.remove("hidden");
  document.getElementById("footer").classList.remove("hidden");
  render();
}