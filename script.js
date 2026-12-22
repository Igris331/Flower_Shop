const CURRENCY = 'Br';

/* TELEGRAM
   if the account is @fiora_flowers, write 'fiora_flowers') */
const TELEGRAM_USERNAME = 'Winternight16';

/* PRODUCTS
   price = left out for now. 
           When price known, add price:2500  and it will show on the card automatically. */

const products = [
  /* Christmas specials */
  {img:22, name:"Christmas Wine Hatbox",       cat:'Christmas', tag:'XMAS', desc:"Fresh pine, cinnamon sticks, gold baubles and a bottle of red wine in a black hatbox. The holidays, ready to hand over."},
  {img:23, name:"Plaid Bow Christmas Basket",  cat:'Christmas', tag:'XMAS', desc:"A wicker basket with a big plaid bow, bubbly, sweet treats and red berries. Cosy, festive and totally giftable."},
  {img:24, name:"Holiday Treat Basket",        cat:'Christmas', tag:'XMAS', desc:"Wrapped in clear cellophane with a red bow, pine sprigs and festive goodies. Opening it feels like Christmas morning."},
  {img:25, name:"Cosy Night In Basket",        cat:'Christmas', tag:'XMAS', desc:"Candle, fluffy socks, hot cocoa, a journal and chocolates, tied with a velvet bow. For someone who deserves a break."},
  {img:26, name:"Bubbly & Bow Basket",         cat:'Christmas', tag:'XMAS', desc:"Sparkling wine, two glasses, a Santa cookie and a huge plaid bow. Made for a toast."},

  /* Mixed bouquets */
  {img:11, name:"Rose Garden Dome",            cat:'Mixed bouquets', tag:'BEST', pop:true, desc:"Fuchsia, blush and cream roses packed into one lush dome. Full, bold and impossible to ignore."},
  {img:1,  name:"Pink Cloud Roses",            cat:'Mixed bouquets', desc:"Hot pink and soft pink roses with baby's breath in a frilly wrap. Sweet and fierce at the same time."},
  {img:5,  name:"Lavender Eucalyptus Bouquet", cat:'Mixed bouquets', desc:"Lilac roses and fresh eucalyptus in lavender paper. Calm, dreamy and a little bit different."},
  {img:8,  name:"Garden Party Bouquet",        cat:'Mixed bouquets', desc:"Hot pink and cream roses with fluffy stock flowers in blush paper. Wild, full and a lot of fun to make."},
  {img:9,  name:"Pink Power Bouquet",          cat:'Mixed bouquets', desc:"Deep pink roses and carnations in one giant dome. Loud, proud and made to be noticed."},
  {img:10, name:"Berry & Cream Roses",         cat:'Mixed bouquets', desc:"Burgundy, pink and cream roses in a soft white wrap. Rich colours with a sweet finish."},
  {img:12, name:"Fire & Gold Roses",           cat:'Mixed bouquets', desc:"Deep red and golden roses in a bold orange wrap. Warm, fiery and full of energy."},
  {img:13, name:"Rainbow Rose Mix",            cat:'Mixed bouquets', desc:"Orange, pink and yellow roses with tiny blue flowers and fresh greens. Pure colour, pure joy."},
  {img:19, name:"Coral Carnations & Eucalyptus", cat:'Mixed bouquets', desc:"Coral-pink carnations with fresh eucalyptus in peach and cream paper. Bright, textured and fresh."},

  /* Single flower */
  {img:27, name:"Red Velvet Roses",            cat:'Single flower', tag:'BEST', pop:true, desc:"Deep red roses with a halo of baby's breath. A classic with a little fire in it."},
  {img:3,  name:"Snow Roses",                  cat:'Single flower', pop:true, desc:"Creamy white roses wrapped in a cloud of baby's breath. Clean, classic and unforgettable."},
  {img:7,  name:"Sunshine Yellow Roses",       cat:'Single flower', pop:true, desc:"Bright yellow roses in a gold-edged wrap with a big ribbon. A good mood you can hold."},
  {img:2,  name:"Sunset Orange Roses",         cat:'Single flower', desc:"A solid wall of orange roses. If you want to be noticed, start here."},
  {img:4,  name:"Dusty Mauve Roses",           cat:'Single flower', desc:"Mauve roses with a sprinkle of baby's breath and a black ribbon. Moody, pretty and a little dramatic."},
  {img:6,  name:"Golden Hour Roses",           cat:'Single flower', desc:"Golden-orange roses and baby's breath in warm kraft paper. Like sunset, in a bouquet."},
  {img:18, name:"Pink Carnation Cloud",        cat:'Single flower', desc:"Frilly pink carnations with baby's breath in blush paper. Soft, sweet and way cooler than people think."},

  /* Arrangements */
  {img:14, name:"Red Rose Basket",             cat:'Arrangements', desc:"A full basket of deep red roses with a big white ribbon. Classic, romantic and made to impress."},
  {img:15, name:"Pink Spray Rose Basket",      cat:'Arrangements', desc:"A basket overflowing with tiny pink spray roses. Sweet, full and so easy to love."},
  {img:16, name:"Red & White Rose Basket",     cat:'Arrangements', desc:"Red and white roses packed into a big wicker basket. Strong contrast, zero chill."},

  /* Weddings */
  {img:17, name:"Pearl & Lily Bridal Bouquet", cat:'Weddings', desc:"White roses, lilies and soft white blooms with a pearl-wrapped handle. Elegant and made for the big day."},
  {img:20, name:"Baby's Breath Bridal Posy",   cat:'Weddings', desc:"White roses ringed with baby's breath and finished with sheer ribbons. Light, sweet and so photogenic."},
  {img:21, name:"Ivory Rose Bridal Bouquet",   cat:'Weddings', desc:"A full cluster of ivory roses for the bride who wants it simple and stunning."}
];

