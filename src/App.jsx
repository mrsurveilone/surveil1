import { useState, useCallback } from "react";
import { CARD_DATA, getAnalysis, heuristicAnalysis } from "./data.js";

// ═══════════════════════════════════════════════════════════════════════════════
// SURVEIL1 v3 — Scryfall-inspired UI · MTGTop8 + MTGGoldfish verified data
// No API key needed. Scryfall for live card data, curated dataset for analysis.
// ═══════════════════════════════════════════════════════════════════════════════

const FORMATS = [
  { id:"pauper",    label:"Pauper",    color:"#e6a817", desc:"Commons only"       },
  { id:"modern",    label:"Modern",    color:"#5b8dd9", desc:"8th Ed. forward"    },
  { id:"standard",  label:"Standard",  color:"#4caf7d", desc:"Recent sets"         },
  { id:"legacy",    label:"Legacy",    color:"#b05ed4", desc:"Most cards legal"    },
  { id:"pioneer",   label:"Pioneer",   color:"#e07840", desc:"RTR forward"         },
  { id:"vintage",   label:"Vintage",   color:"#d94f4f", desc:"Power 9 legal"       },
  { id:"commander", label:"Commander", color:"#3fbfbf", desc:"100-card singleton"   },
];

const SETS = [
  { code:"eoe",  name:"Edge of Eternities" },
  { code:"fdn",  name:"Foundations" },
  { code:"dsk",  name:"Duskmourn: House of Horror" },
  { code:"blb",  name:"Bloomburrow" },
  { code:"otj",  name:"Outlaws of Thunder Junction" },
  { code:"mkm",  name:"Murders at Karlov Manor" },
  { code:"lci",  name:"The Lost Caverns of Ixalan" },
  { code:"woe",  name:"Wilds of Eldraine" },
  { code:"mom",  name:"March of the Machine" },
  { code:"one",  name:"Phyrexia: All Will Be One" },
  { code:"bro",  name:"The Brothers' War" },
  { code:"dmu",  name:"Dominaria United" },
  { code:"snc",  name:"Streets of New Capenna" },
  { code:"neo",  name:"Kamigawa: Neon Dynasty" },
  { code:"vow",  name:"Innistrad: Crimson Vow" },
  { code:"mid",  name:"Innistrad: Midnight Hunt" },
  { code:"afr",  name:"Adventures in the Forgotten Realms" },
  { code:"stx",  name:"Strixhaven" },
  { code:"khm",  name:"Kaldheim" },
  { code:"znr",  name:"Zendikar Rising" },
  { code:"iko",  name:"Ikoria" },
  { code:"thb",  name:"Theros Beyond Death" },
  { code:"eld",  name:"Throne of Eldraine" },
  { code:"ltr",  name:"Lord of the Rings" },
  { code:"clb",  name:"Commander Legends: Baldur's Gate" },
  { code:"cmm",  name:"Commander Masters" },
  { code:"mrd",  name:"Mirrodin" },
  { code:"mbs",  name:"Mirrodin Besieged" },
  { code:"nph",  name:"New Phyrexia" },
  { code:"m21",  name:"Core Set 2021" },
  { code:"m20",  name:"Core Set 2020" },
];

const SORT_OPTIONS = [
  { value:"tier",       label:"Tier (Best → Fringe)" },
  { value:"name",       label:"Name (A–Z)" },
  { value:"color",      label:"Color" },
  { value:"archetype",  label:"Archetype" },
  { value:"price_desc", label:"Price (High → Low)" },
  { value:"price_asc",  label:"Price (Low → High)" },
  { value:"cmc",        label:"Mana Cost" },
  { value:"owned",      label:"Owned First" },
  { value:"watch",      label:"Watch List First" },
  { value:"buy_target", label:"Buy Targets First" },
];

const TIER_RANK = { Staple:0, Playable:1, Fringe:2, Bulk:3 };
const SMART_BUY = { Staple:1.5, Playable:0.75, Fringe:0.30, Bulk:0.10 };
const WATCH_THRESH = { Staple:3.0, Playable:1.5, Fringe:0.50 };
const COLOR_ORDER = { W:0, U:1, B:2, R:3, G:4, C:5 };

const BANNED = {
  pauper:    new Set(["Monastery Swiftspear","Lórien Revealed","High Tide","Cranial Plating","Disciple of the Vault","Frantic Search","Gitaxian Probe","Grapeshot","Hymn to Tourach","Invigorate","Sinkhole","Empty the Warrens","Temporal Fissure","Cloud of Faeries","Daze","Gush","Treasure Cruise","Brainstorm","Preordain","Ponder","Mental Misstep","Skullclamp","Chatterstorm","Sojourner's Companion","Expedition Map"]),
  modern:    new Set(["Hogaak, Arisen Necropolis","Faithless Looting","Mox Opal","Oko, Thief of Crowns","Once Upon a Time","Arcum's Astrolabe","Tibalt's Trickery","Lurrus of the Dream-Den","Splinter Twin","Summer Bloom","Birthing Pod","Deathrite Shaman","Treasure Cruise","Dig Through Time","Blazing Shoal","Second Sunrise","Mental Misstep"]),
  standard:  new Set(["Fable of the Mirror-Breaker","Invoke Despair","The Meathook Massacre"]),
  legacy:    new Set(["Lurrus of the Dream-Den","Expressive Iteration","Dreadhorde Arcanist","Oko, Thief of Crowns","Arcum's Astrolabe","Wrenn and Six","Deathrite Shaman","Gitaxian Probe","Sensei's Divining Top","Mind's Desire","Flash","Skullclamp","Frantic Search","Imperial Seal","Land Tax","Library of Alexandria","Memory Jar","Merchant Scroll","Mind Over Matter","Necropotence","Sol Ring","Strip Mine","Time Vault","Tinker","Tolarian Academy","Vampiric Tutor","Wheel of Fortune","Yawgmoth's Bargain","Yawgmoth's Will","Undercity Informer"]),
  pioneer:   new Set(["Balustrade Spy","Bloodstained Mire","Felidar Guardian","Field of the Dead","Flooded Strand","Inverter of Truth","Kethis, the Hidden Hand","Lurrus of the Dream-Den","Nexus of Fate","Oko, Thief of Crowns","Once Upon a Time","Polluted Delta","Smuggler's Copter","Uro, Titan of Nature's Wrath","Veil of Summer","Walking Ballista","Wilderness Reclamation","Windswept Heath","Wooded Foothills"]),
  vintage:   new Set(["Chaos Orb","Falling Star","Shahrazad"]),
  commander: new Set(["Golos, Tireless Pilgrim","Braids, Cabal Minion","Iona, Shield of Emeria","Leovold, Emissary of Trest","Lutri, the Spellchaser","Rofellos, Llanowar Emissary","Sundering Titan","Sylvan Primordial","Yawgmoth's Bargain","Trade Secrets","Coalition Victory","Panoptic Mirror","Karakas"]),
};

