/* ═══════════════════════════════════════════════════════════════
   ML DRAFT ADVISOR PRO — app.js
   ═══════════════════════════════════════════════════════════════ */

/* ─── AVATAR GENERATOR ─────────────────────────────────────────
   Generates a unique SVG portrait for each hero using:
   - Role-based gradient color palette
   - Hero emoji as centerpiece
   - Geometric pattern background unique to hero
   ─────────────────────────────────────────────────────────────── */
const ROLE_PALETTES = {
  Assassin: { bg1:'#1a0a2e', bg2:'#3b1a6b', acc:'#8b5cf6', acc2:'#c4b5fd' },
  Mage:     { bg1:'#0a1535', bg2:'#1a3a7b', acc:'#3b82f6', acc2:'#93c5fd' },
  Tank:     { bg1:'#0f1318', bg2:'#1f2d3d', acc:'#6b7280', acc2:'#d1d5db' },
  Fighter:  { bg1:'#1c1203', bg2:'#3d2a06', acc:'#d97706', acc2:'#fcd34d' },
  Marksman: { bg1:'#021a12', bg2:'#064e36', acc:'#059669', acc2:'#6ee7b7' },
  Support:  { bg1:'#200a1a', bg2:'#4a1535', acc:'#db2777', acc2:'#f9a8d4' },
};