/*flower drawings (SVG, generated)*/

const G = '#838F58';

function flower(colors){
  const [a, b, c] = colors;
  const petals = 10;
  let p = '';
  for (let ring = 0; ring < 2; ring++){
    for (let i = 0; i < petals; i++){
      const ang = i * (360 / petals) + ring * 18;
      const col = ring ? b : a;
      p += `<ellipse cx="100" cy="${ring ? 52 : 44}" rx="${ring ? 15 : 17}" ry="${ring ? 27 : 33}" fill="${col}" transform="rotate(${ang} 100 100)" opacity="${ring ? .95 : .9}"/>`;
    }
  }
  p += `<circle cx="100" cy="100" r="17" fill="${c}"/><circle cx="100" cy="100" r="8" fill="${G}" opacity=".55"/>`;
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">${p}</svg>`;
}

function bouquet(colors){
  const leaf = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="30" fill="${G}" transform="rotate(${r} ${x} ${y})"/>`;
  const f = (x, y, s, c) =>
    `<g transform="translate(${x - 100 * s} ${y - 100 * s}) scale(${s})">${flower(c).replace(/<\/?svg[^>]*>/g, '')}</g>`;
  return `<svg viewBox="0 0 240 260" xmlns="http://www.w3.org/2000/svg">
    ${leaf(60, 90, -50)}${leaf(180, 90, 50)}${leaf(120, 50, 0)}
    ${f(78, 110, .5, [colors[1], colors[0], colors[2]])}
    ${f(162, 110, .5, [colors[2], colors[1], colors[0]])}
    ${f(120, 84, .62, colors)}
    <path d="M70 150 L170 150 L135 235 L105 235 Z" fill="${colors[1]}"/>
    <path d="M70 150 L120 175 L170 150 L135 235 L105 235Z" fill="${colors[0]}" opacity=".85"/>
    <path d="M104 196 L136 196 L132 210 L108 210 Z" fill="${G}"/>
  </svg>`;
}

/* build the page */
const fmt = n => CURRENCY + ' ' + n.toLocaleString('en-US');

/* Telegram link that opens a chat with the shop and pre-fills a message about this bouquet */
const tgLink = p =>
  `https://t.me/${TELEGRAM_USERNAME}?text=` +
  encodeURIComponent(`Hi! I'm interested in "${p.name}" (photo #${p.img}). Can you tell me the price?`);

const planeIcon =
  `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M21.9 3.6a1 1 0 0 0-1.1-.2L2.9 10.5a1 1 0 0 0 .1 1.9l4.6 1.5 1.8 5.5a1 1 0 0 0 1.7.4l2.4-2.7 4.4 3.3a1 1 0 0 0 1.6-.6l3-15.6a1 1 0 0 0-.6-1.0zM9.2 13.3l9.1-5.6-7 6.9-.3 2.8-1.1-3.4z"/></svg>`;

const card = p => `
  <article class="card">
    ${p.tag ? `<span class="badge${p.tag === 'XMAS' ? ' xmas' : ''}">${p.tag}</span>` : ''}
    <div class="art"><img src="Photo/fiora-images/${p.img}.jpg" alt="${p.name}" width="720" height="900" loading="lazy"></div>
    <h3>${p.name}</h3>
    <p>${p.desc}</p>
    ${p.price ? `<div class="price">${fmt(p.price)}</div>` : ''}
    <a class="contact-btn" href="${tgLink(p)}" target="_blank" rel="noopener">
      ${planeIcon}<span>${p.price ? 'Order on Telegram' : 'Contact for price'}</span>
    </a>
  </article>`;

document.getElementById('cluster').innerHTML =
  flower(['#F4A9B8', '#FDE9ED', '#FFFFFF']) +
  flower(['#EE8FA3', '#F9D1D9', '#FFF4F6']) +
  flower(['#FDE9ED', '#F4A9B8', '#FFFFFF']);

document.getElementById('aboutArt').innerHTML =
  '<img src="Photo/fiora-images/28.jpg" alt="Flower bouquet">';
document.getElementById('popularGrid').innerHTML = products.filter(p => p.pop).map(card).join('');

/* general Telegram link in the "Visit us" section */
document.getElementById('tgContact').href = `https://t.me/${TELEGRAM_USERNAME}`;

/* filter buttons */
const cats = ['All', ...new Set(products.map(p => p.cat))];
const chips = document.getElementById('chips');
const grid = document.getElementById('grid');

function show(cat){
  grid.innerHTML = products.filter(p => cat === 'All' || p.cat === cat).map(card).join('');
  chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.textContent === cat));
}

