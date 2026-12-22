const CURRENCY = 'Br';

const products = [
  /* Christmas specials (change names, prices and descriptions to match what you really sell) */
  {name:'Winter Rose Bouquet',  cat:'Christmas',      price:3000, desc:'Red and white roses with fresh pine sprigs.', tag:'XMAS', pop:true, colors:['#D6455D','#F9D1D9','#FFFFFF']},
  {name:'Poinsettia Pot',       cat:'Christmas',      price:2400, desc:'The classic festive plant, ready to gift.', tag:'XMAS', colors:['#D6455D','#E96F90','#FFF4F6']},
  {name:'Christmas Table Posy', cat:'Christmas',      price:2600, desc:'A small centrepiece in red, white and green.', tag:'XMAS', colors:['#FFFFFF','#D6455D','#F9D1D9']},

  {name:'Rose & Alstroemeria', cat:'Mixed bouquets', price:2500, desc:'Soft roses with alstroemeria and eustoma.', tag:'BEST', pop:true, colors:['#F4A9B8','#F9D1D9','#FFFFFF']},
  {name:'Blush Garden Roses',  cat:'Single flower',  price:2000, desc:'White and pink spray roses in kraft paper.', pop:true, colors:['#F9D1D9','#EE8FA3','#FFF4F6']},
  {name:'Eustoma & Eucalyptus',cat:'Mixed bouquets', price:2800, desc:'Airy eustoma with fresh eucalyptus leaves.', tag:'NEW', pop:true, colors:['#FFFFFF','#F6B8C6','#E887A0']},
  {name:'Pink Tulips',         cat:'Single flower',  price:1800, desc:'Ten tulips tied with a ribbon.', colors:['#F28FA8','#F9D1D9','#FFFFFF']},
  {name:'Peony Dream',         cat:'Single flower',  price:3200, desc:'Full, fragrant peonies, seasonal.', colors:['#E96F90','#F4A9B8','#F9D1D9']},
  {name:'Pastel Basket',       cat:'Arrangements',   price:3500, desc:'Mixed flowers in a small woven basket.', colors:['#F9D1D9','#FFFFFF','#EE8FA3']},
  {name:'Gift Box Bloom',      cat:'Arrangements',   price:2900, desc:'Neat flower box, ready to give.', colors:['#F4A9B8','#FFF4F6','#E887A0']},
  {name:'Bridal Bouquet',      cat:'Weddings',       price:5500, desc:'Hand-tied bouquet made for your day.', tag:'BEST', colors:['#FFFFFF','#F9D1D9','#F4A9B8']},
  {name:'Bridesmaid Posy',     cat:'Weddings',       price:2200, desc:'A small matching bouquet.', colors:['#F9D1D9','#FFFFFF','#EE8FA3']}
];

/* ===== flower drawings (SVG, generated) ===== */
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

/* ===== build the page ===== */
const fmt = n => CURRENCY + ' ' + n.toLocaleString('en-US');

const card = p => `
  <article class="card">
    ${p.tag ? `<span class="badge${p.tag === 'XMAS' ? ' xmas' : ''}">${p.tag}</span>` : ''}
    <div class="art">${bouquet(p.colors)}</div>
    <h3>${p.name}</h3>
    <p>${p.desc}</p>
    <div class="price">${fmt(p.price)}</div>
  </article>`;

document.getElementById('cluster').innerHTML =
  flower(['#F4A9B8', '#FDE9ED', '#FFFFFF']) +
  flower(['#EE8FA3', '#F9D1D9', '#FFF4F6']) +
  flower(['#FDE9ED', '#F4A9B8', '#FFFFFF']);

document.getElementById('aboutArt').innerHTML = bouquet(['#F4A9B8', '#F9D1D9', '#FFFFFF']);
document.getElementById('popularGrid').innerHTML = products.filter(p => p.pop).map(card).join('');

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