function makeAvatar(hero, sizePx = 64) {
  const p = ROLE_PALETTES[hero.r] || ROLE_PALETTES.Fighter;
  // Use hero id to generate deterministic pattern variations
  const seed = hero.id.split('').reduce((a,c)=>a+c.charCodeAt(0),0);
  const angle = (seed * 37) % 360;
  const cx = 30 + (seed % 40);
  const cy = 20 + ((seed * 3) % 40);
  const r1 = 50 + (seed % 30);
  const r2 = 20 + (seed % 20);
  const shapeType = seed % 3;

  // Build inner shape
  let shapeSvg = '';
  if (shapeType === 0) {
    shapeSvg = `<polygon points="32,8 58,24 58,56 32,72 6,56 6,24" fill="none" stroke="${p.acc}" stroke-width="0.8" opacity="0.18"/>`;
  } else if (shapeType === 1) {
    shapeSvg = `<rect x="10" y="10" width="44" height="44" rx="4" fill="none" stroke="${p.acc}" stroke-width="0.8" opacity="0.18" transform="rotate(${angle%45},32,32)"/>`;
  } else {
    shapeSvg = `<circle cx="32" cy="32" r="22" fill="none" stroke="${p.acc}" stroke-width="0.8" opacity="0.2"/>
                <circle cx="32" cy="32" r="14" fill="none" stroke="${p.acc2}" stroke-width="0.5" opacity="0.15"/>`;
  }

  const emojiSize = sizePx >= 48 ? 20 : sizePx >= 36 ? 16 : 12;
  const emojiY   = sizePx >= 48 ? 38 : sizePx >= 36 ? 36 : 35;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${sizePx}" height="${sizePx}">
    <defs>
      <radialGradient id="bg_${hero.id}" cx="${cx}%" cy="${cy}%" r="${r1}%">
        <stop offset="0%" stop-color="${p.bg2}"/>
        <stop offset="100%" stop-color="${p.bg1}"/>
      </radialGradient>
      <radialGradient id="gl_${hero.id}" cx="50%" cy="30%" r="${r2}%">
        <stop offset="0%" stop-color="${p.acc}" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="${p.acc}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="64" height="64" fill="url(#bg_${hero.id})"/>
    <rect width="64" height="64" fill="url(#gl_${hero.id})"/>
    ${shapeSvg}
    <line x1="0" y1="50" x2="64" y2="50" stroke="${p.acc}" stroke-width="0.4" opacity="0.2"/>
    <text x="32" y="${emojiY}" text-anchor="middle" dominant-baseline="middle" font-size="${emojiSize}">${hero.i}</text>
    <rect x="0" y="52" width="64" height="12" fill="rgba(0,0,0,0.55)"/>
    <text x="32" y="59" text-anchor="middle" dominant-baseline="middle" font-family="Rajdhani,sans-serif" font-weight="700" font-size="6.5" fill="${p.acc2}" letter-spacing="0.5">
      ${hero.n.toUpperCase().substring(0, 8)}
    </text>
  </svg>`;
}

function svgToDataURL(svgStr) {
  return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgStr)));
}

function heroImgTag(hero, cls, sizePx = 64) {
  const svg      = makeAvatar(hero, sizePx);
  const fallback = svgToDataURL(svg);
  const imgSrc   = `images/${hero.id}.webp`;
  return `<img src="${imgSrc}" class="${cls}" alt="${hero.n}" loading="lazy"
    onerror="this.onerror=null;this.src='${fallback}'">`;
}

/* ─── HERO DATABASE ──────────────────────────────────────────── */
const H = [
  // ASSASSIN
  {id:'saber',     n:'Saber',       r:'Assassin', i:'🌀', ps:'pick', ln:'jungler'},
  {id:'alucard',   n:'Alucard',     r:'Assassin', i:'🧛', ps:'splitpush', ln:'jungler'},
  {id:'zilong',    n:'Zilong',      r:'Assassin', i:'🐲', ps:'splitpush', ln:'exp'},
  {id:'fanny',     n:'Fanny',       r:'Assassin', i:'🪁', ps:'pick', ln:'jungler'},
  {id:'hayabusa',  n:'Hayabusa',    r:'Assassin', i:'🥷', ps:'pick', ln:'jungler'},
  {id:'lancelot',  n:'Lancelot',    r:'Assassin', i:'⚔️', ps:'pick', ln:'jungler'},
  {id:'helcurt',   n:'Helcurt',     r:'Assassin', i:'🦇', ps:'pick', ln:'jungler'},
  {id:'gusion',    n:'Gusion',      r:'Assassin', i:'🔱', ps:'pick', ln:'jungler'},
  {id:'ling',      n:'Ling',        r:'Assassin', i:'🗡️', ps:'splitpush', ln:'jungler'},
  {id:'benedetta', n:'Benedetta',   r:'Assassin', i:'🌹', ps:'pick', ln:'jungler'},
  {id:'natalia',   n:'Natalia',     r:'Assassin', i:'🐈', ps:'pick', ln:'jungler'},
  {id:'selena',    n:'Selena',      r:'Assassin', i:'🕷️', ps:'pick', ln:'jungler'},
  {id:'karina',    n:'Karina',      r:'Assassin', i:'💜', ps:'pick', ln:'jungler'},
  {id:'hanzo',     n:'Hanzo',       r:'Assassin', i:'👁️', ps:'poke', ln:'jungler'},
  {id:'nolan',     n:'Nolan',       r:'Assassin', i:'🌌', ps:'pick', ln:'jungler'},
  {id:'joy',       n:'Joy',         r:'Assassin', i:'🎉', ps:'pick', ln:'jungler'},
  {id:'julian',    n:'Julian',      r:'Assassin', i:'⚗️', ps:'pick', ln:'exp'},
  {id:'lukas',     n:'Lukas',       r:'Assassin', i:'🔩', ps:'splitpush', ln:'exp'},
  {id:'yi-sun-shin', n:'Yi Sun-shin', r:'Assassin', i:'⛵', ps:'splitpush', ln:'jungler'},
  {id:'aamon',       n:'Aamon',       r:'Assassin', i:'🌑', ps:'pick',      ln:'jungler'},
  {id:'harley',      n:'Harley',      r:'Assassin', i:'🎩', ps:'pick',      ln:'mid'},
  {id:'suyou',       n:'Suyou',       r:'Assassin', i:'🌊', ps:'pick',      ln:'jungler'},
  {id:'valentina',    n:'Valentina',   r:'Assassin', i:'🌀', ps:'pick',      ln:'jungler'},
  // MAGE
  {id:'eudora',    n:'Eudora',      r:'Mage', i:'⚡', ps:'pick', ln:'mid'},
  {id:'alice',     n:'Alice',       r:'Mage', i:'🃏', ps:'teamfight', ln:'roam'},
  {id:'kagura',    n:'Kagura',      r:'Mage', i:'🌸', ps:'pick', ln:'mid'},
  {id:'aurora',    n:'Aurora',      r:'Mage', i:'❄️', ps:'teamfight', ln:'mid'},
  {id:'cyclops',   n:'Cyclops',     r:'Mage', i:'🔵', ps:'poke', ln:'mid'},
  {id:'vale',      n:'Vale',        r:'Mage', i:'💨', ps:'teamfight', ln:'mid'},
  {id:'lunox',     n:'Lunox',       r:'Mage', i:'☯️', ps:'teamfight', ln:'mid'},
  {id:'pharsa',    n:'Pharsa',      r:'Mage', i:'🦅', ps:'poke', ln:'mid'},
  {id:'harith',    n:'Harith',      r:'Mage', i:'✡️', ps:'teamfight', ln:'mid'},
  {id:'change',    n:"Chang'e",     r:'Mage', i:'🌕', ps:'poke', ln:'mid'},
  {id:'lylia',     n:'Lylia',       r:'Mage', i:'🧸', ps:'poke', ln:'mid'},
  {id:'xavier',    n:'Xavier',      r:'Mage', i:'✨', ps:'poke', ln:'mid'},
  {id:'yve',       n:'Yve',         r:'Mage', i:'🌙', ps:'poke', ln:'mid'},
  {id:'cecilion',  n:'Cecilion',    r:'Mage', i:'🦉', ps:'poke', ln:'mid'},
  {id:'valir',     n:'Valir',       r:'Mage', i:'🔥', ps:'teamfight', ln:'mid'},
  {id:'kadita',    n:'Kadita',      r:'Mage', i:'🌊', ps:'teamfight', ln:'mid'},
  {id:'novaria',   n:'Novaria',     r:'Mage', i:'🔮', ps:'poke', ln:'mid'},
  {id:'zhuxin',    n:'Zhuxin',      r:'Mage', i:'🌺', ps:'teamfight', ln:'mid'},
  {id:'chip',      n:'Chip',        r:'Mage', i:'🍟', ps:'pick', ln:'roam'},
  {id:'nana',      n:'Nana',        r:'Mage', i:'🐱', ps:'teamfight', ln:'roam'},
  {id:'gord',      n:'Gord',        r:'Mage', i:'🔷', ps:'poke', ln:'mid'},
  {id:'vexana',  n:'Vexana',  r:'Mage', i:'🧟', ps:'teamfight', ln:'mid'},
  {id:'odette',  n:'Odette',  r:'Mage', i:'🦢', ps:'teamfight', ln:'mid'},
  {id:'zhask',   n:'Zhask',   r:'Mage', i:'👾', ps:'poke',      ln:'mid'},
  {id:'zetian',   n:'Zetian',   r:'Mage', i:'🐉', ps:'teamfight', ln:'mid'},
  // TANK
  {id:'tigreal',   n:'Tigreal',     r:'Tank', i:'🛡️', ps:'teamfight', ln:'roam'},
  {id:'akai',      n:'Akai',        r:'Tank', i:'🐼', ps:'teamfight', ln:'roam'},
  {id:'franco',    n:'Franco',      r:'Tank', i:'⛓️', ps:'pick', ln:'roam'},
  {id:'minotaur',  n:'Minotaur',    r:'Tank', i:'🐂', ps:'teamfight', ln:'roam'},
  {id:'lolita',    n:'Lolita',      r:'Tank', i:'🪄', ps:'teamfight', ln:'roam'},
  {id:'johnson',   n:'Johnson',     r:'Tank', i:'🚗', ps:'pick', ln:'roam'},
  {id:'khufra',    n:'Khufra',      r:'Tank', i:'🏺', ps:'teamfight', ln:'roam'},
  {id:'atlas',     n:'Atlas',       r:'Tank', i:'⚓', ps:'teamfight', ln:'roam'},
  {id:'kaja',      n:'Kaja',        r:'Tank', i:'⚡', ps:'pick', ln:'roam'},
  {id:'ruby',      n:'Ruby',        r:'Tank', i:'♦️', ps:'teamfight', ln:'exp'},
  {id:'baxia',     n:'Baxia',       r:'Tank', i:'🐢', ps:'teamfight', ln:'roam'},
  {id:'hylos',     n:'Hylos',       r:'Tank', i:'🦌', ps:'sustain', ln:'roam'},
  {id:'grock',     n:'Grock',       r:'Tank', i:'🗿', ps:'splitpush', ln:'exp'},
  {id:'belerick',  n:'Belerick',    r:'Tank', i:'🌿', ps:'sustain', ln:'roam'},
  {id:'uranus',    n:'Uranus',      r:'Tank', i:'🪐', ps:'sustain', ln:'exp'},
  {id:'carmilla',  n:'Carmilla',    r:'Tank', i:'🦋', ps:'teamfight', ln:'roam'},
  {id:'gloo',      n:'Gloo',        r:'Tank', i:'🟢', ps:'teamfight', ln:'roam'},
  {id:'fredrinn',  n:'Fredrinn',    r:'Tank', i:'🦈', ps:'teamfight', ln:'jungler'},
  {id:'edith',     n:'Edith',       r:'Tank', i:'🤖', ps:'teamfight', ln:'exp'},
  {id:'hilda',     n:'Hilda',       r:'Tank', i:'🏔️', ps:'splitpush', ln:'exp'},
  {id:'gatotkaca', n:'Gatotkaca',   r:'Tank', i:'⚡', ps:'teamfight', ln:'jungler'},
  {id:'esmeralda', n:'Esmeralda',   r:'Tank', i:'💎', ps:'sustain', ln:'exp'},
  {id:'barats',    n:'Barats',      r:'Tank', i:'🦖', ps:'teamfight', ln:'exp'},
  // FIGHTER
  {id:'masha',     n:'Masha',       r:'Fighter', i:'🐻', ps:'splitpush', ln:'exp'},
  {id:'balmond',   n:'Balmond',     r:'Fighter', i:'🪓', ps:'teamfight', ln:'exp'},
  {id:'chou',      n:'Chou',        r:'Fighter', i:'👊', ps:'pick', ln:'exp'},
  {id:'thamuz',    n:'Thamuz',      r:'Fighter', i:'😈', ps:'teamfight', ln:'exp'},
  {id:'minsitthar',n:'Minsitthar',  r:'Fighter', i:'⚜️', ps:'teamfight', ln:'exp'},
  {id:'aldous',    n:'Aldous',      r:'Fighter', i:'🐗', ps:'splitpush', ln:'exp'},
  {id:'badang',    n:'Badang',      r:'Fighter', i:'💪', ps:'teamfight', ln:'exp'},
  {id:'lapu-lapu',  n:'Lapu-Lapu',   r:'Fighter', i:'🗡', ps:'splitpush', ln:'exp'},
  {id:'paquito',   n:'Paquito',     r:'Fighter', i:'🥊', ps:'pick', ln:'exp'},
  {id:'phoveus',   n:'Phoveus',     r:'Fighter', i:'🔮', ps:'teamfight', ln:'exp'},
  {id:'yu-zhong',   n:'Yu Zhong',    r:'Fighter', i:'🐉', ps:'splitpush', ln:'exp'},
  {id:'yin',       n:'Yin',         r:'Fighter', i:'🥋', ps:'pick', ln:'exp'},
  {id:'xborg',     n:'X.Borg',      r:'Fighter', i:'🦾', ps:'teamfight', ln:'exp'},
  {id:'khaleed',   n:'Khaleed',     r:'Fighter', i:'🏜️', ps:'splitpush', ln:'exp'},
  {id:'jawhead',   n:'Jawhead',     r:'Fighter', i:'🤖', ps:'pick', ln:'exp'},
  {id:'guinevere', n:'Guinevere',   r:'Fighter', i:'👑', ps:'pick', ln:'exp'},
  {id:'martis',    n:'Martis',      r:'Fighter', i:'🔺', ps:'splitpush', ln:'exp'},
  {id:'dyrroth',   n:'Dyrroth',     r:'Fighter', i:'🔴', ps:'teamfight', ln:'exp'},
  {id:'argus',     n:'Argus',       r:'Fighter', i:'🪽', ps:'splitpush', ln:'exp'},
  {id:'terizla',   n:'Terizla',     r:'Fighter', i:'⚒️', ps:'teamfight', ln:'exp'},
  {id:'silvanna',  n:'Silvanna',    r:'Fighter', i:'🌙', ps:'teamfight', ln:'exp'},
  {id:'aulus',     n:'Aulus',       r:'Fighter', i:'🪖', ps:'splitpush', ln:'exp'},
  {id:'cici',      n:'Cici',        r:'Fighter', i:'🎪', ps:'teamfight', ln:'exp'},
  {id:'arlott',    n:'Arlott',      r:'Fighter', i:'🔴', ps:'pick', ln:'exp'},
  {id:'sun',       n:'Sun',         r:'Fighter', i:'🐵', ps:'splitpush', ln:'exp'},
  {id:'freya',     n:'Freya',       r:'Fighter', i:'⚔',  ps:'teamfight', ln:'exp'},
  {id:'roger',     n:'Roger',       r:'Fighter', i:'🐺', ps:'splitpush', ln:'exp'},
  {id:'sora',    n:'Sora',    r:'Fighter', i:'☁️', ps:'teamfight', ln:'exp'},
  {id:'bane',    n:'Bane',    r:'Fighter', i:'⚓', ps:'teamfight', ln:'exp'},
  {id:'alpha',   n:'Alpha',   r:'Fighter', i:'🤖', ps:'teamfight', ln:'exp'},
  {id:'leomord', n:'Leomord', r:'Fighter', i:'🐴', ps:'splitpush', ln:'exp'},
  // MARKSMAN
  {id:'miya',      n:'Miya',        r:'Marksman', i:'🏹', ps:'teamfight', ln:'gold'},
  {id:'layla',     n:'Layla',       r:'Marksman', i:'🔫', ps:'poke', ln:'gold'},
  {id:'karrie',    n:'Karrie',      r:'Marksman', i:'💫', ps:'teamfight', ln:'gold'},
  {id:'moskov',    n:'Moskov',      r:'Marksman', i:'🗼', ps:'teamfight', ln:'gold'},
  {id:'hanabi',    n:'Hanabi',      r:'Marksman', i:'🌸', ps:'teamfight', ln:'gold'},
  {id:'claude',    n:'Claude',      r:'Marksman', i:'🐶', ps:'teamfight', ln:'gold'},
  {id:'lesley',    n:'Lesley',      r:'Marksman', i:'🎭', ps:'poke', ln:'gold'},
  {id:'wanwan',    n:'Wanwan',      r:'Marksman', i:'🎯', ps:'teamfight', ln:'gold'},
  {id:'granger',   n:'Granger',     r:'Marksman', i:'🎻', ps:'poke', ln:'gold'},
  {id:'brody',     n:'Brody',       r:'Marksman', i:'💥', ps:'poke', ln:'gold'},
  {id:'beatrix',   n:'Beatrix',     r:'Marksman', i:'💣', ps:'poke', ln:'gold'},
  {id:'natan',     n:'Natan',       r:'Marksman', i:'⚛️', ps:'teamfight', ln:'gold'},
  {id:'melissa',   n:'Melissa',     r:'Marksman', i:'🧶', ps:'teamfight', ln:'gold'},
  {id:'ixia',      n:'Ixia',        r:'Marksman', i:'🌷', ps:'poke', ln:'gold'},
  {id:'irithel',   n:'Irithel',     r:'Marksman', i:'🐯', ps:'teamfight', ln:'gold'},
  {id:'kimmy',     n:'Kimmy',       r:'Marksman', i:'🧪', ps:'poke', ln:'gold'},
  {id:'clint',     n:'Clint',       r:'Marksman', i:'🤠', ps:'poke', ln:'gold'},
  {id:'bruno',     n:'Bruno',       r:'Marksman', i:'⚽', ps:'teamfight', ln:'gold'},
  // SUPPORT
  {id:'estes',     n:'Estes',       r:'Support', i:'💚', ps:'sustain', ln:'roam'},
  {id:'rafaela',   n:'Rafaela',     r:'Support', i:'👼', ps:'sustain', ln:'roam'},
  {id:'angela',    n:'Angela',      r:'Support', i:'💕', ps:'sustain', ln:'roam'},
  {id:'diggie',    n:'Diggie',      r:'Support', i:'⏰', ps:'teamfight', ln:'roam'},
  {id:'faramis',   n:'Faramis',     r:'Support', i:'💀', ps:'teamfight', ln:'roam'},
  {id:'mathilda',  n:'Mathilda',    r:'Support', i:'🌼', ps:'pick', ln:'roam'},
  {id:'floryn',    n:'Floryn',      r:'Support', i:'🌻', ps:'sustain', ln:'roam'},
  {id:'luo-yi',     n:'Luo Yi',      r:'Support', i:'🔄', ps:'teamfight', ln:'mid'},
  {id:'popol-and-kupa', n:'Popol & Kupa', r:'Support', i:'🐕', ps:'poke',    ln:'gold'},
  {id:'marcel',          n:'Marcel',         r:'Support', i:'🌿', ps:'sustain', ln:'roam'},
];
const HM = {};
H.forEach(h => HM[h.id] = h);

/* ─── COUNTER DATABASE ───────────────────────────────────────── */
const C = {
  ling:      [{id:'khufra',w:74,t:'Bounce Khufra memotong mobilitas Ling secara drastis.', ln:'roam'},{id:'minsitthar',w:69,t:'Ulti Minsitthar mengunci semua dash Ling dalam areanya.', ln:'exp'},{id:'phoveus',w:65,t:'Setiap Ling dash, Phoveus mendapat stack power kuat.', ln:'exp'},{id:'ruby',w:62,t:'Ruby menarik Ling turun dari tembok kapan saja.', ln:'exp'},{id:'chou',w:59,t:'Kick Chou membatalkan combo Ling di tengah eksekusi.', ln:'exp'},{id:'franco',w:57,t:'Hook Franco memaksa Ling jatuh dari tembok secara paksa.', ln:'roam'}],
  fanny:     [{id:'khufra',w:77,t:'Hard counter — bounce Khufra memotong kabel Fanny saat terbang.', ln:'roam'},{id:'atlas',w:71,t:'Ulti Atlas menarik Fanny saat sedang berpindah posisi.', ln:'roam'},{id:'franco',w:67,t:'Hook Franco menghentikan Fanny di tengah udara.', ln:'roam'},{id:'minsitthar',w:64,t:'Area ulti Minsitthar melarang penggunaan kabel Fanny.', ln:'exp'},{id:'chou',w:61,t:'Kick Chou menginterrupt Fanny dan membatalkan momentum.', ln:'exp'},{id:'tigreal',w:57,t:'CC Tigreal cukup efektif menahan pergerakan liar Fanny.', ln:'roam'}],
  lancelot:  [{id:'saber',w:74,t:'Ulti Saber lock Lancelot total — tidak bisa di-interrupt.', ln:'jungler'},{id:'kaja',w:69,t:'Kaja tarik Lancelot ke tim untuk dibunuh bersama.', ln:'roam'},{id:'minsitthar',w:65,t:'Area ulti Minsitthar membatalkan semua dash Lancelot.', ln:'exp'},{id:'chou',w:62,t:'Kick Chou membatalkan combo Lancelot di tengah eksekusi.', ln:'exp'},{id:'ruby',w:59,t:'Ruby sustain tinggi bisa mengimbangi burst Lancelot.', ln:'exp'},{id:'khufra',w:57,t:'Khufra memblokir dash Lancelot dan memberi ruang tim.', ln:'roam'}],
  hayabusa:  [{id:'saber',w:72,t:'Ulti Saber menarik semua shadow ke satu titik dan membunuhnya.', ln:'jungler'},{id:'kaja',w:67,t:'Kaja ulti membatalkan ulti Hayabusa jika timing tepat.', ln:'roam'},{id:'baxia',w:64,t:'Pasif Baxia mengurangi lifesteal Hayabusa secara drastis.', ln:'roam'},{id:'chou',w:61,t:'Kick Chou menginterrupt Hayabusa saat dalam ultimate.', ln:'exp'},{id:'ruby',w:58,t:'Ruby sustain bisa mengimbangi burst Hayabusa.', ln:'exp'},{id:'minsitthar',w:55,t:'Ulti Minsitthar mencegah Hayabusa berpindah posisi cepat.', ln:'exp'}],
  gusion:    [{id:'diggie',w:75,t:'Ulti Diggie buat tim immune dari CC burst combo Gusion.', ln:'roam'},{id:'saber',w:70,t:'Saber lock Gusion di tengah combo sehingga tidak bisa bergerak.', ln:'jungler'},{id:'kaja',w:66,t:'Kaja tarik Gusion saat cooldown — mudah dibunuh tim.', ln:'roam'},{id:'mathilda',w:62,t:'Mathilda shield rekan yang menjadi target burst Gusion.', ln:'roam'},{id:'lunox',w:60,t:'Ulti Lunox memberikan immunity singkat dari burst Gusion.', ln:'mid'},{id:'valir',w:57,t:'Knockback Valir mencegah Gusion masuk untuk combo.', ln:'mid'}],
  helcurt:   [{id:'saber',w:70,t:'Saber lock Helcurt sebelum sempat silence dan masuk darkness.', ln:'jungler'},{id:'karrie',w:66,t:'True damage Karrie menembus shield Helcurt tanpa hambatan.', ln:'gold'},{id:'phoveus',w:62,t:'Phoveus mengejar Helcurt yang kabur dengan dash.', ln:'exp'},{id:'atlas',w:59,t:'Atlas lock Helcurt di tengah darkness sehingga mudah dibunuh.', ln:'roam'},{id:'faramis',w:56,t:'Faramis ulti menghidupkan tim yang terbunuh dalam darkness.', ln:'roam'},{id:'natalia',w:53,t:'Natalia counter silence dengan kill sebelum Helcurt siap.', ln:'jungler'}],
  benedetta: [{id:'phoveus',w:70,t:'Phoveus counter sempurna — setiap dash Benedetta memberi stack.', ln:'exp'},{id:'saber',w:66,t:'Saber lock Benedetta sebelum sempat setup dash combo.', ln:'jungler'},{id:'kaja',w:63,t:'Kaja tarik Benedetta saat cooldown skill, sangat rentan.', ln:'roam'},{id:'ruby',w:60,t:'Ruby sustain mengimbangi damage Benedetta dan tarik balik.', ln:'exp'},{id:'chou',w:57,t:'Kick Chou memutus momentum dash Benedetta secara efektif.', ln:'exp'},{id:'minsitthar',w:54,t:'Area ulti mencegah Benedetta dash di dalam zona.', ln:'exp'}],
  saber:     [{id:'minsitthar',w:67,t:'Minsitthar mencegah Saber masuk dan ulti target dari area.', ln:'exp'},{id:'khufra',w:63,t:'Bounce Khufra menghentikan Saber yang aggressive approach.', ln:'roam'},{id:'atlas',w:60,t:'Atlas CC combo melumpuhkan Saber sebelum ulti aktif.', ln:'roam'},{id:'chou',w:57,t:'Kick Chou interrupt Saber dan menolak targetnya.', ln:'exp'},{id:'franco',w:54,t:'Hook Franco menarik Saber jauh dari targetnya.', ln:'roam'},{id:'ruby',w:51,t:'Ruby sustain mengimbangi burst Saber dengan baik.', ln:'exp'}],
  nolan:     [{id:'khufra',w:71,t:'Bounce Khufra memblokir semua dash agresif Nolan.', ln:'roam'},{id:'phoveus',w:68,t:'Phoveus mendapat power buff setiap Nolan melakukan dash.', ln:'exp'},{id:'minsitthar',w:64,t:'Ulti Minsitthar mencegah Nolan dash di dalam area.', ln:'exp'},{id:'atlas',w:61,t:'Atlas CC lock Nolan dan membatalkan assassinate-nya.', ln:'roam'},{id:'ruby',w:58,t:'Ruby sustain mengimbangi burst Nolan secara efektif.', ln:'exp'},{id:'saber',w:55,t:'Saber lock Nolan sebelum full combo selesai.', ln:'jungler'}],
  arlott:    [{id:'phoveus',w:70,t:'Phoveus adalah hard counter Arlott yang banyak dash.', ln:'exp'},{id:'khufra',w:66,t:'Bounce Khufra memblokir semua approach agresif Arlott.', ln:'roam'},{id:'ruby',w:63,t:'Ruby sustain tinggi dan tarik balik efektif melawan Arlott.', ln:'exp'},{id:'atlas',w:60,t:'Atlas CC melumpuhkan Arlott sebelum combo selesai.', ln:'roam'},{id:'kaja',w:57,t:'Kaja tarik Arlott saat cooldown ke tengah tim musuh.', ln:'roam'},{id:'chou',w:54,t:'Kick Chou interrupt Arlott dan buat combo gagal.', ln:'exp'}],
  sora:      [{id:'khufra',w:72,t:'Bounce Khufra memblokir dash Sora saat transisi antar form.', ln:'roam'},{id:'minsitthar',w:68,t:'Ulti Minsitthar mengunci Sora saat beralih ke Thunder Form.', ln:'exp'},{id:'atlas',w:65,t:'Atlas CC lock Sora di tengah form transition secara total.', ln:'roam'},{id:'karrie',w:62,t:'True damage Karrie menembus defense Sora di Torrent Form.', ln:'gold'},{id:'wanwan',w:59,t:'Agility Wanwan menghindari skill Sora dan berikan DPS.', ln:'gold'},{id:'chou',w:56,t:'Kick Chou membatalkan ulti transformasi Sora.', ln:'exp'}],
  kagura:    [{id:'saber',w:69,t:'Saber lock Kagura sebelum bisa setup posisi payungnya.', ln:'jungler'},{id:'kaja',w:65,t:'Kaja tarik Kagura saat payung terpisah — sangat vulnerable.', ln:'roam'},{id:'lancelot',w:61,t:'Lancelot mobilitas menghindari skill dan membunuh Kagura.', ln:'jungler'},{id:'chou',w:58,t:'Chou kick menginterrupt Kagura di tengah setup combo.', ln:'exp'},{id:'valir',w:55,t:'Knockback Valir mencegah Kagura memposisikan payung.', ln:'mid'},{id:'helcurt',w:52,t:'Silence Helcurt cegah Kagura casting skill kunci.', ln:'jungler'}],
  vale:      [{id:'lancelot',w:71,t:'Invincibility Lancelot menghindari semua skill Vale.', ln:'jungler'},{id:'hayabusa',w:67,t:'Hayabusa reach Vale sangat cepat sebelum setup kombo.', ln:'jungler'},{id:'gusion',w:64,t:'Burst Gusion bunuh Vale sebelum sempat cast skill.', ln:'jungler'},{id:'kaja',w:61,t:'Kaja tarik Vale yang rapuh ke tengah tim musuh.', ln:'roam'},{id:'saber',w:58,t:'Saber lock Vale dan tidak beri kesempatan kabur.', ln:'jungler'},{id:'helcurt',w:55,t:'Silence Helcurt mencegah Vale casting skill dalam darkness.', ln:'jungler'}],
  lunox:     [{id:'saber',w:69,t:'Saber lock Lunox saat mode apapun, membunuh dengan cepat.', ln:'jungler'},{id:'kaja',w:65,t:'Kaja tarik Lunox saat cooldown skill ke tengah tim.', ln:'roam'},{id:'gusion',w:62,t:'Burst Gusion bunuh Lunox sebelum sempat ulti immunity.', ln:'jungler'},{id:'lancelot',w:59,t:'Invincibility Lancelot menghindari skill Lunox secara efektif.', ln:'jungler'},{id:'hayabusa',w:57,t:'Hayabusa bunuh Lunox cepat sebelum setup ulti.', ln:'jungler'},{id:'chou',w:54,t:'Kick Chou interrupt Lunox di tengah cast skill utama.', ln:'exp'}],
  pharsa:    [{id:'lancelot',w:73,t:'Lancelot reach Pharsa sangat cepat, interrupt ulti saat casting.', ln:'jungler'},{id:'fanny',w:69,t:'Fanny terbang langsung ke Pharsa dan bunuh saat ulti.', ln:'jungler'},{id:'ling',w:65,t:'Ling lompat ke Pharsa dari jarak jauh, interrupt ultimate.', ln:'jungler'},{id:'helcurt',w:62,t:'Silence Helcurt mencegah Pharsa casting ulti berbahaya.', ln:'jungler'},{id:'hayabusa',w:59,t:'Hayabusa teleport ke Pharsa, interrupt ultimate dari belakang.', ln:'jungler'},{id:'natalia',w:56,t:'Natalia silence dari belakang mencegah semua skill Pharsa.', ln:'jungler'}],
  harith:    [{id:'saber',w:68,t:'Saber lock Harith sebelum dia menggunakan dash shield.', ln:'jungler'},{id:'chou',w:64,t:'Kick Chou interrupt Harith di tengah dash cycle.', ln:'exp'},{id:'kaja',w:61,t:'Kaja tarik Harith saat cooldown dan bawa ke tim.', ln:'roam'},{id:'khufra',w:58,t:'Bounce Khufra memblokir dash Harith yang agresif.', ln:'roam'},{id:'minsitthar',w:55,t:'Area ulti mencegah Harith melakukan dash di dalam zona.', ln:'exp'},{id:'ruby',w:52,t:'Ruby CC efektif melawan burst combo Harith.', ln:'exp'}],
  cecilion:  [{id:'saber',w:67,t:'Saber lock Cecilion sebelum stack terlalu tinggi.', ln:'jungler'},{id:'lancelot',w:63,t:'Lancelot reach Cecilion cepat sebelum damage besar.', ln:'jungler'},{id:'gusion',w:60,t:'Burst Gusion habisi Cecilion sebelum bisa build stacks.', ln:'jungler'},{id:'kaja',w:57,t:'Kaja tarik Cecilion jauh dari posisi aman roamernya.', ln:'roam'},{id:'ling',w:54,t:'Ling jump ke Cecilion dari sudut tak terduga.', ln:'jungler'},{id:'helcurt',w:51,t:'Silence Helcurt cegah Cecilion casting skill saat fight.', ln:'jungler'}],
  xavier:    [{id:'saber',w:68,t:'Saber lock Xavier yang sangat rapuh dengan mudah.', ln:'jungler'},{id:'kaja',w:64,t:'Kaja tarik Xavier ke tengah tim untuk dibunuh bersama.', ln:'roam'},{id:'lancelot',w:61,t:'Lancelot approach cepat membunuh Xavier sebelum ulti.', ln:'jungler'},{id:'gusion',w:58,t:'Burst Gusion habisi Xavier yang minim HP sebelum ulti.', ln:'jungler'},{id:'helcurt',w:55,t:'Silence darkness Helcurt cegah Xavier casting ulti besar.', ln:'jungler'},{id:'ling',w:52,t:'Ling jump ke Xavier dari tembok dan bisa one-shot.', ln:'jungler'}],
  yve:       [{id:'lancelot',w:70,t:'Lancelot reach Yve cepat dan interrupt ultimate global.', ln:'jungler'},{id:'saber',w:66,t:'Saber lock Yve yang sangat rapuh di satu tempat.', ln:'jungler'},{id:'helcurt',w:63,t:'Silence Helcurt cegah Yve casting skill dalam darkness.', ln:'jungler'},{id:'kaja',w:60,t:'Kaja tarik Yve jauh dari posisi aman saat fight.', ln:'roam'},{id:'fanny',w:57,t:'Fanny terbang langsung ke Yve sebelum ulti aktif.', ln:'jungler'},{id:'ling',w:54,t:'Ling lompat ke Yve dari jarak jauh, interrupt semua skill.', ln:'jungler'}],
  valir:     [{id:'lancelot',w:68,t:'Invincibility Lancelot menghindari push back Valir.', ln:'jungler'},{id:'gusion',w:64,t:'Burst Gusion habisi Valir yang cenderung rapuh.', ln:'jungler'},{id:'ling',w:61,t:'Ling dari tembok bisa bypass knockback Valir.', ln:'jungler'},{id:'hayabusa',w:58,t:'Hayabusa teleport melewati semua skill poke Valir.', ln:'jungler'},{id:'fanny',w:55,t:'Fanny dengan kabel terbang bisa hindari area Valir.', ln:'jungler'},{id:'saber',w:52,t:'Saber bisa lock Valir sebelum dia push seluruh tim.', ln:'jungler'}],
  khufra:    [{id:'karrie',w:71,t:'True damage Karrie menembus semua shield dan HP besar Khufra.', ln:'gold'},{id:'wanwan',w:67,t:'Agility Wanwan menghindari skill Khufra dan berikan DPS.', ln:'gold'},{id:'lesley',w:63,t:'Lesley poke Khufra dari jarak jauh sebelum bisa approach.', ln:'gold'},{id:'brody',w:60,t:'Brody poke jarak jauh efektif menguras HP Khufra.', ln:'gold'},{id:'masha',w:57,t:'Masha skill mengurangi max HP Khufra yang besar.', ln:'exp'},{id:'claude',w:54,t:'Claude DPS dengan Mimi efektif membunuh Khufra.', ln:'gold'}],
  atlas:     [{id:'karrie',w:72,t:'True damage Karrie efektif melawan HP besar Atlas.', ln:'gold'},{id:'wanwan',w:68,t:'Wanwan agility menghindari ulti Atlas dengan dash cepat.', ln:'gold'},{id:'lesley',w:64,t:'Lesley burst jarak jauh efektif membunuh Atlas.', ln:'gold'},{id:'brody',w:61,t:'Poke Brody jarak jauh aman menguras HP Atlas.', ln:'gold'},{id:'diggie',w:59,t:'Ulti Diggie buat tim immune dari tarik ulti Atlas.', ln:'roam'},{id:'valir',w:56,t:'Valir push mundur Atlas dan cegah initiation.', ln:'mid'}],
  franco:    [{id:'karrie',w:66,t:'True damage Karrie efektif melawan Franco tank besar.', ln:'gold'},{id:'masha',w:62,t:'Masha kurangi max HP Franco secara drastis.', ln:'exp'},{id:'wanwan',w:59,t:'Agility Wanwan buat hook Franco sulit mengenai target.', ln:'gold'},{id:'atlas',w:57,t:'Atlas bisa counter initiate jika Franco gagal hook.', ln:'roam'},{id:'nana',w:54,t:'Nana ubah Franco jadi molina saat akan melempar hook.', ln:'roam'},{id:'diggie',w:51,t:'Ulti Diggie buat tim immune dari hook+ulti Franco.', ln:'roam'}],
  tigreal:   [{id:'karrie',w:69,t:'True damage Karrie menembus semua defense Tigreal.', ln:'gold'},{id:'wanwan',w:65,t:'Wanwan DPS cepat efektif melawan Tigreal yang slow.', ln:'gold'},{id:'lesley',w:62,t:'Lesley poke Tigreal dari jarak jauh sebelum bisa engage.', ln:'gold'},{id:'brody',w:59,t:'Brody poke menguras HP Tigreal dengan aman.', ln:'gold'},{id:'masha',w:56,t:'Masha max HP reduction efektif melawan tank besar.', ln:'exp'},{id:'claude',w:53,t:'Claude DPS efektif mengalahkan Tigreal.', ln:'gold'}],
  ruby:      [{id:'karrie',w:69,t:'True damage Karrie menembus lifesteal Ruby sepenuhnya.', ln:'gold'},{id:'baxia',w:65,t:'Pasif Baxia kurangi regen HP, hancurkan sustain Ruby.', ln:'roam'},{id:'lesley',w:61,t:'Poke Lesley jarak jauh tanpa beri kesempatan lifesteal.', ln:'gold'},{id:'masha',w:58,t:'Max HP reduction Masha efektif melawan HP tinggi Ruby.', ln:'exp'},{id:'vale',w:55,t:'Knockback Vale cegah Ruby menarik musuh berulang kali.', ln:'mid'},{id:'granger',w:52,t:'Granger poke jarak jauh tanpa beri kesempatan leech.', ln:'gold'}],
  baxia:     [{id:'karrie',w:70,t:'True damage Karrie tidak terpengaruh oleh armor Baxia.', ln:'gold'},{id:'wanwan',w:66,t:'Wanwan DPS konsisten efektif menembus defense Baxia.', ln:'gold'},{id:'lesley',w:62,t:'Poke Lesley dari jarak jauh aman melawan Baxia.', ln:'gold'},{id:'brody',w:59,t:'Brody poke efektif menguras HP Baxia perlahan.', ln:'gold'},{id:'masha',w:56,t:'Masha max HP reduction kuat melawan tank Baxia.', ln:'exp'},{id:'claude',w:53,t:'Claude DPS cepat efektif melawan Baxia yang slow.', ln:'gold'}],
  esmeralda: [{id:'baxia',w:72,t:'Pasif Baxia langsung counter shield Esmeralda secara total.', ln:'roam'},{id:'karrie',w:68,t:'True damage Karrie menembus shield Esmeralda.', ln:'gold'},{id:'wanwan',w:64,t:'Wanwan DPS cepat menembus shield tank Esmeralda.', ln:'gold'},{id:'masha',w:61,t:'Masha max HP reduction efektif melawan Esmeralda.', ln:'exp'},{id:'kaja',w:58,t:'Kaja tarik Esmeralda jauh dari posisi fight.', ln:'roam'},{id:'lesley',w:55,t:'Poke Lesley perlahan menguras HP Esmeralda dari jarak aman.', ln:'gold'}],
  chou:      [{id:'valir',w:68,t:'Ulti Valir cegah approach Chou dan push balik kick.', ln:'mid'},{id:'vale',w:64,t:'Vale stun dan knockback interrupt Chou yang engage.', ln:'mid'},{id:'pharsa',w:61,t:'Ulti Pharsa bombardment paksa Chou keluar area.', ln:'mid'},{id:'lunox',w:58,t:'Order mode Lunox beri slow efektif melawan Chou.', ln:'mid'},{id:'aurora',w:55,t:'Freeze Aurora bisa lock Chou sebelum sempat kick.', ln:'mid'},{id:'diggie',w:52,t:'Ulti Diggie buat tim immune dari combo kick Chou.', ln:'roam'}],
  phoveus:   [{id:'karrie',w:70,t:'True damage Karrie tidak picu skill Phoveus — counter sempurna.', ln:'gold'},{id:'lesley',w:66,t:'Lesley berdiam dan poke tanpa trigger skill Phoveus.', ln:'gold'},{id:'brody',w:62,t:'Serangan normal Brody tidak memicu skill Phoveus.', ln:'gold'},{id:'aldous',w:59,t:'Aldous stack tinggi bisa one-shot Phoveus tanpa dash.', ln:'exp'},{id:'wanwan',w:56,t:'Wanwan bisa bunuh Phoveus dengan DPS konsisten.', ln:'gold'},{id:'masha',w:53,t:'Masha kurangi HP Phoveus tanpa bergantung pada dash.', ln:'exp'}],
  yuzhong:   [{id:'baxia',w:71,t:'Pasif Baxia counter sustain Yu Zhong secara total.', ln:'roam'},{id:'kaja',w:67,t:'Kaja tarik Yu Zhong saat fase dragon ke tengah tim.', ln:'roam'},{id:'lunox',w:63,t:'Lunox ulti beri immunity dari burst terakhir Yu Zhong.', ln:'mid'},{id:'vale',w:60,t:'Vale knockback mengganggu Yu Zhong yang engage.', ln:'mid'},{id:'karrie',w:57,t:'True damage Karrie efektif melawan HP tinggi Yu Zhong.', ln:'gold'},{id:'valir',w:54,t:'Valir push mundur Yu Zhong dan cegah kombo agresifnya.', ln:'mid'}],
  minsitthar:[{id:'karrie',w:68,t:'True damage Karrie tidak terpengaruh oleh ulti Minsitthar.', ln:'gold'},{id:'vale',w:64,t:'Vale poke dan knockback dari luar area ulti.', ln:'mid'},{id:'pharsa',w:61,t:'Pharsa ulti dari jarak sangat jauh, aman dari Minsitthar.', ln:'mid'},{id:'lunox',w:58,t:'Lunox bisa poke dari luar area ulti Minsitthar.', ln:'mid'},{id:'brody',w:55,t:'Brody poke jarak jauh efektif melawan Minsitthar.', ln:'gold'},{id:'lesley',w:52,t:'Lesley bisa snipe dari luar area ulti Minsitthar.', ln:'gold'}],
  thamuz:    [{id:'baxia',w:72,t:'Pasif Baxia mengurangi regen HP Thamuz secara drastis.', ln:'roam'},{id:'valir',w:68,t:'Knockback Valir efektif mencegah Thamuz approach tim.', ln:'mid'},{id:'pharsa',w:64,t:'Pharsa ulti bombardment memaksa Thamuz keluar area.', ln:'mid'},{id:'vale',w:61,t:'Vale CC dan knockback interrupt approach Thamuz.', ln:'mid'},{id:'karrie',w:58,t:'True damage Karrie menembus armor Thamuz yang tinggi.', ln:'gold'},{id:'lesley',w:55,t:'Lesley poke jarak jauh aman melawan Thamuz yang slow.', ln:'gold'}],
  karrie:    [{id:'lancelot',w:67,t:'Lancelot memanfaatkan mobilitas untuk mendekati dan bunuh Karrie.', ln:'jungler'},{id:'hayabusa',w:63,t:'Hayabusa teleport ke Karrie sebelum sempat react.', ln:'jungler'},{id:'ling',w:61,t:'Ling mendekati Karrie dari sudut tak terduga dan bunuh cepat.', ln:'jungler'},{id:'gusion',w:58,t:'Burst Gusion bunuh Karrie yang rapuh dengan sangat cepat.', ln:'jungler'},{id:'saber',w:55,t:'Saber lock Karrie dalam ulti tanpa chance bergerak.', ln:'jungler'},{id:'lesley',w:52,t:'Lesley bisa duel Karrie dari jarak jauh.', ln:'gold'}],
  wanwan:    [{id:'ling',w:65,t:'Ling bunuh Wanwan sebelum kumpulkan semua weak point.', ln:'jungler'},{id:'lancelot',w:61,t:'Invincibility Lancelot menghindari ulti Wanwan, balik serang.', ln:'jungler'},{id:'kaja',w:59,t:'Kaja tarik Wanwan ke tim saat sedang vulnerable.', ln:'roam'},{id:'saber',w:57,t:'Saber lock Wanwan sehingga tidak bisa ulti di waktu tepat.', ln:'jungler'},{id:'hayabusa',w:54,t:'Shadow Hayabusa menyebar ke weak point Wanwan cepat.', ln:'jungler'},{id:'atlas',w:51,t:'Atlas ulti lock grup termasuk Wanwan dalam satu kombo.', ln:'roam'}],
  brody:     [{id:'ling',w:65,t:'Ling cepat mendekati Brody dari blind spot dan bunuh.', ln:'jungler'},{id:'lancelot',w:61,t:'Lancelot approach cepat bunuh Brody sebelum stack penuh.', ln:'jungler'},{id:'hayabusa',w:58,t:'Hayabusa shadow bisa reach Brody dengan sangat cepat.', ln:'jungler'},{id:'gusion',w:55,t:'Burst Gusion habisi Brody sebelum dia stack penuh.', ln:'jungler'},{id:'kaja',w:52,t:'Kaja tarik Brody jauh dari posisi snipe aman.', ln:'roam'},{id:'saber',w:50,t:'Saber lock Brody dan tidak beri kesempatan retreat.', ln:'jungler'}],
  lesley:    [{id:'ling',w:66,t:'Ling jump ke Lesley dari tembok, bunuh sebelum retreat.', ln:'jungler'},{id:'lancelot',w:62,t:'Lancelot approach cepat memotong jarak aman Lesley.', ln:'jungler'},{id:'hayabusa',w:59,t:'Hayabusa teleport ke Lesley melewati semua skill.', ln:'jungler'},{id:'gusion',w:56,t:'Burst Gusion bunuh Lesley yang rapuh sangat cepat.', ln:'jungler'},{id:'kaja',w:53,t:'Kaja tarik Lesley jauh dari posisi snipe nyaman.', ln:'roam'},{id:'saber',w:51,t:'Saber lock Lesley dalam ulti tanpa escape.', ln:'jungler'}],
  diggie:    [{id:'ling',w:68,t:'Ling jump ke Diggie dan bunuh sebelum sempat support tim.', ln:'jungler'},{id:'lancelot',w:64,t:'Burst Lancelot bunuh Diggie yang HP rendah dengan cepat.', ln:'jungler'},{id:'hayabusa',w:61,t:'Hayabusa teleport ke Diggie dan interrupt support aksinya.', ln:'jungler'},{id:'fanny',w:58,t:'Fanny terbang ke Diggie dan bunuh sebelum ulti immunity.', ln:'jungler'},{id:'natalia',w:55,t:'Silence Natalia mencegah Diggie cast ulti immunity.', ln:'jungler'},{id:'kaja',w:52,t:'Kaja tarik Diggie keluar dari posisi aman.', ln:'roam'}],
  mathilda:  [{id:'saber',w:66,t:'Saber lock Mathilda sebelum bisa support atau engage.', ln:'jungler'},{id:'kaja',w:62,t:'Kaja counter pull Mathilda dan kirim ke tim musuh.', ln:'roam'},{id:'atlas',w:59,t:'Atlas CC lock Mathilda dalam ulti bersama tim.', ln:'roam'},{id:'franco',w:56,t:'Hook Franco tarik Mathilda jauh dari posisi roam aman.', ln:'roam'},{id:'lancelot',w:53,t:'Lancelot burst bunuh Mathilda yang cenderung rapuh.', ln:'jungler'},{id:'gusion',w:50,t:'Burst Gusion habisi Mathilda sebelum sempat shield rekan.', ln:'jungler'}],
  angela:    [{id:'saber',w:66,t:'Saber lock Angela sebelum bisa attach ke hero lain.', ln:'jungler'},{id:'kaja',w:62,t:'Kaja tarik Angela keluar sebelum ultimate aktif.', ln:'roam'},{id:'lancelot',w:59,t:'Lancelot bunuh Angela yang sangat rapuh dengan cepat.', ln:'jungler'},{id:'ling',w:56,t:'Ling jump ke Angela dan interrupt saat casting ultimate.', ln:'jungler'},{id:'helcurt',w:53,t:'Silence Helcurt mencegah Angela cast ulti attachment.', ln:'jungler'},{id:'gusion',w:50,t:'Burst Gusion habisi Angela sebelum sempat support siapapun.', ln:'jungler'}],
};

const CDEF = {
  Assassin: [{id:'saber',w:65,t:'Counter universal untuk assassin agresif.', ln:'jungler'},{id:'kaja',w:61,t:'Kaja menarik assassin terisolasi ke dalam tim.', ln:'roam'},{id:'chou',w:58,t:'Kick Chou memutus combo assassin.', ln:'exp'},{id:'khufra',w:55,t:'Bounce Khufra memblokir mobilitas assassin.', ln:'roam'},{id:'minsitthar',w:52,t:'Ulti Minsitthar lock semua dash dalam area.', ln:'exp'},{id:'ruby',w:49,t:'Ruby sustain mengimbangi burst assassin.', ln:'exp'}],
  Mage:     [{id:'lancelot',w:65,t:'Lancelot reach mage dan membunuhnya dengan cepat.', ln:'jungler'},{id:'saber',w:61,t:'Saber lock mage yang rapuh tanpa escape.', ln:'jungler'},{id:'kaja',w:58,t:'Kaja tarik mage jauh dari posisi fight aman.', ln:'roam'},{id:'hayabusa',w:55,t:'Hayabusa teleport ke mage sebelum sempat cast.', ln:'jungler'},{id:'helcurt',w:52,t:'Silence Helcurt mencegah mage casting skill utama.', ln:'jungler'},{id:'gusion',w:49,t:'Burst Gusion habisi mage rapuh dengan sangat cepat.', ln:'jungler'}],
  Tank:     [{id:'karrie',w:68,t:'True damage Karrie menembus semua armor dan shield tank.', ln:'gold'},{id:'wanwan',w:64,t:'DPS Wanwan efektif menembus defense tank.', ln:'gold'},{id:'lesley',w:60,t:'Poke Lesley dari jarak jauh aman melawan tank.', ln:'gold'},{id:'brody',w:57,t:'Poke Brody jarak jauh menguras HP tank perlahan.', ln:'gold'},{id:'masha',w:54,t:'Max HP reduction Masha efektif melawan tank besar.', ln:'exp'},{id:'baxia',w:51,t:'Baxia counter tank yang bergantung pada regen HP.', ln:'roam'}],
  Fighter:  [{id:'karrie',w:64,t:'True damage Karrie efektif melawan fighter HP tinggi.', ln:'gold'},{id:'valir',w:60,t:'Knockback Valir efektif mencegah fighter approach tim.', ln:'mid'},{id:'vale',w:57,t:'CC Vale mengganggu fighter yang aggressive engage.', ln:'mid'},{id:'kaja',w:54,t:'Kaja tarik fighter ke tengah tim untuk dibunuh bersama.', ln:'roam'},{id:'baxia',w:51,t:'Baxia counter fighter yang bergantung pada sustain.', ln:'roam'},{id:'chou',w:48,t:'Kick Chou interrupt fighter di tengah approach.', ln:'exp'}],
  Marksman: [{id:'ling',w:65,t:'Ling jump ke marksman dari blind spot dan bunuh.', ln:'jungler'},{id:'lancelot',w:61,t:'Lancelot approach cepat memotong jarak aman marksman.', ln:'jungler'},{id:'hayabusa',w:58,t:'Hayabusa teleport ke marksman melewati semua penjagaan.', ln:'jungler'},{id:'saber',w:55,t:'Saber lock marksman dalam ulti tanpa kesempatan kabur.', ln:'jungler'},{id:'kaja',w:52,t:'Kaja tarik marksman jauh dari posisi DPS ideal.', ln:'roam'},{id:'gusion',w:49,t:'Burst Gusion habisi marksman yang rapuh dengan cepat.', ln:'jungler'}],
  Support:  [{id:'saber',w:63,t:'Saber lock support yang rapuh sebelum bisa membantu tim.', ln:'jungler'},{id:'kaja',w:59,t:'Kaja tarik support jauh dari teammate yang dilindungi.', ln:'roam'},{id:'lancelot',w:56,t:'Burst Lancelot bunuh support yang minim defense.', ln:'jungler'},{id:'ling',w:53,t:'Ling jump ke support dari posisi aman dan bunuh cepat.', ln:'jungler'},{id:'helcurt',w:50,t:'Silence Helcurt mencegah support cast skill heal/buff.', ln:'jungler'},{id:'gusion',w:47,t:'Burst Gusion habisi support sebelum ada yang tertolong.', ln:'jungler'}],
};

/* ─── PLAYSTYLE COUNTER SYSTEM ──────────────────────────────── */
const STRAT = {
  teamfight: {
    banner: { cls:'teamfight', icon:'⚔️', title:'MUSUH: TEAM FIGHT',
      desc:'Musuh suka ngumpul & engage massal. Hindari fight 5v5 langsung.' },
    counterMsg: '→ Mainkan Split Push',
    advice: [
      {ico:'🌿', txt:'Push lane dari sisi berlawanan saat musuh mencoba engage di tengah.'},
      {ico:'📡', txt:'Gunakan hero mobile untuk teleport-destroy tower dengan cepat.'},
      {ico:'🔥', txt:'Paksa musuh split attention antara pertahanan tower dan teamfight.'},
    ],
    heroFilter: h => h.ps === 'splitpush' || h.ps === 'poke',
    heroTags: 'Split Push / Poke',
  },
  splitpush: {
    banner: { cls:'splitpush', icon:'🏃', title:'MUSUH: SPLIT PUSH',
      desc:'Musuh bermain split push dengan hero mobile & solo laner kuat.' },
    counterMsg: '→ Mainkan Pick Off / Culik',
    advice: [
      {ico:'🎯', txt:'Pick-off hero musuh yang sendirian saat push lane tersebut.'},
      {ico:'📍', txt:'Ward semua jungle path untuk mencegah musuh rotate bebas antar lane.'},
      {ico:'⚡', txt:'Bunuh split-pusher cepat lalu rotate ke lord/turtle atau teamfight 4v4.'},
    ],
    heroFilter: h => h.ps === 'pick',
    heroTags: 'Pick Off / Culik',
  },
  poke: {
    banner: { cls:'poke', icon:'🎯', title:'MUSUH: POKE / RANGE',
      desc:'Musuh mengandalkan poke damage jarak jauh. Butuh sustain untuk survive.' },
    counterMsg: '→ Mainkan Sustain / Engage',
    advice: [
      {ico:'💊', txt:'Bawa hero dengan healer atau shield untuk counter poke damage.'},
      {ico:'🏃', txt:'Engage cepat ke hero poke musuh sebelum mereka zone yang nyaman.'},
      {ico:'🛡️', txt:'Gunakan item Anti-Heal jika musuh punya banyak heal saat poke.'},
    ],
    heroFilter: h => h.ps === 'sustain' || h.ps === 'teamfight',
    heroTags: 'Sustain / Engage Cepat',
  },
  pick: {
    banner: { cls:'pick', icon:'🔪', title:'MUSUH: PICK / CULIK',
      desc:'Musuh punya hero culik kuat. Jangan jalan sendirian, perhatikan map!' },
    counterMsg: '→ Mainkan Team Fight / Ngumpul',
    advice: [
      {ico:'👥', txt:'Selalu jalan dalam kelompok 3-4 orang, jangan sendirian di lane.'},
      {ico:'🗺️', txt:'Ward semua jungle path dan river untuk memberi vision kepada tim.'},
      {ico:'🤝', txt:'Fokus pada turtle/lord secara bersama untuk menghindari isolasi.'},
    ],
    heroFilter: h => h.ps === 'teamfight' || h.ps === 'sustain',
    heroTags: 'Team Fight / Sustain',
  },
  sustain: {
    banner: { cls:'sustain', icon:'💉', title:'MUSUH: SUSTAIN / HEALER',
      desc:'Musuh punya sustain tinggi dan sulit dibunuh di teamfight langsung.' },
    counterMsg: '→ Mainkan Poke / Anti-Heal',
    advice: [
      {ico:'🧪', txt:'Beli item anti-heal seperti Sea Halberd atau Necklace of Durance.'},
      {ico:'📡', txt:'Poke dari jarak jauh untuk menguras HP musuh sebelum engage.'},
      {ico:'⚡', txt:'Burst 1 target dengan cepat sebelum heal mereka sempat aktif.'},
    ],
    heroFilter: h => h.ps === 'poke',
    heroTags: 'Poke / Burst Anti-Heal',
  },
};

/* ─── STATE ─────────────────────────────────────────────────── */
let mode   = 'enemy';
let rF     = 'all';
let EP     = new Array(5).fill(null);
let AP     = new Array(5).fill(null);
let EBan   = [];  // enemy bans
let ABan   = [];  // ally bans
let rank   = 'epic'; // epic=3 ban, legend=4 ban, mythic=5 ban
const BAN_COUNT = { epic:3, legend:4, mythic:5 };
const RANK_INFO = {
  epic:   'Epic: Ban 3 hero per tim',
  legend: 'Legend: Ban 4 hero per tim',
  mythic: 'Mythic: Ban 5 hero per tim',
};

/* ─── MOBILE TABS ───────────────────────────────────────────── */
function switchTab(tab) {
  ['left','center','right'].forEach(t => {
    document.querySelector('.col-' + t).classList.toggle('active', t === tab);
  });
  document.querySelectorAll('.mtab').forEach((btn, i) => {
    btn.classList.toggle('active', ['left','center','right'][i] === tab);
  });
}

/* ─── RANK SELECTOR ─────────────────────────────────────────── */
function setRank(r, btn) {
  rank = r;
  // Trim bans if over new limit
  const max = BAN_COUNT[rank];
  if (EBan.length > max) EBan = EBan.slice(0, max);
  if (ABan.length > max) ABan = ABan.slice(0, max);
  document.querySelectorAll('.rank-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('ban-info').textContent = RANK_INFO[rank];
  ref();
}

/* ─── MODE ──────────────────────────────────────────────────── */
function setMode(m) {
  mode = m;
  document.getElementById('modeE').className  = 'mbtn' + (m === 'enemy'     ? ' ae'    : '');
  document.getElementById('modeA').className  = 'mbtn' + (m === 'ally'      ? ' aa'    : '');
  document.getElementById('modeBE').className = 'mbtn' + (m === 'ban-enemy' ? ' ban-e active-ban' : ' ban-e');
  document.getElementById('modeBA').className = 'mbtn' + (m === 'ban-ally'  ? ' ban-a active-ban' : ' ban-a');
}

/* ─── ROLE FILTER ───────────────────────────────────────────── */
let lF = 'all'; // lane filter
function setR(r, btn) {
  rF = r;
  lF = 'all';
  document.querySelectorAll('.rtab').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  document.querySelectorAll('.ltab').forEach((b,i) => b.classList.toggle('on', i===0));
  renderHG();
}
function setL(l, btn) {
  lF = l;
  document.querySelectorAll('.ltab').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  renderHG();
}

/* ─── DETECT ENEMY PLAYSTYLE ────────────────────────────────── */
function detectStyle() {
  const ep = EP.filter(Boolean);
  if (!ep.length) return null;
  const cnt = { teamfight:0, splitpush:0, poke:0, pick:0, sustain:0 };
  ep.forEach(h => { cnt[h.ps] = (cnt[h.ps] || 0) + 1; });
  return Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0];
}

/* ─── PICK / REMOVE ─────────────────────────────────────────── */
function pickH(id) {
  const hero = HM[id]; if (!hero) return;
  const allBanned = [...EBan, ...ABan].map(h => h.id);
  const allPicked = [...EP, ...AP].filter(Boolean).map(h => h.id);

  if (mode === 'ban-enemy') {
    if (EBan.length >= BAN_COUNT[rank]) return;
    if (allBanned.includes(id) || allPicked.includes(id)) return;
    EBan.push(hero); ref(); return;
  }
  if (mode === 'ban-ally') {
    if (ABan.length >= BAN_COUNT[rank]) return;
    if (allBanned.includes(id) || allPicked.includes(id)) return;
    ABan.push(hero); ref(); return;
  }
  // Normal pick
  if (allBanned.includes(id)) return;
  const picks = mode === 'enemy' ? EP : AP;
  const idx = picks.indexOf(null); if (idx === -1) return;
  picks[idx] = hero;
  ref();
}
function remH(team, i) {
  if (team === 'enemy') EP[i] = null; else AP[i] = null;
  ref();
}
function remBan(team, id) {
  if (team === 'enemy') EBan = EBan.filter(h => h.id !== id);
  else ABan = ABan.filter(h => h.id !== id);
  ref();
}
function addToAlly(id) {
  const hero = HM[id]; if (!hero) return;
  if (AP.some(h => h && h.id === id)) return;
  if (EP.some(h => h && h.id === id)) return;
  const idx = AP.indexOf(null); if (idx === -1) return;
  AP[idx] = hero;
  ref();
}
function remAlly(id) {
  const i = AP.findIndex(h => h && h.id === id);
  if (i !== -1) { AP[i] = null; ref(); }
}

/* ─── MASTER REFRESH ────────────────────────────────────────── */
function ref() {
  renderBans();
  renderSlots();
  renderHG();
  renderCenter();
  renderRight();
  renderWinRate();
}

/* ─── RENDER BAN SLOTS ──────────────────────────────────────── */
function renderBans() {
  const max = BAN_COUNT[rank];
  ['ebanslots','abanslots'].forEach((elId, ti) => {
    const bans = ti === 0 ? EBan : ABan;
    const team = ti === 0 ? 'enemy' : 'ally';
    let html = '';
    for (let i = 0; i < max; i++) {
      const h = bans[i];
      if (h) {
        html += `<div class="ban-slot filled" title="${h.n}">
          <span class="ban-rm" onclick="remBan('${team}','${h.id}')">✕</span>
          ${heroImgTag(h, 'ban-av')}
          <div class="ban-overlay">🚫</div>
        </div>`;
      } else {
        html += `<div class="ban-slot empty"><span class="ban-plus">✕</span></div>`;
      }
    }
    document.getElementById(elId).innerHTML = html;
  });
}

/* ─── RENDER DRAFT SLOTS ────────────────────────────────────── */
function renderSlots() {
  document.getElementById('ecnt').textContent = EP.filter(Boolean).length + '/5';
  document.getElementById('acnt').textContent = AP.filter(Boolean).length + '/5';

  ['eslots','aslots'].forEach((elId, ti) => {
    const arr  = ti === 0 ? EP : AP;
    const team = ti === 0 ? 'enemy' : 'ally';
    const cls  = ti === 0 ? 'es' : 'as';
    document.getElementById(elId).innerHTML = arr.map((h, i) => {
      if (!h) return `<div class="slot ${cls}"><span class="ep">＋</span></div>`;
      return `<div class="slot ${cls} filled">
        <span class="rm" onclick="remH('${team}',${i})">✕</span>
        ${heroImgTag(h, 'slot-av')}
        <span class="sname">${h.n}</span>
      </div>`;
    }).join('');
  });
}

/* ─── RENDER HERO GRID ──────────────────────────────────────── */
function renderHG() {
  const q    = document.getElementById('hs').value.toLowerCase();
  const used = [...EP, ...AP, ...EBan, ...ABan].filter(Boolean).map(h => h.id);
  const fil  = H.filter(h => (rF === 'all' || h.r === rF) && (lF === 'all' || h.ln === lF) && h.n.toLowerCase().includes(q));
  document.getElementById('hgrid').innerHTML = fil.map(h => `
    <div class="hc${used.includes(h.id) ? ' used' : ''}" onclick="pickH('${h.id}')">
      <div class="hc-av">${heroImgTag(h, 'hc-av-img', 56)}</div>
      <div class="hc-foot">
        <span class="hc-name">${h.n}</span>
        <span class="hc-role r-${h.r.toLowerCase()}">${h.r}</span>
        <span class="hc-lane ln-${h.ln || 'mid'}"><img src="images/${h.ln || 'mid'}.png" class="lane-icon" alt="${h.ln}">${{gold:'Gold',exp:'EXP',jungler:'Jung',roam:'Roam',mid:'Mid'}[h.ln] || h.ln}</span>
      </div>
    </div>`).join('');
}

/* ─── RENDER CENTER ─────────────────────────────────────────── */
const TTAG = {
  teamfight:'⚔ TEAM FIGHT', splitpush:'🏃 SPLIT PUSH',
  poke:'🎯 POKE', pick:'🔪 PICK OFF', sustain:'💉 SUSTAIN',
};

function renderCenter() {
  const col = document.getElementById('ccol');
  const ep  = EP.filter(Boolean);
  if (!ep.length) {
    col.innerHTML = '<div class="empty-c"><div class="ei">🎯</div><div>Pilih hero musuh untuk melihat<br>counter terbaik & analisis strategi</div></div>';
    return;
  }
  const allyIds = AP.filter(Boolean).map(h => h.id);
  const style   = detectStyle();
  const strat   = STRAT[style];
  let html = '';

  // Strategy Banner
  if (strat) {
    html += `<div class="strat-banner ${strat.banner.cls}">
      <div class="sb-icon">${strat.banner.icon}</div>
      <div class="sb-info">
        <div class="sb-title">${strat.banner.title}</div>
        <div class="sb-desc">${strat.banner.desc}</div>
      </div>
      <div class="sb-counter">${strat.counterMsg}</div>
    </div>`;
  }

  // Per-hero counter blocks
  ep.forEach((en, ei) => {
    const cdata = (C[en.id] || CDEF[en.r] || CDEF.Fighter).slice(0, 6);
    html += `<div class="ecb" style="animation-delay:${ei * 60 + 80}ms">
      <div class="ecbh">
        ${heroImgTag(en, 'ecb-av', 50)}
        <div class="ecbinf">
          <div class="ecbn">${en.n}</div>
          <div class="ecbr">${en.r} · Musuh #${ei + 1}</div>
        </div>
        <div class="ecbt ${en.ps || 'pick'}">${TTAG[en.ps] || '⚠ THREAT'}</div>
      </div>
      <div class="ccs">
        ${cdata.map((c, ci) => {
          const ch = HM[c.id] || { id:c.id, n:c.id, r:'Hero', i:'⚔️', ps:'pick' };
          const isAdded = allyIds.includes(c.id);
          return `<div class="cc${ci === 0 ? ' best' : ''}" style="animation-delay:${ci * 40}ms">
            <div class="cc-av-wrap">${heroImgTag(ch, 'cc-av-img', 80)}</div>
            <div class="cc-body">
              <div class="ccnm">${ch.n}</div>
              <div class="ccrl">${ch.r}</div>
              <div class="wrr">
                <div class="wrb"><div class="wrf${c.w >= 65 ? ' hi' : ''}" style="width:${c.w}%"></div></div>
                <div class="wrp">${c.w}%</div>
              </div>
              <div class="cctip">${c.t}</div>
              <button class="addbtn${isAdded ? ' added' : ''}" onclick="addToAlly('${c.id}')">
                ${isAdded ? '✓ Dipilih' : '+ Tambah ke Tim'}
              </button>
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>`;
  });

  col.innerHTML = html;
}

/* ─── RENDER RIGHT PANEL ────────────────────────────────────── */
function renderRight() {
  const ap       = AP.filter(Boolean);
  const allyIds  = ap.map(h => h.id);
  const enemyIds = EP.filter(Boolean).map(h => h.id);

  // Ally chips
  const apEl = document.getElementById('apslots');
  apEl.innerHTML = ap.length === 0
    ? '<span style="color:var(--muted);font-size:0.62rem;font-family:Rajdhani;letter-spacing:2px">Belum ada hero...</span>'
    : ap.map(h => `
      <div class="apc">
        ${heroImgTag(h, 'apc-av', 28)}
        <div><span class="apc-name">${h.n}</span><span class="apc-rl">${h.r} · <img src="images/${h.ln||'mid'}.png" class="lane-icon-xs" alt="${h.ln}"><span class='apc-lane'>${{gold:'Gold',exp:'EXP',jungler:'Jungle',roam:'Roam',mid:'Mid'}[h.ln]||h.ln}</span></span></div>
        <span class="apc-rm" onclick="remAlly('${h.id}')">✕</span>
      </div>`).join('');

  // Role counts
  const rc = { Tank:0, Fighter:0, Mage:0, Marksman:0, Support:0, Assassin:0 };
  ap.forEach(h => { rc[h.r] = (rc[h.r] || 0) + 1; });

  // Lane counts
  const lc = { gold:0, exp:0, jungler:0, roam:0, mid:0 };
  ap.forEach(h => { if(h.ln) lc[h.ln] = (lc[h.ln]||0)+1; });
  document.getElementById('lanebal').innerHTML = [
    {l:'gold',    nm:'Gold Lane'},
    {l:'exp',     nm:'EXP Lane'},
    {l:'jungler', nm:'Jungler'},
    {l:'roam',    nm:'Roamer'},
    {l:'mid',     nm:'Mid Lane'},
  ].map(({l, nm}) => {
    const cnt = lc[l] || 0;
    const st  = cnt === 0 ? 'need' : cnt === 1 ? 'ok' : 'warn';
    const tx  = cnt === 0 ? 'Kosong' : cnt === 1 ? '✓ Terisi' : 'Double';
    return `<div class="rbrow">
      <div class="rblbl"><img src="images/${l}.png" class="lane-icon-sm" alt="${nm}"> ${nm}</div>
      <div class="rbtrack"><div class="rbfill f-${l}" style="width:${Math.min(cnt*100,100)}%"></div></div>
      <div class="rbst ${st}">${tx}</div>
    </div>`;
  }).join('');

  // Balance bars
  document.getElementById('rolebal').innerHTML = [
    {r:'Tank'}, {r:'Fighter'}, {r:'Mage'},
    {r:'Marksman'}, {r:'Support'}, {r:'Assassin'},
  ].map(({ r }) => {
    const cnt = rc[r] || 0;
    const pct = Math.min(cnt / 2 * 100, 100);
    const st  = cnt === 0 ? 'need' : cnt === 1 ? 'ok' : 'warn';
    const tx  = cnt === 0 ? 'Kosong' : cnt === 1 ? '✓ Ideal' : 'Lebih';
    return `<div class="rbrow">
      <div class="rblbl">${r}</div>
      <div class="rbtrack"><div class="rbfill f-${r.toLowerCase()}" style="width:${pct}%"></div></div>
      <div class="rbst ${st}">${tx}</div>
    </div>`;
  }).join('');

  // Balance score
  let sc = 0;
  ['Tank','Fighter','Mage','Marksman','Support'].forEach(r => { if (rc[r] >= 1) sc += 20; });
  Object.values(rc).forEach(c => { if (c >= 3) sc -= 15; else if (c >= 2) sc -= 5; });
  sc = Math.max(0, Math.min(100, sc));
  const fill = document.getElementById('scfill');
  fill.style.width    = sc + '%';
  fill.style.background = sc >= 80
    ? 'linear-gradient(90deg,#0ea870,#2dd4a0)'
    : sc >= 50
    ? 'linear-gradient(90deg,#c8922a,#f0c040)'
    : 'linear-gradient(90deg,#cc2828,#ff4848)';
  const sv = document.getElementById('scval');
  sv.textContent = sc + '%';
  sv.style.color = sc >= 80 ? 'var(--green2)' : sc >= 50 ? 'var(--gold2)' : 'var(--red2)';

  // Status messages
  const msgs = [];
  if (rc.Tank === 0)     msgs.push({c:'bad', ic:'🛡', m:'Butuh Tank sebagai frontline!'});
  else                   msgs.push({c:'good',ic:'✓',  m:'Frontline (Tank) tersedia'});
  if (rc.Marksman === 0) msgs.push({c:'bad', ic:'🏹', m:'Butuh Marksman untuk DPS!'});
  else                   msgs.push({c:'good',ic:'✓',  m:'DPS (Marksman) tersedia'});
  if (rc.Support === 0)  msgs.push({c:'warn',ic:'💊', m:'Support sangat direkomendasikan'});
  else                   msgs.push({c:'good',ic:'✓',  m:'Healer (Support) tersedia'});
  if (rc.Mage === 0)     msgs.push({c:'warn',ic:'🔮', m:'Magic damage belum ada'});
  else                   msgs.push({c:'good',ic:'✓',  m:'Magic damage tersedia'});
  if (rc.Assassin >= 2)  msgs.push({c:'bad', ic:'⚠️', m:'Terlalu banyak Assassin! Kurangi.'});
  if (ap.length === 5 && sc >= 80) msgs.push({c:'good', ic:'🏆', m:'Komposisi tim sudah sempurna!'});
  document.getElementById('statuslist').innerHTML = msgs.slice(0, 5)
    .map(m => `<div class="stat-item ${m.c}"><span>${m.ic}</span>${m.m}</div>`).join('');

  renderRec(rc, ap, allyIds, enemyIds);
}

/* ─── SMART RECOMMENDATIONS ─────────────────────────────────── */
function renderRec(rc, ap, allyIds, enemyIds) {
  const style = detectStyle();
  const strat = STRAT[style];
  const ep    = EP.filter(Boolean);
  const recEl = document.getElementById('reclist');
  let html    = '';

  // Score a hero by counter value + strategy fit
  function scoreH(h) {
    let s = 0;
    try { if (strat && typeof strat.heroFilter === 'function' && strat.heroFilter(h)) s += 30; } catch(e){}
    ep.forEach(en => {
      const cd = Array.isArray(C[en.id]) ? C[en.id] : (Array.isArray(CDEF[en.r]) ? CDEF[en.r] : []);
      const rk = cd.findIndex(c => c.id === h.id);
      if (rk === 0) s += 25; else if (rk === 1) s += 18; else if (rk <= 3 && rk > 0) s += 10; else if (rk > 0) s += 4;
    });
    return s;
  }

  // Render a recommendation card
  function rcardHTML(h, reason, isStrat) {
    return `<div class="rcard${isStrat ? ' strat-rec' : ''}" onclick="addToAlly('${h.id}')">
      ${heroImgTag(h, 'rcard-av', 36)}
      <div class="rcard-info">
        <div class="rn">${h.n}</div>
        <div class="rrl">${h.r}</div>
        <div class="rrs">${reason}</div>
      </div>
      <div class="radd">+ Tim</div>
    </div>`;
  }

  // 1. MUST HAVE — fill missing core roles
  const mustHave = ['Tank','Marksman','Support'].filter(r => rc[r] === 0);
  if (mustHave.length > 0) {
    html += `<div class="rec-group">
      <div class="rec-group-title">Wajib Diisi <span class="badge badge-must">PRIORITAS</span></div>`;
    mustHave.forEach(role => {
      H.filter(h => h.r === role && !allyIds.includes(h.id) && !enemyIds.includes(h.id))
       .map(h => ({ h, s: scoreH(h) }))
       .sort((a, b) => b.s - a.s)
       .slice(0, 2)
       .forEach(({ h }) => {
         let note = `Isi slot ${role}`;
         try { if (strat && typeof strat.heroFilter === 'function' && strat.heroFilter(h)) note += ' · Cocok ' + strat.heroTags; } catch(e){}
         html += rcardHTML(h, note, false);
       });
    });
    html += '</div>';
  }

  // 2. STRATEGY — heroes matching counter playstyle
  if (strat && ap.length < 5) {
    const sfil = H.filter(h => {
      try {
        return typeof strat.heroFilter === 'function'
          && strat.heroFilter(h)
          && !allyIds.includes(h.id)
          && !enemyIds.includes(h.id)
          && !mustHave.includes(h.r)
          && !(h.r === 'Assassin' && (rc.Assassin || 0) >= 1)
          && (rc[h.r] || 0) < 2;
      } catch(e) { return false; }
    }).map(h => ({ h, s: scoreH(h) })).sort((a, b) => b.s - a.s).slice(0, 3);

    if (sfil.length) {
      html += `<div class="rec-group">
        <div class="rec-group-title">Strategi ${strat.counterMsg} <span class="badge badge-strat">GAYA BERMAIN</span></div>`;
      sfil.forEach(({ h }) => { html += rcardHTML(h, strat.heroTags, true); });
      html += '</div>';
    }
  }

  // 3. FLEX — fill remaining imbalanced roles
  if (ap.length < 5) {
    const flexFil = H.filter(h => {
      const cnt = rc[h.r] || 0;
      if (h.r === 'Assassin' && cnt >= 1) return false;
      if (cnt >= 2) return false;
      if (mustHave.includes(h.r)) return false;
      if (allyIds.includes(h.id) || enemyIds.includes(h.id)) return false;
      try { if (strat && typeof strat.heroFilter === 'function' && strat.heroFilter(h)) return false; } catch(e){}
      return ['Mage','Fighter','Tank','Marksman','Support'].includes(h.r);
    }).map(h => ({ h, s: scoreH(h) })).sort((a, b) => b.s - a.s).slice(0, 2);

    if (flexFil.length) {
      html += `<div class="rec-group">
        <div class="rec-group-title">Pelengkap Tim <span class="badge badge-flex">FLEX</span></div>`;
      flexFil.forEach(({ h }) => { html += rcardHTML(h, 'Memperkuat komposisi tim', false); });
      html += '</div>';
    }
  }

  // 4. Strategy advice
  if (strat) {
    html += `<div class="advice-box">
      <div class="advice-title">💡 Saran Strategi</div>
      ${(strat.advice || []).map(a => `<div class="advice-item"><span>${a.ico}</span>${a.txt}</div>`).join('')}
    </div>`;
  }

  if (!html) {
    html = '<div style="color:var(--muted);font-size:0.62rem;font-family:Rajdhani;letter-spacing:2px">Pilih hero musuh dulu untuk rekomendasi terbaik.</div>';
  }
  recEl.innerHTML = html;
}

/* ─── WIN RATE ESTIMATOR ────────────────────────────────────── */
function calcWinRate() {
  const ep = EP.filter(Boolean);
  const ap = AP.filter(Boolean);
  if (ep.length === 0 && ap.length === 0) return null;

  // Base score 50
  let score = 50;
  const detail = [];

  // Counter score: check how many ally heroes counter enemy heroes
  let counterBonus = 0;
  ap.forEach(ally => {
    ep.forEach(enemy => {
      const cd = C[enemy.id] || CDEF[enemy.r] || [];
      const rk = cd.findIndex(c => c.id === ally.id);
      if (rk === 0)      { counterBonus += 6; detail.push({t:'pos', m:`${ally.n} hard counter ${enemy.n} (+6)`}); }
      else if (rk === 1) { counterBonus += 4; detail.push({t:'pos', m:`${ally.n} counter ${enemy.n} (+4)`}); }
      else if (rk <= 3 && rk > 0) { counterBonus += 2; }
    });
  });
  // Check if enemy heroes counter our allies
  ep.forEach(enemy => {
    ap.forEach(ally => {
      const cd = C[enemy.id] || CDEF[enemy.r] || [];
      const rk = cd.findIndex(c => c.id === ally.id);
      if (rk === 0)      { counterBonus -= 5; detail.push({t:'neg', m:`${enemy.n} hard counter ${ally.n} (-5)`}); }
      else if (rk === 1) { counterBonus -= 3; detail.push({t:'neg', m:`${enemy.n} counter ${ally.n} (-3)`}); }
    });
  });
  score += Math.max(-25, Math.min(25, counterBonus));

  // Role completeness bonus
  const rc = {};
  ap.forEach(h => { rc[h.r] = (rc[h.r]||0)+1; });
  const hasCore = ['Tank','Marksman','Support'].filter(r => rc[r] >= 1);
  if (hasCore.length === 3) { score += 8; detail.push({t:'pos', m:'Komposisi inti lengkap (Tank+MM+Support) (+8)'}); }
  else if (hasCore.length === 2) { score += 3; }
  else if (hasCore.length <= 1) { score -= 8; detail.push({t:'neg', m:'Komposisi inti kurang (-8)'}); }

  // Lane coverage bonus
  const lc = {};
  ap.forEach(h => { if(h.ln) lc[h.ln]=(lc[h.ln]||0)+1; });
  const lanes = Object.keys(lc).length;
  if (lanes >= 4) { score += 5; detail.push({t:'pos', m:'Coverage lane merata (+5)'}); }
  else if (lanes <= 2 && ap.length >= 4) { score -= 5; detail.push({t:'neg', m:'Lane coverage kurang (-5)'}); }

  // Ban bonus: if enemy strong heroes are banned
  const bannedEnemyIds = EBan.map(h => h.id);
  let banBonus = 0;
  // Top tier threat heroes that if banned give bonus
  const highThreat = ['fanny','ling','lancelot','hayabusa','gusion','chou','franco','atlas','karrie','wanwan'];
  bannedEnemyIds.forEach(id => { if (highThreat.includes(id)) banBonus += 3; });
  if (banBonus > 0) { score += Math.min(banBonus, 9); detail.push({t:'pos', m:`Ban hero kuat musuh (+${Math.min(banBonus,9)})`}); }

  // Team size factor — partial team
  if (ap.length < 5) score = score * 0.7 + 50 * 0.3;

  score = Math.max(20, Math.min(80, Math.round(score)));
  return { score, detail: detail.slice(0, 5) };
}

function renderWinRate() {
  const el = document.getElementById('wrpanel');
  if (!el) return;
  const ap = AP.filter(Boolean);
  const ep = EP.filter(Boolean);

  if (ap.length === 0 && ep.length === 0) {
    el.innerHTML = '<div style="color:var(--muted);font-size:0.75rem;font-family:Rajdhani;letter-spacing:2px;text-align:center;padding:10px 0">Lengkapi kedua tim untuk melihat prediksi...</div>';
    return;
  }

  const res = calcWinRate();
  if (!res) return;
  const { score, detail } = res;

  const col   = score >= 60 ? 'var(--green2)' : score >= 48 ? 'var(--gold2)' : 'var(--red2)';
  const colBg = score >= 60 ? 'var(--greeng)'  : score >= 48 ? 'var(--goldg)'  : 'var(--redg)';
  const label = score >= 65 ? '🏆 Unggul Kuat' : score >= 55 ? '✅ Sedikit Unggul' : score >= 45 ? '⚖ Seimbang' : score >= 35 ? '⚠ Sedikit Lemah' : '💀 Sangat Lemah';
  const partial = ap.length < 5 ? `<div class="wr-partial">*Prediksi berdasarkan ${ap.length}/5 hero dipilih</div>` : '';

  el.innerHTML = `
    <div class="wr-main" style="background:${colBg};border:1px solid ${col}30;border-radius:8px;padding:14px;">
      <div class="wr-label" style="color:${col}">${label}</div>
      <div class="wr-pct" style="color:${col}">${score}%</div>
      <div class="wr-bar-wrap">
        <div class="wr-bar">
          <div class="wr-fill" style="width:${score}%;background:${col}"></div>
          <div class="wr-marker" style="left:50%"></div>
        </div>
        <div class="wr-bar-labels"><span>0%</span><span>50%</span><span>100%</span></div>
      </div>
      ${partial}
    </div>
    ${detail.length ? `<div class="wr-details">
      <div class="wr-det-title">FAKTOR PENENTU</div>
      ${detail.map(d => `<div class="wr-det-item ${d.t}">${d.t==='pos'?'▲':'▼'} ${d.m}</div>`).join('')}
    </div>` : ''}
  `;
}

/* ─── BOOT ──────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => ref());