// ── Storage ───────────────────────────────────────────────────────────────────
const CACHE_KEY    = "s1v3_cache";
const COLLECT_KEY  = "s1v3_col";
const WATCH_KEY    = "s1v3_watch";
const SETTINGS_KEY = "s1v3_settings";
const THEME_KEY    = "s1v3_theme";

function ls(k,fb){try{return JSON.parse(localStorage.getItem(k)||"null")??fb;}catch{return fb;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch{}}

// ── Scryfall ──────────────────────────────────────────────────────────────────
const SF_HEADERS = {"User-Agent":"Surveil1/3.0","Accept":"application/json"};
async function fetchCards(setCode, format) {
  const rarity = format==="pauper" ? "+rarity:c" : "";
  let url = `https://api.scryfall.com/cards/search?q=set:${setCode}${rarity}&order=name&unique=cards`;
  const cards=[];
  while(url) {
    const res = await fetch(url,{headers:SF_HEADERS});
    const data = await res.json();
    if(data.object==="error") throw new Error(data.details||"Scryfall error");
    cards.push(...data.data);
    url = data.has_more ? data.next_page : null;
    if(url) await new Promise(r=>setTimeout(r,110));
  }
  return cards;
}

function buildMap(cards, format) {
  const map={};
  for(const c of cards) map[c.name] = getAnalysis(c.name,format) || heuristicAnalysis(c,format);
  return map;
}

// ── Themes ────────────────────────────────────────────────────────────────────
const T = {
  dark: {
    name:"dark",
    // Scryfall-inspired: dark navy base, not pure black
    pageBg:    "#0e1117",
    sidebarBg: "#131720",
    cardBg:    "#1a2030",
    cardBgOwn: "#0f1f18",
    cardBgWatch:"#1f180a",
    headerBg:  "#0c1020",
    inputBg:   "#1a2030",
    borderSoft:"#252e45",
    borderMid: "#2e3a55",
    borderHard:"#3d4e70",
    text:      "#c9d0e0",
    textBright:"#e8edf8",
    textDim:   "#4a5570",
    textMuted: "#6a7590",
    textSub:   "#8090b0",
    textTag:   "#7a90c0",
    textPrice: "#4ab870",
    textPriceBuy:"#40e880",
    textPriceHigh:"#d4a020",
    tierColors:{ Staple:"#e6c030", Playable:"#7090b8", Fringe:"#b87840", Bulk:"#4a5570" },
    statColors:{ total:"#6070a0", staple:"#e6c030", play:"#7090b8", buy:"#40e880", watch:"#c08030", banned:"#d04040", owned:"#40c870", showing:"#5070a0" },
    ownedText: "#40c870", watchText:"#c08030",
    btnPrimary:"#2040a0", btnText:"#90b8ff",
    fmtActive: (c)=>({bg:c+"28",border:c,text:c}),
    fmtInactive:()=>({bg:"transparent",border:"#252e45",text:"#3a4a70"}),
    toggleIcon:"☀️", toggleLabel:"LIGHT",
    scrollThumb:"#252e45", scrollTrack:"#0e1117",
  },
  light: {
    name:"light",
    pageBg:    "#f4f6fb",
    sidebarBg: "#ffffff",
    cardBg:    "#ffffff",
    cardBgOwn: "#eef8f0",
    cardBgWatch:"#fdf6ec",
    headerBg:  "#eef0f8",
    inputBg:   "#ffffff",
    borderSoft:"#dde2ef",
    borderMid: "#c8d0e8",
    borderHard:"#a8b8d8",
    text:      "#2a3250",
    textBright:"#0a1230",
    textDim:   "#b0b8d0",
    textMuted: "#8090b0",
    textSub:   "#6070a0",
    textTag:   "#4060c0",
    textPrice: "#207840",
    textPriceBuy:"#108840",
    textPriceHigh:"#906010",
    tierColors:{ Staple:"#906010", Playable:"#3060a0", Fringe:"#804820", Bulk:"#9098b8" },
    statColors:{ total:"#6070a8", staple:"#906010", play:"#3060a0", buy:"#108840", watch:"#906010", banned:"#c03030", owned:"#207840", showing:"#3060a0" },
    ownedText: "#207840", watchText:"#906010",
    btnPrimary:"#2040a0", btnText:"#ffffff",
    fmtActive: (c)=>({bg:c+"18",border:c,text:c}),
    fmtInactive:()=>({bg:"transparent",border:"#dde2ef",text:"#9098c0"}),
    toggleIcon:"🌙", toggleLabel:"DARK",
    scrollThumb:"#c8d0e8", scrollTrack:"#f4f6fb",
  },
};

// ── CardTile ──────────────────────────────────────────────────────────────────
function CardTile({card, analysis, format, collection, watchlist, onCollect, onWatch, buyThresh, smartBuy, theme}) {
  const [imgErr, setImgErr] = useState(false);
  const t = T[theme];
  const tier = analysis?.tier || "Bulk";
  const fmtColor = FORMATS.find(f=>f.id===format)?.color || "#5b8dd9";
  const tierColor = t.tierColors[tier] || t.textDim;
  const priceRaw = parseFloat(card.prices?.usd || 0);
  const price = card.prices?.usd ? `$${priceRaw.toFixed(2)}` : card.prices?.usd_foil ? `$${parseFloat(card.prices.usd_foil).toFixed(2)}✦` : "—";
  const imgUrl = card.image_uris?.normal || card.card_faces?.[0]?.image_uris?.normal;
  const isBanned = (BANNED[format]||new Set()).has(card.name);
  const isAiWatch = analysis?.futureWatch || false;
  const isPinned  = watchlist[card.name] || false;
  const showWatch = isAiWatch || isPinned;
  const eff = buyThresh!=null ? buyThresh : (smartBuy ? SMART_BUY[tier] : null);
  const isBuy = !isBanned && tier!=="Bulk" && card.prices?.usd && priceRaw>0 && eff!=null && priceRaw<=eff;
  const owned = collection[card.name]?.owned || false;
  const qty   = collection[card.name]?.qty   || 0;
  const isCurated = !!getAnalysis(card.name, format);

  const cardBg = owned ? t.cardBgOwn : showWatch ? t.cardBgWatch : t.cardBg;
  const cardBorder = isBanned ? "#a03030" : owned ? (t.ownedText+"60") : showWatch ? (t.watchText+"60") : t.borderSoft;

  return (
    <div style={{
      background:cardBg, border:`1px solid ${cardBorder}`,
      borderRadius:8, overflow:"hidden",
      display:"flex", flexDirection:"column",
      transition:"transform 0.16s, box-shadow 0.16s",
      position:"relative", opacity:isBanned?0.6:1,
    }}
      onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow=`0 8px 24px ${tierColor}22`;}}
      onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="none";}}
    >
      {/* Tier accent line */}
      {tier==="Staple"&&!isBanned&&<div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${tierColor},transparent)`,zIndex:3}}/>}
      {isBuy&&<div style={{position:"absolute",top:0,left:0,right:0,height:2,background:"linear-gradient(90deg,transparent,#40e880,transparent)",zIndex:3}}/>}

      {/* Image area */}
      <div style={{position:"relative",background:theme==="light"?"#dde4f0":"#08101a",flexShrink:0}}>
        {imgUrl&&!imgErr
          ? <img src={imgUrl} alt={card.name} onError={()=>setImgErr(true)} style={{width:"100%",display:"block",opacity:owned?1:theme==="light"?0.96:0.9}}/>
          : <div style={{height:170,display:"flex",alignItems:"center",justifyContent:"center",color:t.textDim,fontSize:12,padding:8,textAlign:"center"}}>{card.name}</div>
        }

        {/* Badges */}
        <div style={{position:"absolute",top:7,right:7,background:tierColor+"22",border:`1px solid ${tierColor}90`,borderRadius:4,padding:"2px 6px",color:tierColor,fontSize:9,fontWeight:700,letterSpacing:"0.1em",backdropFilter:"blur(6px)"}}>
          {tier.toUpperCase()}
        </div>
        {isBanned&&<div style={{position:"absolute",top:7,left:7,background:"rgba(160,30,30,0.9)",borderRadius:4,padding:"2px 6px",color:"#ff8080",fontSize:9,fontWeight:700}}>BANNED</div>}
        {!isCurated&&!isBanned&&<div style={{position:"absolute",top:isBanned?26:7,left:7,background:"rgba(10,20,50,0.75)",borderRadius:3,padding:"1px 5px",color:"#5068a0",fontSize:8,fontFamily:"monospace"}}>AUTO</div>}
        {isBuy&&<div style={{position:"absolute",bottom:showWatch?26:7,left:7,background:"rgba(10,80,30,0.92)",border:"1px solid #40c870",borderRadius:4,padding:"2px 6px",color:"#40e880",fontSize:9,fontWeight:700}}>🎯 BUY</div>}
        {showWatch&&!isBanned&&<div style={{position:"absolute",bottom:7,left:7,background:"rgba(80,50,0,0.92)",border:"1px solid #c08030",borderRadius:4,padding:"2px 6px",color:"#e0a040",fontSize:9,fontWeight:700}}>👁 WATCH</div>}
        {owned&&<div style={{position:"absolute",bottom:7,right:7,background:"rgba(10,70,30,0.92)",border:"1px solid #40a060",borderRadius:4,padding:"2px 6px",color:"#50d070",fontSize:9,fontWeight:700}}>✓{qty>1?` ×${qty}`:""}</div>}
      </div>

      {/* Info */}
      <div style={{padding:"9px 11px",flex:1,display:"flex",flexDirection:"column",gap:4}}>
        <div style={{fontSize:13,color:t.textBright,fontWeight:600,lineHeight:1.3,fontFamily:"'Beleren','Cinzel',serif"}}>{card.name}</div>
        <div style={{fontSize:10,color:t.textMuted,fontFamily:"monospace"}}>{card.type_line?.split("—")[0]?.trim()}</div>

        {analysis?.archetypes?.length>0&&(
          <div style={{display:"flex",flexWrap:"wrap",gap:3,marginTop:2}}>
            {analysis.archetypes.slice(0,3).map(a=>(
              <span key={a} style={{background:fmtColor+"14",border:`1px solid ${fmtColor}30`,borderRadius:3,padding:"1px 5px",fontSize:9,color:fmtColor,fontFamily:"monospace"}}>{a}</span>
            ))}
          </div>
        )}

        {analysis?.reason&&tier!=="Bulk"&&<div style={{fontSize:10,color:t.textMuted,lineHeight:1.5,fontStyle:"italic",marginTop:1}}>{analysis.reason}</div>}
        {showWatch&&analysis?.watchReason&&<div style={{fontSize:10,color:t.watchText,lineHeight:1.5,padding:"3px 6px",background:t.watchText+"10",borderRadius:3,border:`1px solid ${t.watchText}30`}}>👁 {analysis.watchReason}</div>}

        <div style={{marginTop:"auto",paddingTop:7,borderTop:`1px solid ${t.borderSoft}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{fontSize:11,fontFamily:"monospace",fontWeight:isBuy?700:400,color:isBuy?t.textPriceBuy:priceRaw>2?t.textPriceHigh:t.textPrice}}>{price}</span>
          {card.cmc!==undefined&&<span style={{fontSize:10,color:t.textDim,fontFamily:"monospace"}}>{card.cmc} CMC</span>}
        </div>

        {/* Collection row */}
        <div style={{display:"flex",alignItems:"center",gap:7,paddingTop:6,borderTop:`1px solid ${t.borderSoft}`}}>
          <label style={{display:"flex",alignItems:"center",gap:4,cursor:"pointer",flex:1}}>
            <input type="checkbox" checked={owned} onChange={e=>{const v=e.target.checked;onCollect(card.name,{owned:v,qty:v?(qty||1):0});}} style={{accentColor:"#40c870",width:13,height:13}}/>
            <span style={{fontSize:10,color:owned?t.ownedText:t.textDim,fontFamily:"monospace"}}>{owned?"OWNED":"own?"}</span>
          </label>
          {owned&&(
            <div style={{display:"flex",alignItems:"center",gap:3}}>
              {[["−",()=>onCollect(card.name,{owned:qty-1>0,qty:Math.max(0,qty-1)})],["+",()=>onCollect(card.name,{owned:true,qty:qty+1})]].map(([l,fn],i)=>(
                <button key={i} onClick={fn} style={{background:t.inputBg,border:`1px solid ${t.borderSoft}`,borderRadius:3,width:17,height:17,color:t.textMuted,cursor:"pointer",fontSize:12,display:"flex",alignItems:"center",justifyContent:"center"}}>{l}</button>
              ))}
              <span style={{fontSize:11,color:t.textTag,fontFamily:"monospace",minWidth:12,textAlign:"center"}}>{qty}</span>
            </div>
          )}
          <button onClick={()=>onWatch(card.name)} title={isPinned?"Unpin":"Pin to watchlist"}
            style={{background:"none",border:"none",cursor:"pointer",fontSize:13,opacity:isPinned?1:0.2,transition:"opacity 0.15s",padding:"0 1px"}}
            onMouseEnter={e=>e.target.style.opacity="1"}
            onMouseLeave={e=>e.target.style.opacity=isPinned?"1":"0.2"}>📌</button>
        </div>
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [theme,setTheme]         = useState(()=>ls(THEME_KEY,"dark"));
  const t = T[theme]||T.dark;
  const toggleTheme = ()=>{const n=theme==="dark"?"light":"dark";setTheme(n);lsSet(THEME_KEY,n);};

  const [format,setFormat]       = useState("pauper");
  const [selSet,setSelSet]       = useState("");
  const [sortBy,setSortBy]       = useState("tier");
  const [filterTier,setFilterTier]=useState("All");
  const [filterArch,setFilterArch]=useState("All");
  const [showBulk,setShowBulk]   = useState(false);
  const [showBanned,setShowBanned]=useState(true);
  const [showBuyOnly,setShowBuyOnly]=useState(false);
  const [showWatchOnly,setShowWatchOnly]=useState(false);
  const [showOwnedOnly,setShowOwnedOnly]=useState(false);
  const [cards,setCards]         = useState([]);
  const [amap,setAmap]           = useState({});
  const [loading,setLoading]     = useState(false);
  const [status,setStatus]       = useState("");
  const [error,setError]         = useState("");
  const [cache,setCache]         = useState(()=>ls(CACHE_KEY,{}));
  const [collection,setCollection]=useState(()=>ls(COLLECT_KEY,{}));
  const [watchlist,setWatchlist]  = useState(()=>ls(WATCH_KEY,{}));
  const [settings,setSettings]   = useState(()=>ls(SETTINGS_KEY,{smartBuy:true,customThresh:""}));
  const [showSettings,setShowSettings]=useState(false);
  const [tab,setTab]             = useState("cards");
  const [sidebar,setSidebar]     = useState(true);

  const fmt      = FORMATS.find(f=>f.id===format)||FORMATS[0];
  const banned   = BANNED[format]||new Set();
  const cacheKey = `${format}__${selSet}`;
  const isCached = selSet&&!!cache[cacheKey];
  const buyThresh= settings.customThresh!==""?parseFloat(settings.customThresh):null;
  const allArch  = [...new Set(Object.values(amap).flatMap(a=>a.archetypes||[]))].sort();

  function isBuyTarget(card,tier){
    if(banned.has(card.name)||tier==="Bulk"||!card.prices?.usd) return false;
    const p=parseFloat(card.prices.usd); if(p<=0) return false;
    const th=buyThresh!=null?buyThresh:(settings.smartBuy?SMART_BUY[tier]:null);
    return th!=null&&p<=th;
  }
  function isWatch(card,a){ return (a?.futureWatch||watchlist[card.name])&&!banned.has(card.name); }

  const filtered = cards.filter(c=>{
    const a=amap[c.name]; const tier=a?.tier||"Bulk";
    if(!showBulk&&tier==="Bulk") return false;
    if(!showBanned&&banned.has(c.name)) return false;
    if(filterTier!=="All"&&tier!==filterTier) return false;
    if(filterArch!=="All"&&!(a?.archetypes||[]).includes(filterArch)) return false;
    if(showBuyOnly&&!isBuyTarget(c,tier)) return false;
    if(showWatchOnly&&!isWatch(c,a)) return false;
    if(showOwnedOnly&&!collection[c.name]?.owned) return false;
    return true;
  }).sort((a,b)=>{
    const aa=amap[a.name]||{},ba=amap[b.name]||{};
    if(sortBy==="tier") return (TIER_RANK[aa.tier||"Bulk"]??3)-(TIER_RANK[ba.tier||"Bulk"]??3)||a.name.localeCompare(b.name);
    if(sortBy==="name") return a.name.localeCompare(b.name);
    if(sortBy==="color") return (COLOR_ORDER[a.colors?.[0]||"C"]??5)-(COLOR_ORDER[b.colors?.[0]||"C"]??5);
    if(sortBy==="archetype") return ((aa.archetypes||["~"])[0]||"~").localeCompare((ba.archetypes||["~"])[0]||"~");
    if(sortBy==="price_desc") return parseFloat(b.prices?.usd||0)-parseFloat(a.prices?.usd||0);
    if(sortBy==="price_asc")  return parseFloat(a.prices?.usd||0)-parseFloat(b.prices?.usd||0);
    if(sortBy==="cmc")        return (a.cmc||0)-(b.cmc||0);
    if(sortBy==="owned")      return (collection[b.name]?.owned?1:0)-(collection[a.name]?.owned?1:0);
    if(sortBy==="watch")      return (isWatch(b,amap[b.name])?1:0)-(isWatch(a,amap[a.name])?1:0);
    if(sortBy==="buy_target") return (isBuyTarget(a,aa.tier||"Bulk")?0:1)-(isBuyTarget(b,ba.tier||"Bulk")?0:1);
    return 0;
  });

  const stats = {
    total:cards.length,
    staple:Object.values(amap).filter(a=>a.tier==="Staple").length,
    play:Object.values(amap).filter(a=>a.tier==="Playable").length,
    buy:cards.filter(c=>isBuyTarget(c,amap[c.name]?.tier||"Bulk")).length,
    watch:cards.filter(c=>isWatch(c,amap[c.name])).length,
    banned:cards.filter(c=>banned.has(c.name)).length,
    owned:Object.values(collection).filter(v=>v.owned).length,
    showing:filtered.length,
  };

  const onCollect = useCallback((name,val)=>{
    setCollection(prev=>{const next={...prev,[name]:val};lsSet(COLLECT_KEY,next);return next;});
  },[]);
  const onWatch = useCallback((name)=>{
    setWatchlist(prev=>{const next={...prev,[name]:!prev[name]};if(!next[name])delete next[name];lsSet(WATCH_KEY,next);return next;});
  },[]);

  const handleLoad = useCallback(async()=>{
    if(!selSet) return;
    setLoading(true);setError("");setCards([]);setAmap({});
    try{
      if(cache[cacheKey]){
        const {cards:c,analysis:a}=cache[cacheKey];
        setCards(c);setAmap(a);
        setStatus(`${c.length} cards from cache.`);
        setLoading(false);return;
      }
      setStatus("Fetching from Scryfall...");
      const sc=await fetchCards(selSet,format);
      setCards(sc);
      setStatus("Applying verified dataset...");
      const a=buildMap(sc,format);
      setAmap(a);
      const verified=sc.filter(c=>!!getAnalysis(c.name,format)).length;
      const newCache={...cache,[cacheKey]:{cards:sc,analysis:a,ts:Date.now()}};
      setCache(newCache);lsSet(CACHE_KEY,newCache);
      setStatus(`${sc.length} cards — ${verified} dataset-verified, ${sc.length-verified} auto-analyzed.`);
    }catch(e){setError("Error: "+e.message);setStatus("");}
    setLoading(false);
  },[selSet,format,cache,cacheKey]);

  const clearCache=()=>{
    if(!selSet) return;
    const n={...cache};delete n[cacheKey];
    setCache(n);lsSet(CACHE_KEY,n);setCards([]);setAmap({});setStatus("Cache cleared.");
  };

  // Style helpers
  const inp=(ex={})=>({background:t.inputBg,border:`1px solid ${t.borderMid}`,borderRadius:6,padding:"7px 10px",fontSize:13,color:t.text,outline:"none",cursor:"pointer",...ex});
  const tabBtn=(active)=>({background:active?fmt.color+"18":"transparent",border:`1px solid ${active?fmt.color:t.borderSoft}`,borderRadius:6,padding:"5px 14px",color:active?fmt.color:t.textDim,fontFamily:"monospace",fontSize:11,fontWeight:active?700:400,letterSpacing:"0.06em",cursor:"pointer",transition:"all 0.15s"});
  const tog=(active)=>({background:active?fmt.color+"18":"transparent",border:`1px solid ${active?fmt.color:t.borderSoft}`,borderRadius:4,padding:"4px 8px",color:active?fmt.color:t.textDim,fontSize:10,cursor:"pointer",fontFamily:"monospace",transition:"all 0.15s"});

  const collEntries=Object.entries(collection).filter(([,v])=>v.owned);
  const watchEntries=Object.entries(watchlist).filter(([,v])=>v);

  return (
    <div style={{minHeight:"100vh",background:t.pageBg,color:t.text,fontFamily:"'Inter',system-ui,sans-serif",display:"flex",flexDirection:"column",transition:"background 0.25s,color 0.25s"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Inter:wght@400;500;600&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        select,option{background:${t.inputBg}!important;color:${t.text}!important}
        ::-webkit-scrollbar{width:5px;height:5px}
        ::-webkit-scrollbar-track{background:${t.scrollTrack}}
        ::-webkit-scrollbar-thumb{background:${t.scrollThumb};border-radius:3px}
        .lbtn:hover{filter:brightness(1.15)}
        .fmt-btn:hover{opacity:0.9}
        input::placeholder{color:${t.textDim}}
      `}</style>

      {/* ── Top bar ── */}
      <div style={{background:t.headerBg,borderBottom:`1px solid ${t.borderSoft}`,padding:"0 20px",height:52,display:"flex",alignItems:"center",gap:16,flexShrink:0,zIndex:10}}>
        {/* Logo */}
        <div style={{display:"flex",alignItems:"center",gap:8,marginRight:8}}>
          <span style={{fontSize:18,lineHeight:1}}>◈</span>
          <span style={{fontFamily:"'Cinzel',serif",fontSize:15,fontWeight:700,color:t.textBright,letterSpacing:"0.14em"}}>SURVEIL1</span>
          <span style={{fontSize:9,color:t.textDim,fontFamily:"monospace",letterSpacing:"0.15em",marginLeft:2}}>PACK INTEL</span>
        </div>

        {/* Format pills */}
        <div style={{display:"flex",gap:4,flex:1,overflowX:"auto"}}>
          {FORMATS.map(f=>{
            const active=format===f.id;
            const st=active?t.fmtActive(f.color):t.fmtInactive();
            return(
              <button key={f.id} className="fmt-btn" onClick={()=>{setFormat(f.id);setCards([]);setAmap({});setFilterArch("All");}}
                style={{background:st.bg,border:`1px solid ${st.border}`,borderRadius:5,padding:"4px 12px",color:st.text,fontSize:11,fontWeight:active?700:400,cursor:"pointer",transition:"all 0.15s",fontFamily:"monospace",letterSpacing:"0.04em",whiteSpace:"nowrap"}}>
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Right controls */}
        <div style={{display:"flex",gap:6,alignItems:"center",flexShrink:0}}>
          <button onClick={toggleTheme} style={{...inp(),borderRadius:20,display:"flex",alignItems:"center",gap:5,padding:"4px 11px",fontSize:11,fontFamily:"monospace"}}>
            <span>{t.toggleIcon}</span><span>{t.toggleLabel}</span>
          </button>
          <button onClick={()=>setSidebar(v=>!v)} style={{...inp(),padding:"4px 10px",fontSize:11,fontFamily:"monospace",color:sidebar?fmt.color:t.textDim}}>
            {sidebar?"◁ HIDE":"▷ FILTERS"}
          </button>
        </div>
      </div>

      {/* ── Tab bar ── */}
      <div style={{background:t.sidebarBg,borderBottom:`1px solid ${t.borderSoft}`,padding:"8px 20px",display:"flex",gap:6,alignItems:"center",flexShrink:0}}>
        {["cards","collection","watchlist","archetypes"].map(tb=>(
          <button key={tb} style={tabBtn(tab===tb)} onClick={()=>setTab(tb)}>
            {tb==="cards"?"CARDS":tb==="collection"?`OWNED (${stats.owned})`:tb==="watchlist"?`WATCH (${watchEntries.length})`:"ARCHETYPES"}
          </button>
        ))}
        <span style={{marginLeft:"auto",fontSize:10,color:t.textDim,fontFamily:"monospace",fontStyle:"italic"}}>{fmt.desc}</span>
        <button onClick={()=>setShowSettings(s=>!s)} style={{...tabBtn(showSettings),padding:"4px 10px"}}>⚙ SETTINGS</button>
      </div>

      {/* ── Settings panel ── */}
      {showSettings&&(
        <div style={{background:t.sidebarBg,borderBottom:`1px solid ${t.borderSoft}`,padding:"10px 20px",display:"flex",gap:20,flexWrap:"wrap",alignItems:"center"}}>
          <label style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer"}}>
            <input type="checkbox" checked={settings.smartBuy} onChange={e=>{const s={...settings,smartBuy:e.target.checked};setSettings(s);lsSet(SETTINGS_KEY,s);}} style={{accentColor:"#40c870"}}/>
            <span style={{fontSize:11,color:t.textMuted,fontFamily:"monospace"}}>Smart buy thresholds (Staple≤$1.50 · Playable≤$0.75 · Fringe≤$0.30)</span>
          </label>
          <div style={{display:"flex",alignItems:"center",gap:6}}>
            <span style={{fontSize:11,color:t.textMuted,fontFamily:"monospace"}}>Override ($):</span>
            <input type="number" min="0" step="0.25" placeholder="e.g. 1.00" value={settings.customThresh}
              onChange={e=>{const s={...settings,customThresh:e.target.value};setSettings(s);lsSet(SETTINGS_KEY,s);}}
              style={{...inp(),width:80,padding:"4px 8px"}}/>
            {settings.customThresh!==""&&<button onClick={()=>{const s={...settings,customThresh:""};setSettings(s);lsSet(SETTINGS_KEY,s);}} style={{background:"none",border:`1px solid ${t.borderSoft}`,borderRadius:4,color:t.textDim,fontSize:10,padding:"3px 7px",cursor:"pointer",fontFamily:"monospace"}}>CLEAR</button>}
          </div>
          <span style={{marginLeft:"auto",fontSize:10,color:t.textMuted,fontFamily:"monospace",padding:"3px 8px",background:t.inputBg,borderRadius:4,border:`1px solid ${t.borderSoft}`}}>
            ✓ Data: MTGTop8 + MTGGoldfish · No API key needed
          </span>
        </div>
      )}

      {/* ── Main content: sidebar + grid ── */}
      <div style={{display:"flex",flex:1,overflow:"hidden"}}>

        {/* Sidebar */}
        {sidebar&&(
          <div style={{width:240,background:t.sidebarBg,borderRight:`1px solid ${t.borderSoft}`,display:"flex",flexDirection:"column",gap:0,flexShrink:0,overflowY:"auto"}}>
            <div style={{padding:"14px 14px 8px",borderBottom:`1px solid ${t.borderSoft}`}}>
              <div style={{fontSize:10,color:t.textDim,fontFamily:"monospace",letterSpacing:"0.1em",marginBottom:8}}>SET</div>
              <select value={selSet} onChange={e=>setSelSet(e.target.value)} style={{...inp(),width:"100%",marginBottom:8}}>
                <option value="">— Select a Set —</option>
                {SETS.map(s=><option key={s.code} value={s.code}>{s.name}{cache[`${format}__${s.code}`]?" ✓":""}</option>)}
              </select>
              <button className="lbtn" onClick={handleLoad} disabled={!selSet||loading}
                style={{width:"100%",background:loading?t.inputBg:t.btnPrimary,border:`1px solid ${fmt.color}60`,borderRadius:6,padding:"8px 0",color:loading?t.textDim:t.btnText,fontFamily:"monospace",fontSize:12,fontWeight:700,letterSpacing:"0.06em",cursor:loading?"not-allowed":"pointer",transition:"all 0.18s"}}>
                {loading?"ANALYZING...":isCached?"RELOAD":"ANALYZE"}
              </button>
              {isCached&&!loading&&<button onClick={clearCache} style={{width:"100%",background:"none",border:`1px solid ${t.borderSoft}`,borderRadius:5,padding:"5px 0",color:t.textDim,fontSize:10,cursor:"pointer",fontFamily:"monospace",marginTop:6}}>CLEAR CACHE</button>}
            </div>

            {cards.length>0&&tab==="cards"&&(
              <>
                <div style={{padding:"12px 14px 6px",borderBottom:`1px solid ${t.borderSoft}`}}>
                  <div style={{fontSize:10,color:t.textDim,fontFamily:"monospace",letterSpacing:"0.1em",marginBottom:6}}>SORT BY</div>
                  <select value={sortBy} onChange={e=>setSortBy(e.target.value)} style={{...inp(),width:"100%"}}>
                    {SORT_OPTIONS.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
                <div style={{padding:"12px 14px 6px",borderBottom:`1px solid ${t.borderSoft}`}}>
                  <div style={{fontSize:10,color:t.textDim,fontFamily:"monospace",letterSpacing:"0.1em",marginBottom:6}}>FILTER: TIER</div>
                  {["All","Staple","Playable","Fringe","Bulk"].map(tier=>(
                    <button key={tier} onClick={()=>setFilterTier(tier)}
                      style={{display:"block",width:"100%",textAlign:"left",background:filterTier===tier?(t.tierColors[tier]||fmt.color)+"18":"transparent",border:"none",borderRadius:4,padding:"5px 8px",color:filterTier===tier?(t.tierColors[tier]||fmt.color):t.textMuted,fontSize:11,fontFamily:"monospace",cursor:"pointer",marginBottom:2}}>
                      {filterTier===tier?"▸ ":""}{tier}
                    </button>
                  ))}
                </div>
                {allArch.length>0&&(
                  <div style={{padding:"12px 14px 6px",borderBottom:`1px solid ${t.borderSoft}`}}>
                    <div style={{fontSize:10,color:t.textDim,fontFamily:"monospace",letterSpacing:"0.1em",marginBottom:6}}>FILTER: ARCHETYPE</div>
                    <select value={filterArch} onChange={e=>setFilterArch(e.target.value)} style={{...inp(),width:"100%"}}>
                      <option value="All">All Archetypes</option>
                      {allArch.map(a=><option key={a} value={a}>{a}</option>)}
                    </select>
                  </div>
                )}
                <div style={{padding:"12px 14px",display:"flex",flexDirection:"column",gap:4}}>
                  <div style={{fontSize:10,color:t.textDim,fontFamily:"monospace",letterSpacing:"0.1em",marginBottom:2}}>SHOW / HIDE</div>
                  {[
                    [showBulk,   ()=>setShowBulk(v=>!v),     "Show Bulk"],
                    [!showBanned,()=>setShowBanned(v=>!v),    "Hide Banned"],
                    [showBuyOnly,()=>setShowBuyOnly(v=>!v),   "🎯 Buy Targets Only"],
                    [showWatchOnly,()=>setShowWatchOnly(v=>!v),"👁 Watch Only"],
                    [showOwnedOnly,()=>setShowOwnedOnly(v=>!v),"✓ Owned Only"],
                  ].map(([active,fn,label])=>(
                    <button key={label} onClick={fn}
                      style={{textAlign:"left",background:active?fmt.color+"14":"transparent",border:`1px solid ${active?fmt.color:t.borderSoft}`,borderRadius:4,padding:"5px 8px",color:active?fmt.color:t.textMuted,fontSize:11,cursor:"pointer",fontFamily:"monospace"}}>
                      {label}
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* Stats in sidebar */}
            {cards.length>0&&!loading&&(
              <div style={{marginTop:"auto",padding:"12px 14px",borderTop:`1px solid ${t.borderSoft}`}}>
                {[["CARDS",stats.total,"total"],["STAPLES",stats.staple,""],["PLAYABLE",stats.play,""],["BUY",stats.buy,"targets"],["WATCH",stats.watch,""],["BANNED",stats.banned,""],["OWNED",stats.owned,""],["SHOWING",stats.showing,""]].map(([label,val,sub])=>(
                  <div key={label} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                    <span style={{fontSize:10,color:t.textDim,fontFamily:"monospace"}}>{label}{sub?" "+sub:""}</span>
                    <span style={{fontSize:13,fontWeight:700,color:t.statColors[label.toLowerCase()]||t.textMuted}}>{val}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Main content area */}
        <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column"}}>
          {/* Status bar */}
          {(status||error)&&(
            <div style={{padding:"6px 20px",background:error?"#200a0a":t.sidebarBg,borderBottom:`1px solid ${t.borderSoft}`}}>
              <span style={{fontSize:11,fontFamily:"monospace",color:error?"#d04040":t.textMuted}}>{error||status}</span>
            </div>
          )}

          {/* Format badge */}
          {cards.length>0&&!loading&&(
            <div style={{padding:"6px 20px",borderBottom:`1px solid ${t.borderSoft}`,display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:11,color:fmt.color,fontFamily:"monospace",padding:"2px 8px",background:fmt.color+"14",border:`1px solid ${fmt.color}40`,borderRadius:4}}>{fmt.label} · {selSet.toUpperCase()}</span>
              <span style={{fontSize:10,color:t.textDim,fontFamily:"monospace"}}>{filtered.length} cards showing</span>
            </div>
          )}

          {/* ── Tab: CARDS ── */}
          {tab==="cards"&&(
            <div style={{padding:"16px 20px",flex:1}}>
              {loading&&(
                <div style={{textAlign:"center",paddingTop:80}}>
                  <div style={{display:"inline-block",width:32,height:32,border:`2px solid ${t.borderSoft}`,borderTopColor:fmt.color,borderRadius:"50%",animation:"spin 1s linear infinite"}}/>
                  <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
                  <div style={{marginTop:12,fontSize:11,color:t.textMuted,fontFamily:"monospace"}}>{status}</div>
                </div>
              )}
              {!loading&&filtered.length===0&&cards.length>0&&(
                <div style={{textAlign:"center",paddingTop:60,color:t.textDim,fontStyle:"italic",fontSize:13}}>No cards match current filters.</div>
              )}
              {!loading&&cards.length===0&&!error&&(
                <div style={{textAlign:"center",paddingTop:80}}>
                  <div style={{fontSize:48,opacity:0.12,marginBottom:12}}>◈</div>
                  <div style={{color:t.textDim,fontSize:14,marginBottom:6}}>Select a set and click Analyze</div>
                  <div style={{color:t.textDim,fontSize:11,fontFamily:"monospace"}}>MTGTop8 + MTGGoldfish verified · Scryfall live data · No API key</div>
                </div>
              )}
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:12}}>
                {filtered.map(card=>(
                  <CardTile key={card.id} card={card} analysis={amap[card.name]} format={format}
                    collection={collection} watchlist={watchlist}
                    onCollect={onCollect} onWatch={onWatch}
                    buyThresh={buyThresh} smartBuy={settings.smartBuy} theme={theme}/>
                ))}
              </div>
            </div>
          )}

          {/* ── Tab: COLLECTION ── */}
          {tab==="collection"&&(
            <div style={{padding:"20px",flex:1}}>
              <div style={{fontFamily:"'Cinzel',serif",color:t.textBright,fontSize:16,marginBottom:4,letterSpacing:"0.1em"}}>MY COLLECTION</div>
              <div style={{fontSize:12,color:t.textMuted,marginBottom:16,fontStyle:"italic"}}>Cards marked as owned across all sets and formats.</div>
              {collEntries.length===0
                ?<div style={{textAlign:"center",paddingTop:60,color:t.textDim,fontStyle:"italic"}}>No cards owned yet. Check boxes as you crack packs.</div>
                :<>
                  <div style={{fontSize:12,color:t.textMuted,fontFamily:"monospace",marginBottom:10}}>
                    {collEntries.length} cards · {collEntries.reduce((s,[,v])=>s+(v.qty||1),0)} copies
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:7}}>
                    {collEntries.sort(([a],[b])=>a.localeCompare(b)).map(([name,val])=>{
                      const a=amap[name]||{};const tc=t.tierColors[a.tier||"Bulk"]||t.textDim;
                      return(
                        <div key={name} style={{background:t.cardBg,border:`1px solid ${tc}30`,borderRadius:6,padding:"9px 13px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                          <div>
                            <div style={{fontSize:13,color:t.textBright,fontWeight:500}}>{name}</div>
                            {a.archetypes?.length>0&&<div style={{fontSize:9,color:t.textMuted,marginTop:2,fontFamily:"monospace"}}>{a.archetypes.slice(0,2).join(" · ")}</div>}
                          </div>
                          <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:3}}>
                            <span style={{fontSize:9,color:tc,fontFamily:"monospace",fontWeight:700}}>{(a.tier||"BULK").toUpperCase()}</span>
                            <span style={{fontSize:12,color:t.textTag,fontFamily:"monospace"}}>×{val.qty||1}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{marginTop:16}}>
                    <button onClick={()=>{setCollection({});lsSet(COLLECT_KEY,{});}} style={{background:"none",border:`1px solid #802020`,borderRadius:5,padding:"7px 14px",color:"#a04040",fontSize:11,cursor:"pointer",fontFamily:"monospace"}}>CLEAR COLLECTION</button>
                  </div>
                </>
              }
            </div>
          )}

          {/* ── Tab: WATCHLIST ── */}
          {tab==="watchlist"&&(
            <div style={{padding:"20px",flex:1}}>
              <div style={{fontFamily:"'Cinzel',serif",color:t.textBright,fontSize:16,marginBottom:4,letterSpacing:"0.1em"}}>FUTURE WATCH</div>
              <div style={{fontSize:12,color:t.textMuted,marginBottom:16,fontStyle:"italic"}}>Cards flagged as sleepers or rising meta picks, plus manually pinned cards 📌</div>

              {cards.filter(c=>amap[c.name]?.futureWatch&&!banned.has(c.name)).length>0&&(
                <>
                  <div style={{fontSize:10,color:t.textDim,fontFamily:"monospace",letterSpacing:"0.1em",marginBottom:8}}>AI-FLAGGED FROM CURRENT SET</div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:8,marginBottom:20}}>
                    {cards.filter(c=>amap[c.name]?.futureWatch&&!banned.has(c.name)).map(c=>{
                      const a=amap[c.name]||{};const p=c.prices?.usd?`$${parseFloat(c.prices.usd).toFixed(2)}`:"—";
                      const wt=WATCH_THRESH[a.tier];const isPT=c.prices?.usd&&wt&&parseFloat(c.prices.usd)<=wt;
                      return(
                        <div key={c.name} style={{background:t.cardBgWatch,border:`1px solid ${t.watchText}40`,borderRadius:7,padding:13}}>
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:5}}>
                            <div style={{fontSize:13,color:t.textBright,fontWeight:500}}>{c.name}</div>
                            <span style={{fontSize:9,color:t.watchText,fontFamily:"monospace",fontWeight:700,marginLeft:6}}>{(a.tier||"?").toUpperCase()}</span>
                          </div>
                          {a.watchReason&&<div style={{fontSize:11,color:t.watchText,lineHeight:1.5,fontStyle:"italic",marginBottom:7}}>👁 {a.watchReason}</div>}
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                            <span style={{fontSize:11,fontFamily:"monospace",color:isPT?"#40e880":t.textPrice,fontWeight:isPT?700:400}}>{p}{isPT?" 🎯":""}</span>
                            <button onClick={()=>onWatch(c.name)} style={{background:"none",border:"none",cursor:"pointer",fontSize:11,color:watchlist[c.name]?t.watchText:t.textDim,fontFamily:"monospace"}}>{watchlist[c.name]?"📌 PINNED":"📌 PIN"}</button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {watchEntries.length>0&&(
                <>
                  <div style={{fontSize:10,color:t.textDim,fontFamily:"monospace",letterSpacing:"0.1em",marginBottom:8}}>MANUALLY PINNED</div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:7}}>
                    {watchEntries.map(([name])=>{
                      const a=amap[name]||{};const card=cards.find(c=>c.name===name);
                      return(
                        <div key={name} style={{background:t.cardBg,border:`1px solid ${t.watchText}30`,borderRadius:6,padding:"9px 13px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                          <div>
                            <div style={{fontSize:13,color:t.textBright,fontWeight:500}}>{name}</div>
                            {card?.prices?.usd&&<div style={{fontSize:10,color:t.textPrice,fontFamily:"monospace",marginTop:2}}>${parseFloat(card.prices.usd).toFixed(2)}</div>}
                          </div>
                          <button onClick={()=>onWatch(name)} style={{background:"none",border:"none",cursor:"pointer",fontSize:14}}>📌</button>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {cards.filter(c=>amap[c.name]?.futureWatch).length===0&&watchEntries.length===0&&(
                <div style={{textAlign:"center",paddingTop:60,color:t.textDim,fontStyle:"italic"}}>Analyze a set to see flagged sleepers, or pin cards manually with 📌</div>
              )}
            </div>
          )}

          {/* ── Tab: ARCHETYPES ── */}
          {tab==="archetypes"&&(
            <div style={{padding:"20px",flex:1}}>
              <div style={{fontFamily:"'Cinzel',serif",color:t.textBright,fontSize:16,marginBottom:4,letterSpacing:"0.1em"}}>META ARCHETYPES — {fmt.label.toUpperCase()}</div>
              <div style={{fontSize:12,color:t.textMuted,marginBottom:16,fontStyle:"italic"}}>Populated from your analyzed set. Analyze a set first to see archetype breakdown.</div>
              {allArch.length>0?(
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:12}}>
                  {allArch.map(arch=>{
                    const inArch=Object.entries(amap).filter(([,a])=>(a.archetypes||[]).includes(arch));
                    const staples=inArch.filter(([,a])=>a.tier==="Staple").map(([n])=>n);
                    const plays=inArch.filter(([,a])=>a.tier==="Playable").map(([n])=>n);
                    return(
                      <div key={arch} style={{background:t.cardBg,border:`1px solid ${t.borderSoft}`,borderRadius:8,padding:15}}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:9}}>
                          <div style={{fontSize:13,color:t.textBright,fontWeight:600}}>{arch}</div>
                          <span style={{fontSize:9,color:fmt.color,fontFamily:"monospace",padding:"1px 6px",background:fmt.color+"14",border:`1px solid ${fmt.color}30`,borderRadius:3}}>{inArch.length}</span>
                        </div>
                        {staples.length>0&&<div style={{marginBottom:7}}>
                          <div style={{fontSize:9,color:t.tierColors.Staple,fontFamily:"monospace",letterSpacing:"0.1em",marginBottom:4}}>STAPLES</div>
                          <div style={{display:"flex",flexWrap:"wrap",gap:4}}>{staples.map(n=><span key={n} style={{fontSize:9,background:t.tierColors.Staple+"14",border:`1px solid ${t.tierColors.Staple}30`,borderRadius:3,padding:"1px 6px",color:t.tierColors.Staple,fontFamily:"monospace"}}>{n}</span>)}</div>
                        </div>}
                        {plays.length>0&&<div>
                          <div style={{fontSize:9,color:t.tierColors.Playable,fontFamily:"monospace",letterSpacing:"0.1em",marginBottom:4}}>PLAYABLE</div>
                          <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                            {plays.slice(0,5).map(n=><span key={n} style={{fontSize:9,background:t.tierColors.Playable+"10",border:`1px solid ${t.tierColors.Playable}20`,borderRadius:3,padding:"1px 6px",color:t.textMuted,fontFamily:"monospace"}}>{n}</span>)}
                            {plays.length>5&&<span style={{fontSize:9,color:t.textDim,fontFamily:"monospace"}}> +{plays.length-5}</span>}
                          </div>
                        </div>}
                      </div>
                    );
                  })}
                </div>
              ):(
                <div style={{textAlign:"center",paddingTop:60,color:t.textDim,fontStyle:"italic"}}>Analyze a set to see archetypes for {fmt.label}.</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
