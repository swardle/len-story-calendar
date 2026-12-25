/* ==========================================================================
   SVG Artwork, Characters, Buildings, Animated Scenes & Icons
   ========================================================================== */

window.CalendarArt = (function () {
  const SCENE_W = 800;
  const SCENE_H = 500;

  const art = (name) => `var(--art-${name})`;

  const C_PAL = {
    ink: art('ink'),
    red: art('red'),
    redDark: art('red-dark'),
    green: art('green'),
    greenDark: art('green-dark'),
    gold: art('gold'),
    cream: art('cream'),
    white: art('white'),
    pink: art('pink'),
    blue: art('blue'),
    sky: art('sky'),
    night: art('night'),
    snow: art('snow'),
    snowNight: art('snow-night'),
    grass: art('grass'),
    brown: art('brown'),
    wood: art('wood'),
    gray: art('gray'),
    orange: art('orange'),
    purple: art('purple'),
    lavender: art('lavender'),
    teal: art('teal'),
    yellow: art('yellow'),
    cookie: art('cookie'),
    skinA: art('skin-a'),
    skinB: art('skin-b'),
    skinC: art('skin-c'),
    hairBlack: art('hair-black'),
    hairBrown: art('hair-brown'),
    hairGray: art('hair-gray'),
    hairWhite: art('hair-white'),
    hairAuburn: art('hair-auburn'),
    hairBlond: art('hair-blond'),
    shade: art('shade'),
  };

  const CHARACTERS = {
    len: { kid: true, skin: C_PAL.skinA, hair: C_PAL.hairBlack, style: 'bangs', shirt: C_PAL.red, pants: C_PAL.blue },
    mom: { skin: C_PAL.skinA, hair: C_PAL.hairBlack, style: 'bob', shirt: C_PAL.green },
    dad: { skin: C_PAL.skinB, hair: C_PAL.hairAuburn, style: 'wavyPart', shirt: C_PAL.blue, glasses: 'square', stubble: true, build: 'tallest' },
    grandma: { skin: C_PAL.skinB, hair: C_PAL.hairGray, style: 'wavyBob', shirt: C_PAL.purple, glasses: 'square', build: 'petite' },
    grandpa: { skin: C_PAL.skinB, hair: C_PAL.hairWhite, style: 'smoothBald', shirt: C_PAL.teal, glasses: 'square', beard: true, build: 'tall' },
    nana: { skin: C_PAL.skinB, hair: C_PAL.hairWhite, style: 'curly', shirt: C_PAL.pink, build: 'petite' },
    lynne: { skin: C_PAL.skinB, hair: C_PAL.hairBrown, style: 'long', shirt: C_PAL.gold, build: 'petite' },
    friendA: { skin: C_PAL.skinC, hair: C_PAL.hairBlack, style: 'curly', shirt: C_PAL.orange },
    friendB: { skin: C_PAL.skinB, hair: C_PAL.hairBlond, style: 'long', shirt: C_PAL.teal },
    friendC: { skin: C_PAL.skinA, hair: C_PAL.hairBrown, style: 'short', shirt: C_PAL.purple },
    uncle: { skin: C_PAL.skinB, hair: C_PAL.hairGray, style: 'spiky', shirt: C_PAL.greenDark, goatee: true, build: 'tall' },
    connor: { skin: C_PAL.skinB, hair: C_PAL.hairBrown, style: 'short', shirt: C_PAL.orange, build: 'tall' },
    megan: { skin: C_PAL.skinB, hair: C_PAL.hairBlond, style: 'long', shirt: C_PAL.pink, build: 'petite' },
    devin: { skin: C_PAL.skinB, hair: C_PAL.hairBlack, style: 'short', shirt: C_PAL.redDark, stubble: true, build: 'tall' },
    faith: { skin: C_PAL.skinB, hair: C_PAL.hairBrown, style: 'long', shirt: C_PAL.lavender },
    aunt: { skin: C_PAL.skinC, hair: C_PAL.hairBlack, style: 'bun', shirt: C_PAL.red },
    uncleB: { skin: C_PAL.skinB, hair: C_PAL.hairBlond, style: 'short', shirt: C_PAL.orange, glasses: true },
    cousinA: { kid: true, skin: C_PAL.skinB, hair: C_PAL.hairAuburn, style: 'pony', shirt: C_PAL.lavender },
    cousinB: { kid: true, skin: C_PAL.skinC, hair: C_PAL.hairBlack, style: 'curly', shirt: C_PAL.teal },
    kidA: { kid: true, skin: C_PAL.skinB, hair: C_PAL.hairBlond, style: 'long', shirt: C_PAL.purple },
    kidB: { kid: true, skin: C_PAL.skinC, hair: C_PAL.hairBlack, style: 'short', shirt: C_PAL.green },
    otto: { skin: C_PAL.skinA, hair: C_PAL.hairBlack, style: 'short', shirt: C_PAL.teal },
    riona: { kid: true, skin: C_PAL.skinA, hair: C_PAL.hairBlack, style: 'pony', shirt: C_PAL.pink },
    ikki: { kid: true, skin: C_PAL.skinA, hair: C_PAL.hairBlack, style: 'short', shirt: C_PAL.orange },
    sensei: { skin: C_PAL.skinA, hair: C_PAL.hairBlack, style: 'bun', shirt: C_PAL.lavender, glasses: true },
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function inkStroke(width = 2.5, color = C_PAL.ink) {
    return `stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"`;
  }

  function placeGroup({ x = 0, y = 0, s = 1, flip = false, anim = '', delay = 0 }, children) {
    const inner = anim
      ? `<g class="${anim}"${delay ? ` style="animation-delay:${delay}s"` : ''}>${children}</g>`
      : children;
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${inner}</g>`;
  }

  function starPoints(outerR, innerR, points = 5) {
    const pts = [];
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (Math.PI * i) / points - Math.PI / 2;
      pts.push(`${(Math.cos(angle) * r).toFixed(1)},${(Math.sin(angle) * r).toFixed(1)}`);
    }
    return pts.join(' ');
  }

  function svgStar(r = 16, fill = C_PAL.gold) {
    return `<polygon points="${starPoints(r, r * 0.48)}" fill="${fill}" stroke="none"/>`;
  }

  function svgSparkle(r = 14, fill = C_PAL.gold) {
    return `<polygon points="${starPoints(r, r * 0.3, 4)}" fill="${fill}" stroke="none"/>`;
  }

  function svgSnowflake(r = 16, color = C_PAL.green) {
    return `<g stroke="${color}" stroke-width="3" stroke-linecap="round" fill="none">${[0, 60, 120]
      .map(
        (deg) =>
          `<g transform="rotate(${deg})"><line x1="${-r}" y1="0" x2="${r}" y2="0"/><path d="M${r * 0.55},${-r * 0.3} L${r * 0.7},0 L${r * 0.55},${r * 0.3}"/><path d="M${-r * 0.55},${-r * 0.3} L${-r * 0.7},0 L${-r * 0.55},${r * 0.3}"/></g>`
      )
      .join('')}</g>`;
  }

  function svgHeart(fill = C_PAL.red) {
    return `<path d="M0,12 C-26,-8 -12,-26 0,-12 C12,-26 26,-8 0,12Z" fill="${fill}" stroke="none"/>`;
  }

  function svgCloud() {
    return `<path d="M-52,12 Q-68,-8 -42,-16 Q-38,-40 -10,-32 Q8,-50 30,-32 Q56,-32 52,-8 Q66,8 46,12Z" fill="${C_PAL.white}" stroke="none"/>`;
  }

  function svgSun() {
    const rays = [0, 45, 90, 135, 180, 225, 270, 315]
      .map((deg) => `<line x1="0" y1="-50" x2="0" y2="-64" transform="rotate(${deg})"/>`)
      .join('');
    return `<g>
      <g class="a-spin" stroke="${C_PAL.gold}" stroke-width="7" stroke-linecap="round">${rays}</g>
      <circle r="40" fill="${C_PAL.yellow}" stroke="none"/>
      <circle cx="-13" cy="-6" r="3.5" fill="${C_PAL.ink}"/>
      <circle cx="13" cy="-6" r="3.5" fill="${C_PAL.ink}"/>
      <path d="M-12,10 Q0,22 12,10" fill="none" ${inkStroke()}/>
      <circle cx="-24" cy="8" r="6" fill="${C_PAL.pink}" opacity="0.8"/>
      <circle cx="24" cy="8" r="6" fill="${C_PAL.pink}" opacity="0.8"/>
    </g>`;
  }

  function svgSleepyMoon() {
    return `<g>
      <circle r="46" fill="${C_PAL.yellow}" stroke="none"/>
      <path d="M-22,-6 Q-15,2 -8,-6" fill="none" ${inkStroke()}/>
      <path d="M8,-6 Q15,2 22,-6" fill="none" ${inkStroke()}/>
      <path d="M-8,14 Q0,20 8,14" fill="none" ${inkStroke()}/>
      <circle cx="-26" cy="10" r="6" fill="${C_PAL.pink}" opacity="0.8"/>
      <circle cx="26" cy="10" r="6" fill="${C_PAL.pink}" opacity="0.8"/>
    </g>`;
  }

  /* ------------------------------------------------------------------------
     Characters
     ------------------------------------------------------------------------ */

  const HEAD_R = 21;

  function svgHead(look, asleep = false) {
    const { hair, style } = look;
    let backHair = '';
    if (style === 'long') {
      backHair = `<g fill="${hair}" stroke="none">
        <path d="M-24,-6 Q-28,16 -24,35 Q-17,37 -14,26 Q-13,12 -16,-4Z"/>
        <path d="M24,-6 Q28,16 24,35 Q17,37 14,26 Q13,12 16,-4Z"/>
        <path d="M-23,-4 Q-23,-26 0,-26 Q23,-26 23,-4Z"/>
      </g>`;
    } else if (style === 'bob') {
      backHair = `<path d="M-25,-3 Q-27,19 -17,22 Q-12,21 -12,15 L12,15 Q12,21 17,22 Q27,19 25,-3 Q24,-26 0,-26 Q-24,-26 -25,-3Z" fill="${hair}" stroke="none"/>`;
    } else if (style === 'wavyBob') {
      backHair = `<g fill="${hair}" stroke="none">
        <path d="M-25,-6 Q-28,16 -18,22 Q-12,24 -10,18 L10,18 Q12,24 18,22 Q28,16 25,-6 Q24,-26 0,-26 Q-24,-26 -25,-6Z"/>
        <circle cx="-23" cy="6" r="6.5"/><circle cx="-20" cy="16" r="6"/>
        <circle cx="23" cy="6" r="6.5"/><circle cx="20" cy="16" r="6"/>
      </g>`;
    } else if (style === 'pony') {
      backHair = `<path d="M17,-12 Q43,-8 33,31 Q25,23 19,4Z" fill="${hair}" stroke="none"/>`;
    }
    const bun = style === 'bun' ? `<circle cx="0" cy="-30" r="10" fill="${hair}" stroke="none"/>` : '';

    let frontHair = '';
    if (style === 'smoothBald') {
      frontHair = '';
    } else if (style === 'bald') {
      frontHair = `<circle cx="-21" cy="-3" r="7" fill="${hair}" stroke="none"/><circle cx="${HEAD_R}" cy="-3" r="7" fill="${hair}" stroke="none"/>`;
    } else if (style === 'curly') {
      frontHair = `<g fill="${hair}" stroke="none">${[-18, -9, 0, 9, 18]
        .map((cx) => `<circle cx="${cx}" cy="${-18 + Math.abs(cx) * 0.35}" r="9"/>`)
        .join('')}</g>`;
    } else if (style === 'long') {
      frontHair = `<path d="M-23,-3 Q-22,-27 0,-26 Q22,-27 23,-3 Q16,-13 3,-17 Q-5,-13 -23,-3Z" fill="${hair}" stroke="none"/>`;
    } else if (style === 'bob') {
      frontHair = `<path d="M-24,-2 Q-23,-27 0,-26 Q23,-27 24,-2 Q16,-11 1,-16 Q-1,-17 -1,-16 Q-16,-11 -24,-2Z" fill="${hair}" stroke="none"/>`;
    } else if (style === 'wavyBob') {
      frontHair = `<path d="M-23,-3 Q-24,-26 0,-26 Q24,-26 23,-3 Q16,-15 4,-17 Q-4,-15 -14,-15 Q-20,-12 -23,-3Z" fill="${hair}" stroke="none"/>`;
    } else if (style === 'bangs') {
      frontHair = `<path d="M-22,1 Q-24,-27 0,-26 Q24,-27 22,1 Q19,1 18,-7 Q8,-9 0,-8 Q-8,-9 -18,-7 Q-19,1 -22,1Z" fill="${hair}" stroke="none"/>`;
    } else if (style === 'wavyPart') {
      frontHair = `<path d="M-23,-1 Q-25,-26 -3,-26 Q18,-28 24,-10 Q25,-2 21,2 Q19,-11 8,-15 Q-1,-11 -10,-14 Q-18,-10 -21,2 Q-23,1 -23,-1Z" fill="${hair}" stroke="none"/>`;
    } else if (style === 'spiky') {
      frontHair = `<path d="M-20,-6 L-18,-23 L-11,-18 L-6,-28 L0,-20 L6,-29 L12,-19 L18,-23 L20,-6 Q14,-15 0,-15 Q-14,-15 -20,-6Z" fill="${hair}" stroke="none"/>`;
    } else {
      frontHair = `<path d="M-22,-2 Q-24,-28 0,-26 Q24,-28 22,-2 Q16,-13 8,-14 Q0,-10 -22,-2Z" fill="${hair}" stroke="none"/>`;
    }

    const tuft = style === 'tuft' ? `<path d="M-3,-25 Q2,-39 9,-27" fill="${hair}" stroke="none"/>` : '';

    let facialHair = '';
    if (look.beard) {
      facialHair = `<path d="M-19,4 Q-20,23 0,24 Q20,23 19,4 Q14,9 9,7 Q0,4 -9,7 Q-14,9 -19,4Z" fill="${C_PAL.hairWhite}" stroke="none"/>
        <path d="M-19,4 Q-20,23 0,24 Q20,23 19,4 Q14,12 0,13 Q-14,12 -19,4Z" fill="${C_PAL.hairGray}" opacity="0.35"/>`;
    } else if (look.goatee) {
      facialHair = `<path d="M-11,10 Q-10,23 0,23 Q10,23 11,10 Q6,15 0,15 Q-6,15 -11,10Z" fill="${C_PAL.hairGray}" opacity="0.88"/>`;
    } else if (look.stubble) {
      facialHair = `<path d="M-15,9 Q-13,22 0,22 Q13,22 15,9 Q9,16 0,16 Q-9,16 -15,9Z" fill="${C_PAL.hairGray}" opacity="0.58"/>`;
    }

    const face = asleep
      ? `<path d="M-12,1 Q-8,5 -4,1" fill="none" ${inkStroke(2.5)}/>
         <path d="M4,1 Q8,5 12,1" fill="none" ${inkStroke(2.5)}/>
         <path d="M-4,11 Q0,14 4,11" fill="none" ${inkStroke(2.5)}/>`
      : `<circle cx="-8" cy="1" r="2.8" fill="${C_PAL.ink}"/>
         <circle cx="8" cy="1" r="2.8" fill="${C_PAL.ink}"/>
         <path d="M-7,9 Q0,17 7,9" fill="none" ${inkStroke(2.5)}/>`;

    let glasses = '';
    if (look.glasses === 'square') {
      glasses = `<g fill="none" ${inkStroke(2.2)}>
           <rect x="-15" y="-4.5" width="13" height="10.5" rx="3.2"/>
           <rect x="2" y="-4.5" width="13" height="10.5" rx="3.2"/>
           <line x1="-2" y1="0.5" x2="2" y2="0.5"/>
         </g>`;
    } else if (look.glasses) {
      glasses = `<g fill="none" ${inkStroke(2)}>
           <circle cx="-8" cy="1" r="6.5"/>
           <circle cx="8" cy="1" r="6.5"/>
           <line x1="-1.5" y1="1" x2="1.5" y2="1"/>
         </g>`;
    }

    return `<g>
      ${backHair}${bun}
      <circle r="${HEAD_R}" fill="${look.skin}" stroke="none"/>
      ${facialHair}${frontHair}${tuft}${face}
      <circle cx="-14" cy="8" r="4.5" fill="${C_PAL.pink}" opacity="0.75"/>
      <circle cx="14" cy="8" r="4.5" fill="${C_PAL.pink}" opacity="0.75"/>
      ${glasses}
    </g>`;
  }

  function svgArm(x1, y1, x2, y2, look) {
    return `<g>
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${look.shirt}" stroke-width="11" stroke-linecap="round"/>
      <circle cx="${x2}" cy="${y2}" r="5.5" fill="${look.skin}" stroke="none"/>
    </g>`;
  }

  function svgPerson({ look, wave = false, cheer = false, hat = '', backpack = false }) {
    let bodyH = 58;
    let legH = 15;
    let halfW = 17.5;
    if (look.kid) {
      bodyH = 36;
      legH = 12;
      halfW = 15;
    } else if (look.build === 'tallest') {
      bodyH = 75;
      legH = 22;
      halfW = 20.5;
    } else if (look.build === 'tall') {
      bodyH = 70;
      legH = 20;
      halfW = 20;
    } else if (look.build === 'petite') {
      bodyH = 54;
      legH = 14;
      halfW = 17;
    }
    const shirtBottom = -(legH - 2);
    const headY = -(bodyH + HEAD_R - 5);
    const armY = -bodyH + 13;
    const pants = look.pants || C_PAL.hairBlack;

    const packSvg = backpack
      ? `<rect x="${-halfW - 9}" y="${-bodyH + 6}" width="16" height="24" rx="6" fill="${C_PAL.blue}" stroke="none"/>`
      : '';

    const leftArm = cheer
      ? svgArm(-halfW + 2, armY, -halfW - 13, armY - 20, look)
      : svgArm(-halfW + 2, armY, -halfW - 9, armY + 20, look);

    const rightArm =
      wave || cheer
        ? `<g${wave ? ' class="a-wave"' : ''}>${svgArm(halfW - 2, armY, halfW + 13, armY - 20, look)}</g>`
        : svgArm(halfW - 2, armY, halfW + 9, armY + 20, look);

    let hatSvg = '';
    if (hat === 'chef') {
      hatSvg = `<g><path d="M-16,-19 L-16,-33 Q-28,-51 -8,-53 Q0,-63 8,-53 Q28,-51 16,-33 L16,-19Z" fill="${C_PAL.white}" stroke="none"/></g>`;
    } else if (hat === 'party') {
      hatSvg = `<g><path d="M-13,-18 L0,-51 L13,-18Z" fill="${C_PAL.gold}" stroke="none"/><circle cx="0" cy="-52" r="5" fill="${C_PAL.red}" stroke="none"/></g>`;
    } else if (hat === 'santa') {
      hatSvg = `<g>
        <path d="M-19,-15 Q-12,-47 14,-43 Q30,-39 30,-19 Q22,-29 19,-15Z" fill="${C_PAL.red}" stroke="none"/>
        <rect x="-22" y="-20" width="44" height="10" rx="5" fill="${C_PAL.white}" stroke="none"/>
        <circle cx="30" cy="-17" r="6" fill="${C_PAL.white}" stroke="none"/>
      </g>`;
    }

    return `<g>
      ${packSvg}
      <rect x="${-halfW + 3}" y="${-legH}" width="${halfW - 5}" height="${legH}" rx="4" fill="${pants}" stroke="none"/>
      <rect x="2" y="${-legH}" width="${halfW - 5}" height="${legH}" rx="4" fill="${pants}" stroke="none"/>
      ${leftArm}
      ${rightArm}
      <path d="M${-halfW},${shirtBottom} L${-halfW},${-bodyH + 14} Q${-halfW},${-bodyH} 0,${-bodyH} Q${halfW},${-bodyH} ${halfW},${-bodyH + 14} L${halfW},${shirtBottom} Q${halfW},${shirtBottom + 4} ${halfW - 4},${shirtBottom + 4} L${-halfW + 4},${shirtBottom + 4} Q${-halfW},${shirtBottom + 4} ${-halfW},${shirtBottom}Z" fill="${look.shirt}" stroke="none"/>
      <g transform="translate(0 ${headY})">${svgHead(look)}${hatSvg}</g>
    </g>`;
  }

  function svgActor({ who, x, y, s = 1.5, wave = false, cheer = false, bounce = false, hat = '', backpack = false, delay = 0 }) {
    return placeGroup(
      { x, y, s, anim: bounce ? 'a-bounce' : '', delay: bounce ? delay : 0 },
      svgPerson({ look: CHARACTERS[who], wave, cheer, hat, backpack })
    );
  }

  /* ------------------------------------------------------------------------
     Buildings & Vehicles
     ------------------------------------------------------------------------ */

  function svgHouse({ wall, roof, door, night = false, trim = 'none' }) {
    const winFill = night ? C_PAL.gold : C_PAL.sky;
    const windows = [-64, 34]
      .map(
        (wx) => `<g>
          <rect x="${wx}" y="-88" width="30" height="30" rx="3" fill="${winFill}" stroke="none"/>
          <line x1="${wx + 15}" y1="-88" x2="${wx + 15}" y2="-58" ${inkStroke(2)}/>
          <line x1="${wx}" y1="-73" x2="${wx + 30}" y2="-73" ${inkStroke(2)}/>
        </g>`
      )
      .join('');

    let trimSvg = '';
    if (trim === 'heart') {
      trimSvg = `<g transform="translate(0 -136) scale(0.8)">${svgHeart(C_PAL.white)}</g>`;
    } else if (trim === 'wreath') {
      trimSvg = `<circle cx="0" cy="-140" r="12" fill="${winFill}" stroke="none"/>
        <circle cx="0" cy="-44" r="10" fill="none" stroke="${C_PAL.greenDark}" stroke-width="6"/>
        <circle cx="0" cy="-34" r="3.5" fill="${C_PAL.red}"/>`;
    } else if (trim === 'lights') {
      const bulbColors = [C_PAL.red, C_PAL.gold, C_PAL.green, C_PAL.blue];
      const bulbs = [-80, -60, -40, -20, 20, 40, 60, 80]
        .map((bx, i) => {
          const by = -108 - (100 - Math.abs(bx)) * 0.78 + 14;
          return `<circle class="a-twinkle" style="animation-delay:${(i % 4) * 0.3}s" cx="${bx}" cy="${by}" r="5" fill="${bulbColors[i % 4]}" stroke="none"/>`;
        })
        .join('');
      trimSvg = `<g transform="translate(0 -192)">${svgStar(13)}</g>${bulbs}`;
    }

    return `<g>
      <rect x="42" y="-176" width="22" height="50" fill="${C_PAL.redDark}" stroke="none"/>
      <rect x="-82" y="-112" width="164" height="112" fill="${wall}" stroke="none"/>
      <path d="M-100,-108 L0,-186 L100,-108Z" fill="${roof}" stroke="none"/>
      <rect x="-17" y="-60" width="34" height="60" rx="5" fill="${door}" stroke="none"/>
      <circle cx="9" cy="-30" r="3" fill="${C_PAL.gold}"/>
      ${windows}
      ${trimSvg}
    </g>`;
  }

  function svgHotel(night = false) {
    const winFill = night ? C_PAL.gold : C_PAL.sky;
    const windows = [-200, -160, -120, -80]
      .map((wy) =>
        [-56, -15, 26]
          .map((wx) => `<rect x="${wx}" y="${wy}" width="30" height="26" rx="3" fill="${winFill}" stroke="none"/>`)
          .join('')
      )
      .join('');
    return `<g>
      <rect x="-72" y="-230" width="144" height="230" fill="${C_PAL.blue}" stroke="none"/>
      <rect x="-50" y="-262" width="100" height="34" rx="6" fill="${C_PAL.red}" stroke="none"/>
      <text x="0" y="-237" text-anchor="middle" font-size="24" fill="${C_PAL.white}" style="font-family:var(--font-display);letter-spacing:2px">HOTEL</text>
      ${windows}
      <path d="M-40,-46 L40,-46 L48,-34 L-48,-34Z" fill="${C_PAL.red}" stroke="none"/>
      <rect x="-22" y="-34" width="44" height="34" fill="${C_PAL.cream}" stroke="none"/>
      <line x1="0" y1="-34" x2="0" y2="0" ${inkStroke(2)}/>
    </g>`;
  }

  function svgPlaceBuilding(place, night = false) {
    switch (place) {
      case 'home':
        return svgHouse({ wall: C_PAL.cream, roof: C_PAL.red, door: C_PAL.blue, trim: 'heart', night });
      case 'grandparents':
        return svgHouse({ wall: C_PAL.yellow, roof: C_PAL.green, door: C_PAL.redDark, trim: 'wreath', night });
      case 'lynne':
        return svgHouse({ wall: C_PAL.lavender, roof: C_PAL.purple, door: C_PAL.teal, trim: 'lights', night });
      case 'hotel':
        return svgHotel(night);
      default:
        return '';
    }
  }

  function svgSchool() {
    const windows = [-102, -68, 44, 78]
      .map((wx) => `<rect x="${wx}" y="-76" width="24" height="30" rx="3" fill="${C_PAL.sky}" stroke="none"/>`)
      .join('');
    return `<g>
      <rect x="-120" y="-100" width="240" height="100" fill="${C_PAL.orange}" stroke="none"/>
      <rect x="-36" y="-150" width="72" height="150" fill="${C_PAL.orange}" stroke="none"/>
      <path d="M-46,-146 L0,-186 L46,-146Z" fill="${C_PAL.redDark}" stroke="none"/>
      <line x1="0" y1="-186" x2="0" y2="-226" ${inkStroke()}/>
      <path d="M0,-226 L30,-216 L0,-206Z" fill="${C_PAL.red}" stroke="none"/>
      <circle cx="0" cy="-118" r="15" fill="${C_PAL.white}" stroke="none"/>
      <path d="M0,-118 L0,-128 M0,-118 L7,-114" fill="none" ${inkStroke(2)}/>
      <rect x="-16" y="-54" width="32" height="54" rx="4" fill="${C_PAL.blue}" stroke="none"/>
      ${windows}
    </g>`;
  }

  function svgPlane(passenger) {
    const smallWins = [-96, -58, 58]
      .map((cx) => `<circle cx="${cx}" cy="-8" r="10" fill="${C_PAL.sky}" stroke="none"/>`)
      .join('');
    return `<g>
      <path d="M-128,-18 L-172,-84 L-128,-84 L-84,-30Z" fill="${C_PAL.red}" stroke="none"/>
      <path d="M-160,0 Q-160,-30 -118,-32 L92,-32 Q156,-30 170,2 Q156,30 92,30 L-118,30 Q-160,28 -160,0Z" fill="${C_PAL.white}" stroke="none"/>
      <path d="M112,-24 Q146,-20 156,-4 L118,-4Z" fill="${C_PAL.sky}" stroke="none"/>
      <line x1="-150" y1="14" x2="150" y2="14" stroke="${C_PAL.red}" stroke-width="5"/>
      ${smallWins}
      <circle cx="0" cy="-8" r="23" fill="${C_PAL.sky}" stroke="none"/>
      ${passenger ? `<g transform="translate(0 -6) scale(0.78)">${svgHead(passenger)}</g>` : ''}
      <path d="M-30,12 L-84,78 L-40,78 L36,12Z" fill="${C_PAL.red}" stroke="none"/>
    </g>`;
  }

  function svgWheel(x) {
    return `<g transform="translate(${x} -14)">
      <g class="a-spin-fast">
        <circle r="14" fill="${C_PAL.hairBlack}" stroke="none"/>
        <line x1="-9" y1="0" x2="9" y2="0" stroke="${C_PAL.gray}" stroke-width="3"/>
        <line x1="0" y1="-9" x2="0" y2="9" stroke="${C_PAL.gray}" stroke-width="3"/>
      </g>
    </g>`;
  }

  function svgTrain(passenger) {
    const cars = [-320, -160]
      .map((cx, i) => {
        const wins = [14, 58, 102]
          .map((wx) => `<rect x="${wx}" y="-82" width="30" height="30" rx="5" fill="${C_PAL.sky}" stroke="none"/>`)
          .join('');
        return `<g transform="translate(${cx} 0)">
          <rect x="0" y="-96" width="146" height="78" rx="10" fill="${i === 0 ? C_PAL.gold : C_PAL.red}" stroke="none"/>
          ${wins}
          ${svgWheel(30)}
          ${svgWheel(116)}
          <line x1="146" y1="-30" x2="160" y2="-30" ${inkStroke(5)}/>
        </g>`;
      })
      .join('');

    return `<g>
      ${cars}
      <rect x="0" y="-124" width="72" height="106" rx="8" fill="${C_PAL.green}" stroke="none"/>
      <rect x="-6" y="-136" width="84" height="14" rx="5" fill="${C_PAL.greenDark}" stroke="none"/>
      <rect x="10" y="-110" width="52" height="46" rx="6" fill="${C_PAL.sky}" stroke="none"/>
      ${passenger ? `<g transform="translate(36 -84) scale(0.9)">${svgHead(passenger)}</g>` : ''}
      <rect x="10" y="-66" width="52" height="6" fill="${C_PAL.green}" stroke="none"/>
      <rect x="72" y="-86" width="92" height="68" rx="12" fill="${C_PAL.green}" stroke="none"/>
      <rect x="120" y="-118" width="22" height="34" fill="${C_PAL.greenDark}" stroke="none"/>
      <rect x="114" y="-126" width="34" height="12" rx="4" fill="${C_PAL.red}" stroke="none"/>
      <circle cx="150" cy="-52" r="10" fill="${C_PAL.yellow}" stroke="none"/>
      <path d="M164,-28 L184,-14 L164,-14Z" fill="${C_PAL.red}" stroke="none"/>
      ${svgWheel(24)}
      ${svgWheel(86)}
      ${svgWheel(138)}
    </g>`;
  }

  /* ------------------------------------------------------------------------
     Festive Props & Everyday Objects
     ------------------------------------------------------------------------ */

  const TREE_ORNAMENTS = [
    [-6, -122, C_PAL.red],
    [10, -100, C_PAL.gold],
    [-20, -84, C_PAL.gold],
    [16, -72, C_PAL.red],
    [-34, -44, C_PAL.red],
    [-6, -52, C_PAL.gold],
    [28, -38, C_PAL.gold],
    [44, -26, C_PAL.red],
    [-46, -24, C_PAL.gold],
    [4, -26, C_PAL.red],
  ];

  function svgTree(twinkle = false) {
    const ornaments = TREE_ORNAMENTS.map(
      ([cx, cy, fill], i) =>
        `<circle${twinkle ? ` class="a-twinkle" style="animation-delay:${(i % 5) * 0.25}s"` : ''} cx="${cx}" cy="${cy}" r="6" fill="${fill}" stroke="none"/>`
    ).join('');
    return `<g>
      <rect x="-9" y="-16" width="18" height="18" fill="${C_PAL.brown}" stroke="none"/>
      <path d="M0,-156 L-36,-106 L-22,-106 L-54,-62 L-36,-62 L-70,-14 L70,-14 L36,-62 L54,-62 L22,-106 L36,-106Z" fill="${C_PAL.green}" stroke="none"/>
      <path d="M-26,-98 Q0,-84 26,-98 M-42,-54 Q0,-36 42,-54" fill="none" stroke="${C_PAL.cream}" stroke-width="3"/>
      ${ornaments}
      <g transform="translate(0 -160)">${svgStar(17)}</g>
    </g>`;
  }

  function svgGift({ box = C_PAL.cream, ribbon = C_PAL.red, dots = false } = {}) {
    const dotSvg = dots
      ? [[-19, -32], [-17, -12], [18, -30], [19, -10]]
          .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="3.5" fill="${ribbon}"/>`)
          .join('')
      : '';
    return `<g>
      <rect x="-30" y="-46" width="60" height="46" fill="${box}" stroke="none"/>
      ${dotSvg}
      <rect x="-34" y="-58" width="68" height="14" rx="3" fill="${box}" stroke="${ribbon}" stroke-width="1.5"/>
      <rect x="-6" y="-58" width="12" height="58" fill="${ribbon}" stroke="none"/>
      <path d="M0,-58 Q-26,-84 -24,-62 Q-22,-54 0,-58 Q22,-54 24,-62 Q26,-84 0,-58Z" fill="${ribbon}" stroke="none"/>
    </g>`;
  }

  function svgHolly() {
    return `<g>
      <path d="M0,0 Q-10,-14 -22,-10 Q-22,-22 -34,-24 Q-28,-36 -40,-42 Q-22,-44 -16,-34 Q-8,-40 0,-30 Q4,-14 0,0Z" fill="${C_PAL.green}" stroke="none"/>
      <path d="M0,0 Q10,-14 22,-10 Q22,-22 34,-24 Q28,-36 40,-42 Q22,-44 16,-34 Q8,-40 0,-30 Q-4,-14 0,0Z" fill="${C_PAL.greenDark}" stroke="none"/>
      <circle cx="-7" cy="2" r="7" fill="${C_PAL.red}" stroke="none"/>
      <circle cx="7" cy="3" r="7" fill="${C_PAL.red}" stroke="none"/>
      <circle cx="0" cy="-8" r="7" fill="${C_PAL.red}" stroke="none"/>
    </g>`;
  }

  function svgOrnament({ fill = C_PAL.red, string = 50 } = {}) {
    return `<g>
      <line x1="0" y1="0" x2="0" y2="${string}" ${inkStroke(2)}/>
      <rect x="-6" y="${string - 2}" width="12" height="8" rx="2" fill="${C_PAL.gold}" stroke="none"/>
      <circle cx="0" cy="${string + 28}" r="22" fill="${fill}" stroke="none"/>
      <path d="M-18,${string + 24} L-9,${string + 32} L0,${string + 24} L9,${string + 32} L18,${string + 24}" fill="none" stroke="${C_PAL.white}" stroke-width="3" stroke-linejoin="round"/>
    </g>`;
  }

  function svgSnowman() {
    return `<g>
      <path d="M-58,-58 L-92,-84 M-80,-74 L-84,-92 M-78,-74 L-96,-70" fill="none" ${inkStroke(5, C_PAL.brown)}/>
      <path d="M58,-58 L92,-84 M80,-74 L84,-92 M78,-74 L96,-70" fill="none" ${inkStroke(5, C_PAL.brown)}/>
      <path d="M-66,0 Q-76,-86 0,-88 Q76,-86 66,0Z" fill="${C_PAL.white}" stroke="none"/>
      <circle cx="0" cy="-118" r="42" fill="${C_PAL.white}" stroke="none"/>
      <path d="M-40,-92 Q0,-70 40,-92 L42,-76 Q0,-52 -42,-76Z" fill="${C_PAL.green}" stroke="none"/>
      <path d="M-30,-76 L-38,-28 L-16,-26 L-12,-70Z" fill="${C_PAL.green}" stroke="none"/>
      <path d="M-34,-44 L-16,-42" stroke="${C_PAL.red}" stroke-width="4"/>
      <path d="M-44,-146 Q-52,-196 2,-196 Q34,-196 40,-160Z" fill="${C_PAL.red}" stroke="none"/>
      <path d="M-50,-140 Q-4,-168 46,-154 L44,-138 Q-2,-150 -46,-124Z" fill="${C_PAL.shade}" stroke="none"/>
      <circle cx="-50" cy="-190" r="13" fill="${C_PAL.shade}" stroke="none"/>
      <circle cx="-14" cy="-122" r="4" fill="${C_PAL.ink}"/>
      <circle cx="16" cy="-122" r="4" fill="${C_PAL.ink}"/>
      <path d="M0,-114 L24,-108 L0,-104Z" fill="${C_PAL.orange}" stroke="none"/>
      <path d="M-12,-98 Q2,-88 16,-98" fill="none" ${inkStroke()}/>
      <circle cx="-26" cy="-106" r="7" fill="${C_PAL.pink}" opacity="0.8"/>
      <circle cx="30" cy="-106" r="7" fill="${C_PAL.pink}" opacity="0.8"/>
      <circle cx="10" cy="-46" r="5" fill="${C_PAL.ink}"/>
      <circle cx="12" cy="-22" r="5" fill="${C_PAL.ink}"/>
    </g>`;
  }

  function svgSantaHat() {
    return `<g>
      <path d="M-56,-26 Q-40,-128 30,-120 Q84,-110 78,-30Z" fill="${C_PAL.red}" stroke="none"/>
      <path d="M-74,-32 Q0,-56 86,-34 Q98,-12 82,2 Q0,-14 -70,2 Q-88,-14 -74,-32Z" fill="${C_PAL.white}" stroke="none"/>
      <circle cx="-66" cy="-36" r="17" fill="${C_PAL.white}" stroke="none"/>
    </g>`;
  }

  function svgCookie(r = 20) {
    const chips = [[-0.4, -0.3], [0.35, -0.4], [0.1, 0.15], [-0.45, 0.4], [0.5, 0.35]]
      .map(([dx, dy]) => `<circle cx="${dx * r}" cy="${dy * r}" r="${r * 0.14}" fill="${C_PAL.brown}"/>`)
      .join('');
    return `<g><circle r="${r}" fill="${C_PAL.cookie}" stroke="none"/>${chips}</g>`;
  }

  function svgPancakes() {
    const stack = [-10, -22, -34]
      .map((cy) => `<ellipse cx="0" cy="${cy}" rx="32" ry="9" fill="${C_PAL.cookie}" stroke="${C_PAL.brown}" stroke-width="2"/>`)
      .join('');
    return `<g>
      <ellipse cx="0" cy="-4" rx="46" ry="10" fill="${C_PAL.white}" stroke="none"/>
      ${stack}
      <path d="M-26,-36 Q-22,-22 -14,-30 Q-6,-16 4,-30 Q14,-22 26,-36 Q0,-48 -26,-36Z" fill="${C_PAL.brown}" stroke="none"/>
      <rect x="-8" y="-46" width="16" height="9" rx="2" fill="${C_PAL.yellow}" stroke="none"/>
    </g>`;
  }

  function svgPlate(food = C_PAL.orange) {
    return `<g>
      <ellipse rx="36" ry="11" fill="${C_PAL.white}" stroke="none"/>
      <path d="M-20,-2 Q-18,-24 0,-22 Q20,-24 20,-2Z" fill="${food}" stroke="none"/>
      <circle cx="-7" cy="-12" r="3" fill="${C_PAL.green}"/>
      <circle cx="8" cy="-10" r="3" fill="${C_PAL.red}"/>
    </g>`;
  }

  function svgBalloon(fill = C_PAL.red) {
    return `<g>
      <path d="M0,0 Q-10,-30 0,-60" fill="none" ${inkStroke(2)}/>
      <ellipse cx="0" cy="-92" rx="26" ry="32" fill="${fill}" stroke="none"/>
      <path d="M-5,-60 L5,-60 L0,-66Z" fill="${fill}" stroke="none"/>
      <path d="M-12,-108 Q-8,-116 0,-116" fill="none" stroke="${C_PAL.white}" stroke-width="4" stroke-linecap="round"/>
    </g>`;
  }

  const DICE_PIPS = {
    3: [[-9, -9], [0, 0], [9, 9]],
    5: [[-9, -9], [9, -9], [0, 0], [-9, 9], [9, 9]],
  };

  function svgDie(n = 5, fill = C_PAL.white) {
    const pips = (DICE_PIPS[n] || [])
      .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="3.8" fill="${C_PAL.ink}"/>`)
      .join('');
    return `<g><rect x="-20" y="-20" width="40" height="40" rx="8" fill="${fill}" stroke="none"/>${pips}</g>`;
  }

  function svgBackpack() {
    return `<g>
      <path d="M-14,-58 Q0,-78 14,-58" fill="none" ${inkStroke(5)}/>
      <rect x="-30" y="-62" width="60" height="62" rx="16" fill="${C_PAL.red}" stroke="none"/>
      <rect x="-18" y="-30" width="36" height="22" rx="6" fill="${C_PAL.gold}" stroke="none"/>
      <line x1="-30" y1="-42" x2="30" y2="-42" ${inkStroke(2.5)}/>
    </g>`;
  }

  function svgBed(sleeper) {
    return `<g>
      <rect x="-96" y="-70" width="16" height="70" rx="5" fill="${C_PAL.wood}" stroke="none"/>
      <rect x="80" y="-44" width="16" height="44" rx="5" fill="${C_PAL.wood}" stroke="none"/>
      <rect x="-84" y="-34" width="168" height="22" fill="${C_PAL.wood}" stroke="none"/>
      <rect x="-78" y="-56" width="54" height="24" rx="10" fill="${C_PAL.sky}" stroke="none"/>
      <g transform="translate(-48 -58) rotate(-8)">${svgHead(sleeper, true)}</g>
      <path d="M-28,-34 Q-30,-66 0,-62 L70,-58 Q84,-56 82,-34Z" fill="${C_PAL.red}" stroke="none"/>
      <g transform="translate(30 -46)">${svgStar(9, C_PAL.white)}</g>
    </g>`;
  }

  function svgTeddyBear() {
    return `<g>
      <circle cx="-16" cy="-62" r="8" fill="${C_PAL.wood}" stroke="none"/>
      <circle cx="16" cy="-62" r="8" fill="${C_PAL.wood}" stroke="none"/>
      <ellipse cx="0" cy="-20" rx="22" ry="22" fill="${C_PAL.wood}" stroke="none"/>
      <circle cx="0" cy="-50" r="18" fill="${C_PAL.wood}" stroke="none"/>
      <ellipse cx="0" cy="-45" rx="8" ry="6" fill="${C_PAL.cream}" stroke="none"/>
      <circle cx="-7" cy="-54" r="2.5" fill="${C_PAL.ink}"/>
      <circle cx="7" cy="-54" r="2.5" fill="${C_PAL.ink}"/>
      <ellipse cx="0" cy="-18" rx="10" ry="11" fill="${C_PAL.cream}"/>
    </g>`;
  }

  function svgPlumBlossom(r = 16, fill = C_PAL.pink) {
    const petals = [0, 72, 144, 216, 288]
      .map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const cx = (Math.cos(rad) * r * 0.56).toFixed(1);
        const cy = (Math.sin(rad) * r * 0.56).toFixed(1);
        return `<circle cx="${cx}" cy="${cy}" r="${(r * 0.44).toFixed(1)}" fill="${fill}" stroke="none"/>`;
      })
      .join('');
    return `<g>${petals}<circle r="${(r * 0.28).toFixed(1)}" fill="${C_PAL.gold}" stroke="none"/></g>`;
  }

  function svgKagamimochi() {
    return `<g>
      <rect x="-34" y="-18" width="68" height="18" rx="4" fill="${C_PAL.wood}" stroke="none"/>
      <rect x="-42" y="-30" width="84" height="14" rx="4" fill="${C_PAL.wood}" stroke="none"/>
      <rect x="-12" y="-12" width="24" height="8" rx="4" fill="${C_PAL.brown}" stroke="none"/>
      <path d="M-36,-30 L0,-20 L36,-30 L32,-34 L-32,-34Z" fill="${C_PAL.red}" stroke="none"/>
      <path d="M-28,-30 L-16,-14 L-6,-30 M6,-30 L16,-14 L28,-30" fill="${C_PAL.white}" stroke="none"/>
      <ellipse cx="0" cy="-48" rx="34" ry="18" fill="${C_PAL.white}" stroke="${C_PAL.shade}" stroke-width="2"/>
      <ellipse cx="0" cy="-70" rx="24" ry="14" fill="${C_PAL.white}" stroke="${C_PAL.shade}" stroke-width="2"/>
      <circle cx="0" cy="-90" r="13" fill="${C_PAL.orange}" stroke="none"/>
      <ellipse cx="9" cy="-102" rx="8" ry="4" transform="rotate(-25 9 -102)" fill="${C_PAL.green}" stroke="none"/>
      <line x1="0" y1="-102" x2="0" y2="-107" ${inkStroke(2.5, C_PAL.brown)}/>
    </g>`;
  }

  function svgKadomatsu() {
    return `<g>
      <rect x="-28" y="-116" width="18" height="72" rx="4" fill="${C_PAL.green}" stroke="none"/>
      <ellipse cx="-19" cy="-116" rx="9" ry="5" fill="${C_PAL.cream}" stroke="${C_PAL.greenDark}" stroke-width="2"/>
      <rect x="-9" y="-138" width="18" height="94" rx="4" fill="${C_PAL.green}" stroke="none"/>
      <ellipse cx="0" cy="-138" rx="9" ry="5" fill="${C_PAL.cream}" stroke="${C_PAL.greenDark}" stroke-width="2"/>
      <rect x="10" y="-110" width="18" height="66" rx="4" fill="${C_PAL.green}" stroke="none"/>
      <ellipse cx="19" cy="-110" rx="9" ry="5" fill="${C_PAL.cream}" stroke="${C_PAL.greenDark}" stroke-width="2"/>
      <path d="M-40,-56 L-28,-74 L-18,-56 M18,-56 L28,-74 L40,-56 M-12,-58 L0,-78 L12,-58" fill="${C_PAL.greenDark}" stroke="none"/>
      <rect x="-34" y="-56" width="68" height="56" rx="10" fill="${C_PAL.wood}" stroke="none"/>
      <line x1="-34" y1="-40" x2="34" y2="-40" stroke="${C_PAL.red}" stroke-width="5"/>
      <line x1="-34" y1="-24" x2="34" y2="-24" stroke="${C_PAL.gold}" stroke-width="4"/>
      <g transform="translate(-14 -48)">${svgPlumBlossom(11, C_PAL.pink)}</g>
      <g transform="translate(16 -46)">${svgPlumBlossom(10, C_PAL.white)}</g>
    </g>`;
  }

  function svgDaruma() {
    return `<g>
      <ellipse cx="0" cy="-36" rx="34" ry="36" fill="${C_PAL.red}" stroke="none"/>
      <ellipse cx="0" cy="-46" rx="22" ry="15" fill="${C_PAL.cream}" stroke="none"/>
      <circle cx="-8" cy="-46" r="4" fill="${C_PAL.ink}"/>
      <circle cx="8" cy="-46" r="4" fill="${C_PAL.ink}"/>
      <path d="M-15,-54 Q-8,-58 -3,-53 M3,-53 Q8,-58 15,-54" fill="none" ${inkStroke(2.5)}/>
      <path d="M-7,-37 Q0,-32 7,-37" fill="none" ${inkStroke(2)}/>
      <path d="M-18,-18 Q0,-12 18,-18 M-14,-10 Q0,-5 14,-10" fill="none" stroke="${C_PAL.gold}" stroke-width="3.5" stroke-linecap="round"/>
    </g>`;
  }

  function svgFujiSun() {
    return `<g>
      <circle cx="0" cy="-76" r="24" fill="${C_PAL.red}" stroke="none"/>
      <path d="M-86,0 L-22,-74 L22,-74 L86,0Z" fill="${C_PAL.blue}" stroke="none"/>
      <path d="M-22,-74 L22,-74 L38,-54 L22,-60 L10,-48 L0,-58 L-10,-48 L-22,-60 L-38,-54Z" fill="${C_PAL.white}" stroke="none"/>
    </g>`;
  }

  function svgMapleLeaf(fill = C_PAL.red) {
    return `<path d="M0,-18 L4,-8 L13,-10 L9,-1 L17,2 L9,7 L11,11 L2,9 L2,17 L-2,17 L-2,9 L-11,11 L-9,7 L-17,2 L-9,-1 L-13,-10 L-4,-8Z" fill="${fill}" stroke="none"/>`;
  }

  function svgPhoneIcon() {
    return `<g>
      <rect x="-24" y="-66" width="48" height="66" rx="11" fill="${C_PAL.blue}" stroke="none"/>
      <rect x="-18" y="-56" width="36" height="44" rx="5" fill="${C_PAL.white}" stroke="none"/>
      <circle cx="0" cy="-6" r="3" fill="${C_PAL.white}"/>
      <g transform="translate(0 -34) scale(0.88)">${svgMapleLeaf(C_PAL.red)}</g>
      <path d="M28,-54 Q36,-46 28,-38" fill="none" stroke="${C_PAL.gold}" stroke-width="4" stroke-linecap="round"/>
      <path d="M34,-60 Q45,-46 34,-32" fill="none" stroke="${C_PAL.gold}" stroke-width="4" stroke-linecap="round"/>
    </g>`;
  }

  function svgJpSchoolBadge() {
    return `<g>
      <rect x="-36" y="-58" width="72" height="54" rx="9" fill="${C_PAL.greenDark}" stroke="${C_PAL.wood}" stroke-width="5"/>
      <circle cx="22" cy="-46" r="6" fill="${C_PAL.red}" stroke="none"/>
      <text x="-4" y="-19" text-anchor="middle" font-size="32" font-weight="700" fill="${C_PAL.white}" style="font-family:var(--font-display)">あ</text>
    </g>`;
  }

  function svgAbcBadge() {
    return `<g>
      <rect x="-38" y="-54" width="76" height="52" rx="10" fill="${C_PAL.blue}" stroke="none"/>
      <rect x="-32" y="-48" width="64" height="40" rx="6" fill="${C_PAL.cream}" stroke="none"/>
      <text x="0" y="-19" text-anchor="middle" font-size="24" font-weight="700" fill="${C_PAL.red}" style="font-family:var(--font-display);letter-spacing:1px">ABC</text>
    </g>`;
  }

  function svgNewYearLantern({ fill = C_PAL.red, string = 44 } = {}) {
    return `<g>
      <line x1="0" y1="0" x2="0" y2="${string}" ${inkStroke(2)}/>
      <rect x="-9" y="${string - 2}" width="18" height="7" rx="2" fill="${C_PAL.gold}" stroke="none"/>
      <ellipse cx="0" cy="${string + 24}" rx="20" ry="24" fill="${fill}" stroke="none"/>
      <path d="M-19,${string + 16} Q0,${string + 22} 19,${string + 16} M-19,${string + 32} Q0,${string + 38} 19,${string + 32}" fill="none" stroke="${C_PAL.gold}" stroke-width="2.5"/>
      <rect x="-8" y="${string + 45}" width="16" height="6" rx="2" fill="${C_PAL.gold}" stroke="none"/>
      <line x1="0" y1="${string + 51}" x2="0" y2="${string + 64}" stroke="${C_PAL.gold}" stroke-width="3" stroke-linecap="round"/>
    </g>`;
  }

  /* ------------------------------------------------------------------------
     Scene Backdrops & Animated Story Scenes
     ------------------------------------------------------------------------ */

  function bgDay(ground = C_PAL.snow) {
    return `
      <rect width="${SCENE_W}" height="${SCENE_H}" fill="${C_PAL.sky}"/>
      ${placeGroup({ x: 700, y: 88, anim: 'a-rise' }, svgSun())}
      ${placeGroup({ x: 150, y: 92, anim: 'a-bob' }, svgCloud())}
      ${placeGroup({ x: 400, y: 58, s: 0.7, anim: 'a-bob', delay: -1.2 }, svgCloud())}
      <path d="M-10,392 Q200,368 400,388 T810,380 L810,510 L-10,510Z" fill="${ground}" stroke="none"/>
    `;
  }

  const NIGHT_STARS = [
    [60, 60], [150, 140], [250, 50], [350, 110], [470, 50],
    [570, 130], [760, 190], [70, 230], [540, 40],
  ];

  function bgNight() {
    const stars = NIGHT_STARS.map(([x, y], i) =>
      placeGroup({ x, y, anim: 'a-twinkle', delay: (i % 4) * 0.35 }, svgSparkle(i % 2 ? 9 : 12, C_PAL.yellow))
    ).join('');
    return `
      <rect width="${SCENE_W}" height="${SCENE_H}" fill="${C_PAL.night}"/>
      ${stars}
      ${placeGroup({ x: 700, y: 86, anim: 'a-bob' }, svgSleepyMoon())}
      <path d="M-10,392 Q200,368 400,388 T810,380 L810,510 L-10,510Z" fill="${C_PAL.snowNight}" stroke="none"/>
    `;
  }

  function bgRoom(wall, windowX) {
    const winSvg =
      windowX !== undefined
        ? `<g transform="translate(${windowX} 70)">
             <rect width="150" height="120" rx="8" fill="${C_PAL.sky}" stroke="none"/>
             <circle cx="108" cy="42" r="22" fill="${C_PAL.yellow}" stroke="none"/>
             <line x1="75" y1="0" x2="75" y2="120" ${inkStroke()}/>
             <line x1="0" y1="60" x2="150" y2="60" ${inkStroke()}/>
           </g>`
        : '';
    return `
      <rect width="${SCENE_W}" height="${SCENE_H}" fill="${wall}"/>
      ${winSvg}
      <rect x="-10" y="424" width="820" height="90" fill="${C_PAL.wood}" stroke="none"/>
    `;
  }

  function svgTable({ x1 = 60, x2 = 740, cloth = C_PAL.white } = {}) {
    return `
      <rect x="${x1}" y="422" width="${x2 - x1}" height="90" fill="${cloth}" stroke="none"/>
      <rect x="${x1 - 12}" y="408" width="${x2 - x1 + 24}" height="16" rx="6" fill="${C_PAL.wood}" stroke="none"/>
    `;
  }

  function svgSteam(x, y, delay = 0) {
    return placeGroup(
      { x, y, anim: 'a-float', delay },
      `<path d="M0,0 Q-8,-10 0,-20 Q8,-30 0,-40" fill="none" stroke="${C_PAL.white}" stroke-width="5" stroke-linecap="round"/>`
    );
  }

  function sceneWake(place) {
    return `
      ${bgDay(place === 'home' ? C_PAL.grass : C_PAL.snow)}
      ${placeGroup({ x: 540, y: 398, s: place === 'hotel' ? 0.95 : 1.25 }, svgPlaceBuilding(place))}
      ${svgActor({ who: 'dad', x: 110, y: 446, wave: true })}
      ${svgActor({ who: 'mom', x: 205, y: 446 })}
      ${svgActor({ who: 'len', x: 300, y: 452, cheer: true, bounce: true })}
    `;
  }

  function sceneSleep(place) {
    const zzz = [
      [628, 250, 30, 0],
      [656, 215, 38, 0.8],
      [690, 175, 46, 1.6],
    ]
      .map(([x, y, size, delay]) =>
        placeGroup(
          { x, y, anim: 'a-float', delay },
          `<text font-size="${size}" fill="${C_PAL.white}" style="font-family:var(--font-display)">Z</text>`
        )
      )
      .join('');
    return `
      ${bgNight()}
      ${placeGroup({ x: 500, y: 400, s: place === 'hotel' ? 1 : 1.3 }, svgPlaceBuilding(place, true))}
      ${zzz}
      <circle cx="318" cy="318" r="9" fill="${C_PAL.cream}" stroke="none"/>
      <circle cx="296" cy="326" r="13" fill="${C_PAL.cream}" stroke="none"/>
      <circle cx="160" cy="330" r="122" fill="${C_PAL.cream}" stroke="none"/>
      ${placeGroup({ x: 160, y: 388, s: 1.08, anim: 'a-bob' }, svgBed(CHARACTERS.len))}
    `;
  }

  function sceneSchool() {
    return `
      ${bgDay(C_PAL.grass)}
      ${placeGroup({ x: 555, y: 398, s: 1.2 }, svgSchool())}
      ${svgActor({ who: 'mom', x: 95, y: 446, wave: true })}
      ${svgActor({ who: 'kidA', x: 385, y: 452, wave: true })}
      ${svgActor({ who: 'kidB', x: 455, y: 452, cheer: true, bounce: true, delay: 0.3 })}
      ${placeGroup({ anim: 'a-enter-left' }, svgActor({ who: 'len', x: 245, y: 452, backpack: true, bounce: true }))}
    `;
  }

  function scenePlane(home) {
    const clouds = [
      [110, 1, -1],
      [300, 0.7, -3.4],
      [200, 1.2, -5.6],
    ]
      .map(([y, s, delay]) => placeGroup({ x: home ? SCENE_W : 0, y, s, flip: home, anim: 'a-drift-fast', delay }, svgCloud()))
      .join('');

    const ground = home
      ? `
        <rect x="-10" y="448" width="820" height="70" fill="${C_PAL.blue}" stroke="none"/>
        <path d="M-10,470 Q80,400 190,452 L190,510 L-10,510Z" fill="${C_PAL.grass}" stroke="none"/>
        <path d="M610,452 Q720,400 810,460 L810,510 L610,510Z" fill="${C_PAL.grass}" stroke="none"/>
        <path d="M150,424 Q215,426 281,330 Q400,470 519,330 Q585,426 650,424" fill="none" stroke="${C_PAL.red}" stroke-width="6"/>
        ${[270, 508]
          .map(
            (tx) => `<g>
              <rect x="${tx}" y="318" width="22" height="150" fill="${C_PAL.red}" stroke="none"/>
              <rect x="${tx - 5}" y="346" width="32" height="8" fill="${C_PAL.red}" stroke="none"/>
            </g>`
          )
          .join('')}
        <rect x="150" y="420" width="500" height="12" rx="3" fill="${C_PAL.red}" stroke="none"/>
      `
      : `
        <path d="M-10,470 L120,340 L215,430 L330,312 L470,446 L570,366 L690,452 L810,390 L810,510 L-10,510Z" fill="${C_PAL.gray}" stroke="none"/>
        <path d="M120,340 L92,368 L110,364 L122,378 L136,362 L152,370Z" fill="${C_PAL.white}" stroke="none"/>
        <path d="M330,312 L300,343 L318,338 L332,354 L348,336 L364,347Z" fill="${C_PAL.white}" stroke="none"/>
        <path d="M570,366 L548,384 L562,381 L572,392 L584,380 L596,387Z" fill="${C_PAL.white}" stroke="none"/>
        <path d="M-10,470 Q200,440 400,468 T810,456 L810,510 L-10,510Z" fill="${C_PAL.snow}" stroke="none"/>
      `;

    return `
      <rect width="${SCENE_W}" height="${SCENE_H}" fill="${C_PAL.sky}"/>
      ${placeGroup({ x: home ? 110 : 690, y: 84 }, svgSun())}
      ${clouds}
      ${ground}
      ${placeGroup({ x: 400, y: 220, s: 1.3, flip: home, anim: 'a-enter-left' }, `<g class="a-bob">${svgPlane(CHARACTERS.len)}</g>`)}
    `;
  }

  function sceneVisitGrandparents() {
    const hearts = [
      [320, 300, 0],
      [352, 270, 0.9],
      [300, 250, 1.7],
    ]
      .map(([x, y, delay]) => placeGroup({ x, y, anim: 'a-float', delay }, svgHeart()))
      .join('');
    return `
      ${bgDay()}
      ${placeGroup({ x: 610, y: 398, s: 1.25 }, svgPlaceBuilding('grandparents'))}
      ${svgActor({ who: 'grandma', x: 405, y: 446, cheer: true })}
      ${svgActor({ who: 'grandpa', x: 480, y: 446, wave: true })}
      ${placeGroup(
        { anim: 'a-enter-left' },
        svgActor({ who: 'dad', x: 80, y: 446 }) +
          svgActor({ who: 'mom', x: 165, y: 446, wave: true }) +
          svgActor({ who: 'len', x: 255, y: 452, cheer: true, bounce: true })
      )}
      ${hearts}
    `;
  }

  function sceneDinner() {
    const lamps = [200, 400, 600]
      .map(
        (lx) => `<g>
          <line x1="${lx}" y1="0" x2="${lx}" y2="70" ${inkStroke()}/>
          <path d="M${lx - 34},104 Q${lx},40 ${lx + 34},104Z" fill="${C_PAL.gold}" stroke="none"/>
          <circle class="a-glow" cx="${lx}" cy="108" r="10" fill="${C_PAL.yellow}" stroke="none"/>
        </g>`
      )
      .join('');
    const foods = [C_PAL.orange, C_PAL.gold, C_PAL.cookie, C_PAL.green, C_PAL.orange];
    const plates = [150, 275, 400, 525, 650]
      .map((px, i) => `<g>${placeGroup({ x: px, y: 412, s: 1.2 }, svgPlate(foods[i]))}</g>`)
      .join('');
    return `
      ${bgRoom(C_PAL.lavender)}
      ${lamps}
      ${svgActor({ who: 'grandpa', x: 150, y: 452, s: 1.8 })}
      ${svgActor({ who: 'grandma', x: 275, y: 452, s: 1.8 })}
      ${svgActor({ who: 'len', x: 400, y: 426, s: 1.8, cheer: true, bounce: true })}
      ${svgActor({ who: 'mom', x: 525, y: 452, s: 1.8 })}
      ${svgActor({ who: 'dad', x: 650, y: 452, s: 1.8, wave: true })}
      ${svgTable({ cloth: C_PAL.red })}
      ${plates}
      ${svgSteam(212, 392)}
      ${svgSteam(462, 392, 1.2)}
      ${svgSteam(588, 392, 0.6)}
    `;
  }

  function sceneCookies() {
    const knobs = [-56, -20, 20, 56]
      .map((kx) => `<circle cx="${kx}" cy="-183" r="8" fill="${C_PAL.red}" stroke="none"/>`)
      .join('');
    const ovenCookies = [-32, 0, 32]
      .map((cx) => `<g transform="translate(${cx} -96)">${svgCookie(13)}</g>`)
      .join('');
    const trayCookies = [354, 388, 422, 456, 490]
      .map((cx, i) => placeGroup({ x: cx, y: 390, anim: 'a-pop', delay: 0.5 + i * 0.35 }, svgCookie(16)))
      .join('');
    return `
      ${bgRoom(C_PAL.pink, 300)}
      <g transform="translate(650 424)">
        <rect x="-90" y="-200" width="180" height="200" rx="8" fill="${C_PAL.gray}" stroke="none"/>
        <rect x="-90" y="-200" width="180" height="34" rx="8" fill="${C_PAL.white}" stroke="none"/>
        ${knobs}
        <rect x="-66" y="-146" width="132" height="96" rx="8" fill="${C_PAL.brown}" stroke="none"/>
        <rect class="a-glow" x="-58" y="-138" width="116" height="80" rx="6" fill="${C_PAL.orange}"/>
        <rect x="-50" y="-84" width="100" height="6" rx="3" fill="${C_PAL.gray}" stroke="none"/>
        ${ovenCookies}
        <rect x="-50" y="-42" width="100" height="8" rx="4" fill="${C_PAL.white}" stroke="none"/>
      </g>
      ${svgActor({ who: 'lynne', x: 120, y: 452, s: 1.8, hat: 'chef', wave: true })}
      ${svgActor({ who: 'len', x: 262, y: 426, s: 1.8, hat: 'chef', cheer: true, bounce: true })}
      ${svgTable({ x1: 30, x2: 520, cloth: C_PAL.teal })}
      <rect x="332" y="396" width="180" height="13" rx="5" fill="${C_PAL.gray}" stroke="none"/>
      ${trayCookies}
      ${placeGroup({ x: 400, y: 346, anim: 'a-float', delay: 2.4 }, svgHeart())}
      ${placeGroup({ x: 470, y: 340, anim: 'a-float', delay: 3.2 }, svgSparkle())}
    `;
  }

  function sceneChristmas() {
    const berries = [100, 300, 500, 700]
      .map((cx) => `<circle cx="${cx}" cy="52" r="8" fill="${C_PAL.red}" stroke="none"/>`)
      .join('');
    const sparkles = [[250, 110], [420, 90], [560, 130], [700, 100]]
      .map(([x, y], i) => placeGroup({ x, y, anim: 'a-twinkle', delay: i * 0.3 }, svgSparkle(13)))
      .join('');
    const backRow = [
      { who: 'grandpa', x: 305 },
      { who: 'dad', x: 418 },
      { who: 'uncle', x: 535, wave: true },
      { who: 'connor', x: 635, wave: true },
      { who: 'devin', x: 735, cheer: true },
    ]
      .map((p) => svgActor({ ...p, y: 450, s: 1.32 }))
      .join('');
    return `
      ${bgRoom(C_PAL.cream)}
      <path d="M0,28 Q100,70 200,28 T400,28 T600,28 T800,28" fill="none" stroke="${C_PAL.green}" stroke-width="12" stroke-linecap="round"/>
      ${berries}
      ${sparkles}
      ${placeGroup({ x: 120, y: 446, s: 1.95 }, svgTree(true))}
      ${backRow}
      ${svgActor({ who: 'grandma', x: 295, y: 486, s: 1.24, wave: true })}
      ${svgActor({ who: 'mom', x: 462, y: 486, s: 1.24, wave: true })}
      ${svgActor({ who: 'lynne', x: 550, y: 486, s: 1.24 })}
      ${svgActor({ who: 'megan', x: 640, y: 486, s: 1.24, wave: true })}
      ${svgActor({ who: 'faith', x: 730, y: 486, s: 1.24, cheer: true, delay: 0.25 })}
      ${svgActor({ who: 'len', x: 380, y: 488, s: 1.22, hat: 'santa', cheer: true, bounce: true })}
      ${placeGroup({ x: 58, y: 486, s: 1.1, anim: 'a-pop', delay: 0.4 }, svgGift({ box: C_PAL.green, ribbon: C_PAL.gold }))}
      ${placeGroup({ x: 192, y: 490, s: 1.18, anim: 'a-pop', delay: 0.8 }, svgGift({ dots: true }))}
      ${placeGroup({ x: 245, y: 492, s: 0.78, anim: 'a-pop', delay: 1.2 }, svgGift({ box: C_PAL.red, ribbon: C_PAL.white }))}
    `;
  }

  function sceneBreakfast() {
    return `
      ${bgRoom(C_PAL.yellow, 70)}
      ${svgActor({ who: 'nana', x: 270, y: 452, s: 1.8, wave: true })}
      ${svgActor({ who: 'len', x: 445, y: 426, s: 1.8, cheer: true, bounce: true })}
      ${svgActor({ who: 'mom', x: 625, y: 452, s: 1.8 })}
      ${svgTable({ cloth: C_PAL.sky })}
      ${placeGroup({ x: 358, y: 414, s: 1.2 }, svgPancakes())}
      ${placeGroup({ x: 533, y: 414, s: 1.2 }, svgPancakes())}
      ${placeGroup({ x: 173, y: 414, s: 1.2 }, svgPancakes())}
      ${svgSteam(358, 352)}
      ${svgSteam(533, 352, 1)}
      ${svgSteam(173, 352, 1.8)}
    `;
  }

  function sceneLights() {
    const bulbColors = [C_PAL.red, C_PAL.gold, C_PAL.green, C_PAL.blue, C_PAL.pink];
    const bulbs = [40, 120, 200, 280, 360, 440, 520, 600, 680, 760]
      .map((bx, i) => {
        const by = 150 + 40 * Math.sin((bx / 400) * Math.PI) + 8;
        return `<circle class="a-twinkle" style="animation-delay:${(i % 5) * 0.28}s" cx="${bx}" cy="${by}" r="11" fill="${bulbColors[i % 5]}" stroke="none"/>`;
      })
      .join('');
    const sparkles = [[250, 250], [560, 240], [300, 330], [520, 320], [60, 320], [745, 300]]
      .map(([x, y], i) => placeGroup({ x, y, anim: 'a-twinkle', delay: i * 0.22 }, svgSparkle(15)))
      .join('');
    return `
      ${bgNight()}
      <path d="M0,150 Q200,230 400,150 T800,150" fill="none" stroke="${C_PAL.snowNight}" stroke-width="3"/>
      ${bulbs}
      ${placeGroup({ x: 130, y: 430, s: 1.5 }, svgTree(true))}
      ${placeGroup({ x: 670, y: 430, s: 1.5 }, svgTree(true))}
      ${placeGroup({ x: 400, y: 420, s: 1.85 }, svgTree(true))}
      ${sparkles}
      ${svgActor({ who: 'dad', x: 285, y: 486, s: 1.35 })}
      ${svgActor({ who: 'mom', x: 515, y: 486, s: 1.35, wave: true })}
      ${svgActor({ who: 'len', x: 400, y: 490, s: 1.45, cheer: true, bounce: true })}
    `;
  }

  function sceneParty() {
    const flagColors = [C_PAL.red, C_PAL.gold, C_PAL.green, C_PAL.purple];
    const flags = [60, 150, 240, 330, 420, 510, 600, 690]
      .map((fx, i) => {
        const fy = 20 + 70 * (1 - ((fx + 25 - 400) / 400) ** 2) * 0.5;
        return `<path d="M${fx},${fy} L${fx + 50},${fy} L${fx + 25},${fy + 46}Z" fill="${flagColors[i % 4]}" stroke="none"/>`;
      })
      .join('');
    const confettiColors = [C_PAL.red, C_PAL.gold, C_PAL.green, C_PAL.purple, C_PAL.pink];
    const confetti = [40, 110, 190, 260, 330, 410, 480, 550, 630, 700, 760]
      .map(
        (cx, i) =>
          `<rect class="a-fall" style="animation-delay:${-(i * 0.37)}s;animation-duration:${3.2 + (i % 3) * 0.6}s" x="${cx}" y="0" width="10" height="14" rx="2" fill="${confettiColors[i % 5]}"/>`
      )
      .join('');
    return `
      ${bgRoom(C_PAL.yellow)}
      <path d="M0,20 Q400,90 800,20" fill="none" ${inkStroke()}/>
      ${flags}
      ${placeGroup({ x: 70, y: 380, anim: 'a-bob' }, svgBalloon())}
      ${placeGroup({ x: 130, y: 340, anim: 'a-bob', delay: -0.8 }, svgBalloon(C_PAL.blue))}
      ${placeGroup({ x: 735, y: 370, anim: 'a-bob', delay: -1.4 }, svgBalloon(C_PAL.gold))}
      ${placeGroup({ x: 675, y: 330, anim: 'a-bob', delay: -0.4 }, svgBalloon(C_PAL.green))}
      ${svgActor({ who: 'dad', x: 205, y: 462 })}
      ${svgActor({ who: 'mom', x: 295, y: 462, wave: true })}
      ${svgActor({ who: 'friendA', x: 505, y: 462, wave: true })}
      ${svgActor({ who: 'friendB', x: 595, y: 462, cheer: true })}
      ${svgActor({ who: 'friendC', x: 685, y: 462 })}
      ${svgActor({ who: 'len', x: 400, y: 470, s: 1.6, hat: 'party', cheer: true, bounce: true })}
      ${confetti}
    `;
  }

  function sceneTrain() {
    const buildings = [
      [20, 110, 210, C_PAL.gray],
      [140, 90, 150, C_PAL.lavender],
      [240, 120, 250, C_PAL.blue],
      [370, 100, 180, C_PAL.gray],
      [480, 110, 230, C_PAL.teal],
      [600, 90, 160, C_PAL.lavender],
      [700, 110, 200, C_PAL.gray],
    ]
      .map(([bx, bw, bh, fill]) => {
        const rows = Math.floor(bh / 44);
        let wins = '';
        for (let r = 0; r < rows; r++) {
          for (const col of [0, 1]) {
            wins += `<rect x="${bx + 16 + col * (bw - 54)}" y="${392 - bh + 16 + r * 40}" width="22" height="22" rx="2" fill="${C_PAL.cream}" stroke="none"/>`;
          }
        }
        return `<g><rect x="${bx}" y="${392 - bh}" width="${bw}" height="${bh}" fill="${fill}" stroke="none"/>${wins}</g>`;
      })
      .join('');

    const ties = Array.from({ length: 17 }, (_, i) =>
      `<rect x="${i * 50 - 6}" y="456" width="16" height="18" fill="${C_PAL.brown}" stroke="none"/>`
    ).join('');

    const smoke = [0, 0.8, 1.6]
      .map((d) => placeGroup({ x: 131, y: -140, anim: 'a-float', delay: d + 2 }, `<circle r="16" fill="${C_PAL.white}" stroke="none"/>`))
      .join('');

    return `
      ${bgDay()}
      ${buildings}
      <path d="M-10,392 Q200,380 400,390 T810,386 L810,510 L-10,510Z" fill="${C_PAL.snow}" stroke="none"/>
      ${ties}
      <rect x="-10" y="456" width="820" height="7" fill="${C_PAL.gray}" stroke="none"/>
      ${placeGroup({ x: 500, y: 456, s: 0.95, anim: 'a-enter-left' }, svgTrain(CHARACTERS.len) + smoke)}
    `;
  }

  function sceneGames() {
    const tileColors = [C_PAL.red, C_PAL.green, C_PAL.blue, C_PAL.gold, C_PAL.purple];
    const boardTiles = [-70, -42, -14, 14, 42]
      .map((tx, i) => `<rect x="${tx}" y="-9" width="24" height="8" rx="2" fill="${tileColors[i]}"/>`)
      .join('');
    return `
      ${bgRoom(C_PAL.grass)}
      ${svgActor({ who: 'friendA', x: 170, y: 452, s: 1.8, wave: true })}
      ${svgActor({ who: 'len', x: 400, y: 426, s: 1.8, cheer: true, bounce: true })}
      ${svgActor({ who: 'friendC', x: 630, y: 452, s: 1.8 })}
      ${svgTable({ cloth: C_PAL.gold })}
      ${placeGroup({ x: 170, y: 412, s: 1.2 }, svgPlate(C_PAL.gold))}
      ${placeGroup({ x: 630, y: 412, s: 1.2 }, svgPlate(C_PAL.orange))}
      <g transform="translate(400 412) scale(1.2)">
        <rect x="-84" y="-12" width="168" height="14" rx="4" fill="${C_PAL.white}" stroke="none"/>
        ${boardTiles}
      </g>
      ${placeGroup({ x: 285, y: 384, s: 1.2, anim: 'a-bounce' }, svgDie(5))}
      ${placeGroup({ x: 515, y: 384, s: 1.2, anim: 'a-bounce', delay: 0.4 }, svgDie(3, C_PAL.pink))}
    `;
  }

  function scenePlay() {
    const blocks = [
      [0, C_PAL.blue],
      [1, C_PAL.gold],
      [2, C_PAL.red],
    ]
      .map(([i, fill]) =>
        placeGroup(
          { x: 500, y: 476 - i * 38, anim: 'a-pop', delay: 0.5 + i * 0.5 },
          `<rect x="-20" y="-38" width="40" height="38" rx="5" fill="${fill}" stroke="none"/>`
        )
      )
      .join('');
    return `
      ${bgRoom(C_PAL.cream, 325)}
      <ellipse cx="400" cy="456" rx="330" ry="36" fill="${C_PAL.pink}" stroke="none"/>
      ${svgActor({ who: 'mom', x: 170, y: 446, wave: true })}
      ${svgActor({ who: 'dad', x: 640, y: 446 })}
      ${svgActor({ who: 'len', x: 390, y: 462, s: 1.6, cheer: true, bounce: true })}
      ${placeGroup({ x: 285, y: 476, s: 0.95 }, svgTeddyBear())}
      ${blocks}
      <circle cx="565" cy="458" r="18" fill="${C_PAL.red}" stroke="none"/>
    `;
  }

  function sceneOshogatsu() {
    const flags = [60, 145, 230, 315, 400, 485, 570, 655]
      .map((fx, i) => {
        const fy = 12 + 34 * (1 - ((fx + 27 - 400) / 400) ** 2);
        const fill = i % 2 === 0 ? C_PAL.red : C_PAL.white;
        return `<path d="M${fx},${fy} L${fx + 54},${fy} L${fx + 27},${fy + 36}Z" fill="${fill}" stroke="${C_PAL.red}" stroke-width="1.5"/>`;
      })
      .join('');
    const blossoms = [
      [140, 126, 16, C_PAL.pink, 0],
      [660, 124, 16, C_PAL.pink, 0.5],
      [220, 180, 13, C_PAL.red, 1.0],
      [585, 176, 13, C_PAL.red, 0.8],
    ]
      .map(([x, y, r, fill, delay]) => placeGroup({ x, y, anim: 'a-twinkle', delay }, svgPlumBlossom(r, fill)))
      .join('');

    return `
      ${bgRoom(C_PAL.cream)}
      <g transform="translate(400 242)">
        <rect x="-78" y="-138" width="156" height="142" rx="4" fill="${C_PAL.gold}" stroke="none"/>
        <rect x="-66" y="-126" width="132" height="118" rx="2" fill="${C_PAL.white}" stroke="none"/>
        <rect x="-86" y="-144" width="172" height="10" rx="5" fill="${C_PAL.brown}" stroke="none"/>
        <rect x="-86" y="0" width="172" height="10" rx="5" fill="${C_PAL.brown}" stroke="none"/>
        ${placeGroup({ x: 0, y: -12, s: 0.72 }, svgFujiSun())}
      </g>
      <path d="M0,12 Q400,80 800,12" fill="none" ${inkStroke()}/>
      ${flags}
      ${blossoms}
      ${placeGroup({ x: 68, y: 424, s: 1.05 }, svgKadomatsu())}
      ${placeGroup({ x: 734, y: 424, s: 1.0, anim: 'a-sway' }, svgDaruma())}
      ${svgActor({ who: 'dad', x: 185, y: 452, s: 1.55 })}
      ${svgActor({ who: 'mom', x: 280, y: 452, s: 1.55, wave: true })}
      ${svgActor({ who: 'otto', x: 520, y: 452, s: 1.55, wave: true })}
      ${svgActor({ who: 'friendA', x: 620, y: 452, s: 1.55, cheer: true })}
      ${svgActor({ who: 'len', x: 400, y: 432, s: 1.65, hat: 'party', cheer: true, bounce: true })}
      ${svgTable({ x1: 125, x2: 675, cloth: C_PAL.red })}
      ${placeGroup({ x: 240, y: 410, s: 1.05 }, svgPlate(C_PAL.orange))}
      ${placeGroup({ x: 560, y: 410, s: 1.05 }, svgPlate(C_PAL.gold))}
      ${placeGroup({ x: 400, y: 412, s: 0.82, anim: 'a-pop', delay: 0.25 }, svgKagamimochi())}
      ${svgSteam(240, 386)}
      ${svgSteam(560, 386, 0.9)}
    `;
  }

  function sceneJpSchool() {
    const sparkles = [
      [188, 108, 0],
      [620, 102, 0.5],
      [400, 56, 1.0],
    ]
      .map(([x, y, delay]) => placeGroup({ x, y, anim: 'a-twinkle', delay }, svgSparkle(13)))
      .join('');

    return `
      ${bgRoom(C_PAL.cream)}
      <g transform="translate(52 84)">
        <rect width="108" height="72" rx="8" fill="${C_PAL.white}" stroke="${C_PAL.wood}" stroke-width="5"/>
        <circle cx="54" cy="36" r="20" fill="${C_PAL.red}" stroke="none"/>
      </g>
      <g transform="translate(210 68)">
        <rect width="380" height="186" rx="12" fill="${C_PAL.greenDark}" stroke="${C_PAL.wood}" stroke-width="10"/>
        <text x="190" y="114" text-anchor="middle" font-size="68" font-weight="700" fill="${C_PAL.white}" style="font-family:var(--font-display);letter-spacing:14px">あいう</text>
        <g transform="translate(334 148)">${svgPlumBlossom(16, C_PAL.pink)}</g>
        <rect x="40" y="176" width="54" height="8" rx="4" fill="${C_PAL.white}" stroke="none"/>
        <rect x="108" y="176" width="38" height="8" rx="4" fill="${C_PAL.yellow}" stroke="none"/>
      </g>
      <g transform="translate(692 122)">
        <circle r="36" fill="${C_PAL.white}" stroke="${C_PAL.wood}" stroke-width="5"/>
        <path d="M0,0 L0,-20 M0,0 L14,8" fill="none" ${inkStroke(3.5)}/>
        <circle r="4" fill="${C_PAL.red}"/>
      </g>
      ${sparkles}
      ${svgActor({ who: 'mom', x: 96, y: 452, s: 1.5, wave: true })}
      ${svgActor({ who: 'kidA', x: 382, y: 456, s: 1.48, wave: true })}
      ${svgActor({ who: 'kidB', x: 468, y: 456, s: 1.48, cheer: true, bounce: true, delay: 0.3 })}
      ${svgActor({ who: 'sensei', x: 618, y: 452, s: 1.58, wave: true })}
      ${placeGroup({ anim: 'a-enter-left' }, svgActor({ who: 'len', x: 245, y: 456, s: 1.55, backpack: true, bounce: true }))}
    `;
  }

  function svgOpenBook(cover = C_PAL.red) {
    return `<g>
      <path d="M-36,-4 Q-18,-18 0,-6 Q18,-18 36,-4 L36,4 Q18,-8 0,4 Q-18,-8 -36,4Z" fill="${cover}" stroke="none"/>
      <path d="M-32,-8 Q-16,-20 0,-9 Q16,-20 32,-8 L32,-2 Q16,-13 0,-2 Q-16,-13 -32,-2Z" fill="${C_PAL.white}" stroke="none"/>
      <line x1="0" y1="-9" x2="0" y2="3" ${inkStroke(1.8)}/>
    </g>`;
  }

  function sceneEnglishClass() {
    return `
      ${bgRoom(C_PAL.yellow, 48)}
      <g transform="translate(462 60)">
        <line x1="40" y1="184" x2="10" y2="364" stroke="${C_PAL.wood}" stroke-width="12" stroke-linecap="round"/>
        <line x1="252" y1="184" x2="282" y2="364" stroke="${C_PAL.wood}" stroke-width="12" stroke-linecap="round"/>
        <rect width="292" height="190" rx="14" fill="${C_PAL.white}" stroke="${C_PAL.blue}" stroke-width="10"/>
        <text x="68" y="122" text-anchor="middle" font-size="78" font-weight="700" fill="${C_PAL.red}" style="font-family:var(--font-display)">A</text>
        <text x="148" y="122" text-anchor="middle" font-size="78" font-weight="700" fill="${C_PAL.blue}" style="font-family:var(--font-display)">B</text>
        <text x="228" y="122" text-anchor="middle" font-size="78" font-weight="700" fill="${C_PAL.green}" style="font-family:var(--font-display)">C</text>
        ${placeGroup({ x: 256, y: 36, anim: 'a-twinkle' }, svgStar(14))}
        ${placeGroup({ x: 38, y: 156, anim: 'a-twinkle', delay: 0.5 }, svgSparkle(12, C_PAL.gold))}
      </g>
      ${svgActor({ who: 'len', x: 86, y: 460, s: 1.48, cheer: true, bounce: true, delay: 0.2 })}
      ${svgActor({ who: 'riona', x: 235, y: 432, s: 1.65, cheer: true, bounce: true })}
      ${svgActor({ who: 'ikki', x: 365, y: 432, s: 1.65, wave: true, bounce: true, delay: 0.35 })}
      ${svgActor({ who: 'mom', x: 608, y: 452, s: 1.65, wave: true })}
      ${svgTable({ x1: 162, x2: 446, cloth: C_PAL.teal })}
      ${placeGroup({ x: 235, y: 406, s: 1.1 }, svgOpenBook(C_PAL.red))}
      ${placeGroup({ x: 365, y: 406, s: 1.1 }, svgOpenBook(C_PAL.blue))}
    `;
  }

  function scenePhoneCall() {
    const windowStars = [
      [88, 86, 0],
      [134, 114, 0.5],
      [182, 82, 0.9],
    ]
      .map(([x, y, delay]) => placeGroup({ x, y, anim: 'a-twinkle', delay }, svgSparkle(8, C_PAL.yellow)))
      .join('');
    const hearts = [
      [388, 250, 0],
      [414, 210, 0.7],
      [372, 184, 1.4],
    ]
      .map(([x, y, delay]) => placeGroup({ x, y, anim: 'a-float', delay }, svgHeart(C_PAL.red)))
      .join('');

    return `
      ${bgRoom(C_PAL.lavender)}
      <g>
        <rect x="52" y="54" width="166" height="130" rx="10" fill="${C_PAL.night}" stroke="${C_PAL.wood}" stroke-width="6"/>
        ${windowStars}
        ${placeGroup({ x: 174, y: 126, s: 0.58, anim: 'a-bob' }, svgSleepyMoon())}
        <line x1="135" y1="54" x2="135" y2="184" ${inkStroke(2.5, C_PAL.wood)}/>
        <line x1="52" y1="119" x2="218" y2="119" ${inkStroke(2.5, C_PAL.wood)}/>
      </g>
      ${svgActor({ who: 'dad', x: 96, y: 460, s: 1.55, wave: true })}
      ${svgActor({ who: 'mom', x: 196, y: 460, s: 1.55, wave: true })}
      ${svgActor({ who: 'len', x: 306, y: 466, s: 1.62, cheer: true, bounce: true })}
      ${svgTable({ x1: 392, x2: 760, cloth: C_PAL.blue })}
      <g>
        <rect x="556" y="380" width="44" height="28" rx="6" fill="${C_PAL.gray}" stroke="none"/>
        <rect x="524" y="400" width="108" height="12" rx="6" fill="${C_PAL.gray}" stroke="none"/>
        <rect x="430" y="160" width="296" height="224" rx="22" fill="${C_PAL.hairBlack}" stroke="none"/>
        <rect x="446" y="176" width="264" height="192" rx="12" fill="${C_PAL.sky}" stroke="none"/>
        <rect x="446" y="314" width="264" height="54" rx="8" fill="${C_PAL.cream}" stroke="none"/>
        <rect x="652" y="186" width="48" height="32" rx="5" fill="${C_PAL.white}" stroke="none"/>
        <rect x="652" y="186" width="11" height="32" rx="2" fill="${C_PAL.red}" stroke="none"/>
        <rect x="689" y="186" width="11" height="32" rx="2" fill="${C_PAL.red}" stroke="none"/>
        <g transform="translate(676 202) scale(0.55)">${svgMapleLeaf(C_PAL.red)}</g>
        <g transform="translate(524 358) scale(1.22)">
          ${svgPerson({ look: CHARACTERS.grandma, wave: true })}
        </g>
        <g transform="translate(632 358) scale(1.22)">
          ${svgPerson({ look: CHARACTERS.grandpa, cheer: true })}
        </g>
        <circle cx="578" cy="168" r="3.5" fill="${C_PAL.teal}"/>
      </g>
      <path d="M408,214 Q394,244 408,274" fill="none" stroke="${C_PAL.gold}" stroke-width="5" stroke-linecap="round" class="a-glow"/>
      <path d="M392,198 Q372,244 392,290" fill="none" stroke="${C_PAL.gold}" stroke-width="5" stroke-linecap="round" class="a-glow"/>
      ${hearts}
    `;
  }

  function renderStoryScene(step, label) {
    let body = '';
    switch (step.scene) {
      case 'wake': body = sceneWake(step.place); break;
      case 'sleep': body = sceneSleep(step.place); break;
      case 'school': body = sceneSchool(); break;
      case 'planeGo': body = scenePlane(false); break;
      case 'planeHome': body = scenePlane(true); break;
      case 'visitGrandparents': body = sceneVisitGrandparents(); break;
      case 'dinner': body = sceneDinner(); break;
      case 'cookies': body = sceneCookies(); break;
      case 'christmas': body = sceneChristmas(); break;
      case 'breakfast': body = sceneBreakfast(); break;
      case 'lights': body = sceneLights(); break;
      case 'party': body = sceneParty(); break;
      case 'train': body = sceneTrain(); break;
      case 'games': body = sceneGames(); break;
      case 'play': body = scenePlay(); break;
      case 'oshogatsu': body = sceneOshogatsu(); break;
      case 'jpSchool': body = sceneJpSchool(); break;
      case 'englishClass': body = sceneEnglishClass(); break;
      case 'phoneCall': body = scenePhoneCall(); break;
      default: body = scenePlay(); break;
    }
    return `<svg viewBox="0 0 ${SCENE_W} ${SCENE_H}" role="img" aria-label="${esc(label)}">${body}</svg>`;
  }

  /* ------------------------------------------------------------------------
     Calendar Cell Icons, Night Place Badges, Header Scenes & UI Icons
     ------------------------------------------------------------------------ */

  const CELL_ICONS = {
    backpack: { box: '-40 -82 80 86', render: () => svgBackpack() },
    plane: { box: '-185 -120 370 230', render: () => `<g transform="rotate(-10)">${svgPlane()}</g>` },
    planeHome: { box: '-185 -120 370 230', render: () => `<g transform="scale(-1 1) rotate(-10)">${svgPlane()}</g>` },
    grandparents: {
      box: '-52 -38 104 68',
      render: () =>
        `<g transform="translate(-26 0)">${svgHead(CHARACTERS.grandma)}</g>` +
        `<g transform="translate(26 0)">${svgHead(CHARACTERS.grandpa)}</g>`,
    },
    dinner: {
      box: '-58 -34 116 52',
      render: () =>
        `<path d="M-50,-22 L-50,10 M-55,-22 L-55,-8 Q-50,-2 -45,-8 L-45,-22" fill="none" ${inkStroke()}/>` +
        `<path d="M50,10 L50,-24 Q42,-14 50,-2" fill="${C_PAL.gray}" stroke="none"/>` +
        svgPlate(),
    },
    cookie: { box: '-24 -24 48 48', render: () => svgCookie() },
    tree: { box: '-78 -182 156 188', render: () => svgTree() },
    pancakes: { box: '-50 -52 100 62', render: () => svgPancakes() },
    sparkle: {
      box: '-34 -34 68 68',
      render: () =>
        `<g transform="translate(-6 4)">${svgSparkle(24)}</g>` +
        `<g transform="translate(20 -20)">${svgSparkle(11, C_PAL.pink)}</g>` +
        `<g transform="translate(20 22)">${svgSparkle(8, C_PAL.sky)}</g>`,
    },
    balloon: { box: '-34 -128 68 132', render: () => svgBalloon() },
    train: { box: '-12 -142 204 146', render: () => svgTrain() },
    dice: { box: '-24 -24 48 48', render: () => svgDie() },
    kagamimochi: { box: '-46 -112 92 116', render: () => svgKagamimochi() },
    kadomatsu: { box: '-44 -146 88 150', render: () => svgKadomatsu() },
    daruma: { box: '-38 -76 76 80', render: () => svgDaruma() },
    jpSchool: { box: '-44 -66 88 70', render: () => svgJpSchoolBadge() },
    abc: { box: '-44 -60 88 64', render: () => svgAbcBadge() },
    phone: { box: '-30 -72 80 76', render: () => svgPhoneIcon() },
  };

  function renderCellIcon(id, className) {
    const def = CELL_ICONS[id];
    if (!def) return '';
    return `<svg viewBox="${def.box}" class="${className}" aria-hidden="true">${def.render()}</svg>`;
  }

  function renderSleepBadge(place, className) {
    const isHotel = place === 'hotel';
    const viewBox = isHotel ? '-150 -270 300 274' : '-112 -212 248 216';
    const moonTransform = isHotel ? 'translate(112 -214) scale(0.62)' : 'translate(96 -166) scale(0.6)';
    return `<svg viewBox="${viewBox}" class="${className}" aria-hidden="true">
      ${svgPlaceBuilding(place, true)}
      <g transform="${moonTransform}">${svgSleepyMoon()}</g>
    </svg>`;
  }

  function renderCountdownTree() {
    return `<svg viewBox="-78 -182 156 188" class="countdown-tree" aria-hidden="true">${svgTree(true)}</svg>`;
  }

  function renderTodayStar() {
    return `<svg viewBox="-22 -22 44 44" class="today-star" aria-hidden="true">${placeGroup({ anim: 'a-bounce' }, svgStar(18))}</svg>`;
  }

  function renderHeaderLeft(theme = 'december') {
    if (theme === 'january') {
      return `<svg viewBox="-90 -200 410 204" preserveAspectRatio="xMinYMax meet" class="cal-header-art cal-header-art--left" aria-hidden="true">
        ${placeGroup({ x: -12, y: 0, s: 1.32 }, svgKadomatsu())}
        ${placeGroup({ x: 112, y: 0, s: 1.15, anim: 'a-sway' }, svgDaruma())}
        ${placeGroup({ x: 204, y: -26, s: 1.25 }, svgPlumBlossom(18, C_PAL.pink))}
        ${placeGroup({ x: 256, y: -16, s: 0.95 }, svgPlumBlossom(16, C_PAL.red))}
      </svg>`;
    }
    return `<svg viewBox="-108 -214 420 218" preserveAspectRatio="xMinYMax meet" class="cal-header-art cal-header-art--left" aria-hidden="true">
      ${placeGroup({ anim: 'a-sway' }, svgSnowman())}
      ${placeGroup({ x: 196, y: -4, s: 0.92 }, svgSantaHat())}
      ${placeGroup({ x: 288, y: -10, s: 0.8 }, svgHolly())}
    </svg>`;
  }

  function renderHeaderRight(theme = 'december') {
    if (theme === 'january') {
      return `<svg viewBox="-110 -216 390 220" preserveAspectRatio="xMaxYMax meet" class="cal-header-art cal-header-art--right" aria-hidden="true">
        ${placeGroup({ x: -12, y: 0, s: 1.5 }, svgKagamimochi())}
        ${placeGroup({ x: 158, y: 0, s: 0.96, anim: 'a-sway' }, svgSnowman())}
        ${placeGroup({ x: 248, y: -24, s: 1.15 }, svgPlumBlossom(18, C_PAL.pink))}
      </svg>`;
    }
    return `<svg viewBox="-100 -224 380 228" preserveAspectRatio="xMaxYMax meet" class="cal-header-art cal-header-art--right" aria-hidden="true">
      ${placeGroup({ s: 1.2 }, svgTree(true))}
      ${placeGroup({ x: 158, y: 0, s: 1.55 }, svgGift({ dots: true }))}
      ${placeGroup({ x: 244, y: -8, s: 0.8 }, svgHolly())}
    </svg>`;
  }

  const HEADER_SPRINKLES = [
    { left: '22%', top: '12%', size: 30, kind: 'star', delay: 0 },
    { left: '29%', top: '6%', size: 34, kind: 'flake', delay: 0.4 },
    { left: '40%', top: '4%', size: 30, kind: 'star', delay: 0.8 },
    { left: '52%', top: '10%', size: 30, kind: 'flake', delay: 0.2 },
    { left: '60%', top: '8%', size: 34, kind: 'star', delay: 1 },
    { left: '39%', top: '78%', size: 24, kind: 'star', delay: 0.6 },
    { left: '60%', top: '76%', size: 26, kind: 'flake', delay: 1.2 },
    { left: '77%', top: '6%', size: 30, kind: 'flake', delay: 0.5 },
    { left: '1%', top: '40%', size: 26, kind: 'flake', delay: 0.9 },
    { left: '46%', top: '18%', size: 12, kind: 'dot', delay: 0 },
    { left: '65%', top: '36%', size: 12, kind: 'dot', delay: 0.7 },
    { left: '17%', top: '20%', size: 12, kind: 'dot', delay: 0.3 },
  ];

  function renderHeaderDecor(theme = 'december') {
    const sprinkles = HEADER_SPRINKLES.map((item) => {
      const shape =
        item.kind === 'star'
          ? theme === 'january'
            ? svgPlumBlossom(17, C_PAL.pink)
            : svgStar(17)
          : item.kind === 'flake'
            ? svgSnowflake(17, C_PAL.white)
            : `<circle r="14" fill="${theme === 'january' ? C_PAL.gold : C_PAL.red}"/>`;
      return `<svg viewBox="-20 -20 40 40" width="${item.size}" height="${item.size}" class="header-sprinkle" style="left:${item.left};top:${item.top}" aria-hidden="true">
        <g class="a-twinkle" style="animation-delay:${item.delay}s;animation-duration:2.8s">${shape}</g>
      </svg>`;
    }).join('');

    if (theme === 'january') {
      return `${sprinkles}
        <svg viewBox="-30 0 60 120" class="header-ornament header-ornament--left" aria-hidden="true">
          ${placeGroup({ anim: 'a-sway' }, svgNewYearLantern({ fill: C_PAL.red, string: 42 }))}
        </svg>
        <svg viewBox="-30 0 60 138" class="header-ornament header-ornament--right" aria-hidden="true">
          ${placeGroup({ anim: 'a-sway', delay: -1 }, svgNewYearLantern({ fill: C_PAL.orange, string: 58 }))}
        </svg>`;
    }

    return `${sprinkles}
      <svg viewBox="-30 0 60 110" class="header-ornament header-ornament--left" aria-hidden="true">
        ${placeGroup({ anim: 'a-sway' }, svgOrnament())}
      </svg>
      <svg viewBox="-30 0 60 130" class="header-ornament header-ornament--right" aria-hidden="true">
        ${placeGroup({ anim: 'a-sway', delay: -1 }, svgOrnament({ fill: C_PAL.greenDark, string: 70 }))}
      </svg>`;
  }

  function renderTailGifts() {
    return `<svg viewBox="-70 -100 150 104" class="tail-gifts" aria-hidden="true">
      ${placeGroup({ x: -22, y: 0, s: 1.1 }, svgGift({ box: C_PAL.green, ribbon: C_PAL.red }))}
      ${placeGroup({ x: 38, y: 0, s: 0.72 }, svgGift({ box: C_PAL.red, ribbon: C_PAL.gold }))}
      ${placeGroup({ x: -52, y: -2, s: 0.5 }, svgHolly())}
    </svg>`;
  }

  function renderJanuaryLeadArt() {
    return `<svg viewBox="-115 -118 285 122" class="jan-lead-art" aria-hidden="true">
      ${placeGroup({ x: -20, y: 0, s: 1.05 }, svgFujiSun())}
      ${placeGroup({ x: 102, y: 0, s: 0.85 }, svgKagamimochi())}
      ${placeGroup({ x: -94, y: -18, s: 0.9 }, svgPlumBlossom(15, C_PAL.pink))}
      ${placeGroup({ x: 56, y: -88, anim: 'a-twinkle' }, svgSparkle(11, C_PAL.gold))}
    </svg>`;
  }

  function renderFlag(lang) {
    if (lang === 'ja') {
      return `<svg viewBox="0 0 60 40" aria-hidden="true">
        <rect width="60" height="40" fill="var(--art-white)"/>
        <circle cx="30" cy="20" r="12" fill="var(--art-red)"/>
      </svg>`;
    }
    const stripes = [0, 1, 2, 3, 4, 5, 6]
      .map((i) => `<rect y="${i * 6.15}" width="60" height="3.1" fill="var(--art-red)"/>`)
      .join('');
    const stars = [5, 13.5, 22]
      .map((cx) => [5, 11, 17].map((cy) => `<circle cx="${cx}" cy="${cy}" r="1.6" fill="var(--art-white)"/>`).join(''))
      .join('');
    return `<svg viewBox="0 0 60 40" aria-hidden="true">
      <rect width="60" height="40" fill="var(--art-white)"/>
      ${stripes}
      <rect width="27" height="21.5" fill="var(--art-blue)"/>
      ${stars}
    </svg>`;
  }

  /* ------------------------------------------------------------------------
     Minimal Lucide UI Icons
     ------------------------------------------------------------------------ */

  const UI_ICONS = {
    arrowRight: (sw = 2) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    bookOpen: (sw = 2) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>`,
    calendarDays: (sw = 2) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>`,
    check: (sw = 4) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
    chevronLeft: (sw = 2.75) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,
    chevronRight: (sw = 2.75) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
    moon: (sw = 2) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>`,
    phone: (sw = 2) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    rotateCcw: (sw = 2) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,
    star: (sw = 2) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>`,
    sun: (sw = 2) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    volume2: (sw = 2) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></svg>`,
  };

  return {
    renderStoryScene,
    renderCellIcon,
    renderSleepBadge,
    renderCountdownTree,
    renderTodayStar,
    renderHeaderLeft,
    renderHeaderRight,
    renderHeaderDecor,
    renderTailGifts,
    renderJanuaryLeadArt,
    renderFlag,
    UI_ICONS,
    esc,
  };
})();