chips.innerHTML = cats.map(c => `<button class="chip" type="button">${c}</button>`).join('');
chips.addEventListener('click', e => { if (e.target.matches('button')) show(e.target.textContent); });
show('All');


/* =========================================================
   CHRISTMAS: snow + string lights
   ========================================================= */

/* ---- snow ---- */
(function makeSnow(){
  const snow = document.createElement('div');
  snow.className = 'snow';
  snow.setAttribute('aria-hidden', 'true');

  const count = window.innerWidth < 600 ? 40 : 80;     // fewer flakes on phones
  const rnd = (a, b) => a + Math.random() * (b - a);

  for (let i = 0; i < count; i++){
    const f = document.createElement('i');
    const size = rnd(4, 11);
    const dur = (26 - size * 1.6) * rnd(.8, 1.2);       // bigger flakes fall faster (feels closer)
    f.style.cssText =
      `left:${rnd(0, 100)}%;` +
      `--size:${size.toFixed(1)}px;` +
      `--dur:${dur.toFixed(1)}s;` +
      `--drift:${Math.round(rnd(-80, 80))}px;` +
      `--op:${rnd(.55, 1).toFixed(2)};` +
      `animation-delay:${(-rnd(0, 25)).toFixed(1)}s;`;  // negative delay = already falling on load
    if (i % 5 === 0) f.className = 'pink';
    snow.appendChild(f);
  }
  document.body.appendChild(snow);
})();

/* ---- string lights ---- */
(function makeLights(){
  const box = document.getElementById('lights');
  const colors = ['#D6455D', '#FFD76A', '#7FA35C', '#FFB2C5'];

  function build(){
    const n = Math.ceil(window.innerWidth / 44);
    let html = '';
    for (let i = 0; i < n; i++){
      html += `<i style="--c:${colors[i % colors.length]};animation-delay:${((i % 6) * .35).toFixed(2)}s"></i>`;
    }
    box.innerHTML = html;
  }

  build();
  window.addEventListener('resize', build);
})();
