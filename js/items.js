/* ของพิเศษ: ไอเท็มตกแต่งสวน 12 ชิ้น (รูปวาด SVG + ตำแหน่งในฉาก)
   layer: 'back' = ท้องฟ้า (อยู่หลังต้นไม้) | 'front' = บนพื้นหญ้า | x,y = จุดวาง (กึ่งกลางฐาน) */
(function () {
  'use strict';
  const ART = {
    bench: '<rect x="-15" y="-9" width="3" height="9" fill="#8A5A30"/><rect x="12" y="-9" width="3" height="9" fill="#8A5A30"/>' +
      '<rect x="-17" y="-14" width="34" height="5" rx="2" fill="#C98F58"/><rect x="-17" y="-25" width="34" height="4" rx="2" fill="#B07A45"/>' +
      '<rect x="-14" y="-23" width="3" height="9" fill="#8A5A30"/><rect x="11" y="-23" width="3" height="9" fill="#8A5A30"/>',
    swing: '<path d="M-19 0 L-11 -46 M19 0 L11 -46" stroke="#8A5A30" stroke-width="3.2" stroke-linecap="round"/><path d="M-13 -46 H13" stroke="#8A5A30" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M-6 -45 V-15 M6 -45 V-15" stroke="#6A4A30" stroke-width="1.4"/><rect x="-10" y="-16" width="20" height="4.4" rx="2" fill="#F7B267"/>',
    fountain: '<ellipse cx="0" cy="-5" rx="21" ry="6" fill="#B8B2A8"/><ellipse cx="0" cy="-7" rx="18" ry="4.6" fill="#CFE8F5" stroke="#8CC3D6" stroke-width="1.2"/>' +
      '<rect x="-3.4" y="-28" width="6.8" height="22" fill="#B8B2A8"/><ellipse cx="0" cy="-28" rx="10" ry="3.2" fill="#C9C3B9"/><ellipse cx="0" cy="-29" rx="7.6" ry="2.2" fill="#CFE8F5"/>' +
      '<path d="M0 -30 Q-9 -40 -14 -24 M0 -30 Q9 -40 14 -24 M0 -30 Q0 -42 0 -34" stroke="#8CC3D6" stroke-width="2" fill="none" stroke-linecap="round"/>',
    lamp: '<rect x="-3" y="-3" width="6" height="3" fill="#4A3A2E"/><rect x="-1.6" y="-42" width="3.2" height="40" fill="#5B4636"/>' +
      '<circle cx="0" cy="-48" r="17" fill="#FFE08A" fill-opacity=".28"/><path d="M-6 -42 L-4 -54 H4 L6 -42 Z" fill="#FFE9A8" stroke="#5B4636" stroke-width="1.4"/><polygon points="-6,-54 0,-60 6,-54" fill="#5B4636"/>',
    birdhouse: '<path d="M0 -44 V-28" stroke="#6A4A30" stroke-width="1.4"/><rect x="-9" y="-28" width="18" height="16" fill="#C98F58"/><polygon points="-12,-28 0,-39 12,-28" fill="#B0522E"/>' +
      '<circle cx="0" cy="-20" r="3.6" fill="#4A3426"/><rect x="-3" y="-14.5" width="6" height="1.6" fill="#8A5A30"/>',
    bigflower: '<rect x="-1.6" y="-48" width="3.2" height="48" fill="#6FAE55"/><ellipse cx="-8" cy="-14" rx="8" ry="3.4" fill="#7CC261" transform="rotate(-24 -8 -14)"/><ellipse cx="8" cy="-24" rx="8" ry="3.4" fill="#7CC261" transform="rotate(24 8 -24)"/>' +
      [0, 1, 2, 3, 4, 5, 6, 7].map(function (n) {
        const a = n * 45 * Math.PI / 180;
        return '<circle cx="' + (Math.sin(a) * 10).toFixed(1) + '" cy="' + (-52 - Math.cos(a) * 10).toFixed(1) + '" r="6.4" fill="#F7A1B8"/>';
      }).join('') + '<circle cx="0" cy="-52" r="7" fill="#FFD25E"/>',
    snowman: '<circle cx="0" cy="-11" r="12" fill="#fff" stroke="#CFE0EA" stroke-width="1.2"/><circle cx="0" cy="-29" r="9" fill="#fff" stroke="#CFE0EA" stroke-width="1.2"/><circle cx="0" cy="-43" r="7" fill="#fff" stroke="#CFE0EA" stroke-width="1.2"/>' +
      '<rect x="-6" y="-56" width="12" height="7" fill="#3A3A3A"/><rect x="-9" y="-50" width="18" height="2.4" rx="1" fill="#3A3A3A"/><rect x="-8" y="-37" width="16" height="3.4" rx="1.6" fill="#E5483C"/>' +
      '<circle cx="-2.4" cy="-44" r="1" fill="#2E2E2E"/><circle cx="2.4" cy="-44" r="1" fill="#2E2E2E"/><polygon points="0,-42 8,-41 0,-40" fill="#F28A2E"/>' +
      '<circle cx="0" cy="-26" r="1.2" fill="#2E2E2E"/><circle cx="0" cy="-20" r="1.2" fill="#2E2E2E"/><path d="M-9 -30 L-18 -36 M9 -30 L18 -36" stroke="#8A5A30" stroke-width="1.8" stroke-linecap="round"/>',
    kite: '<path d="M0 22 Q-9 34 0 42 T0 62" stroke="#E5483C" stroke-width="1.6" fill="none"/><path d="M0 22 Q14 70 30 150" stroke="#8A7A6A" stroke-width=".9" fill="none"/>' +
      '<polygon points="0,-22 13,0 0,22 -13,0" fill="#F7B267" stroke="#D98A38" stroke-width="1.2"/><path d="M0 -22 V22 M-13 0 H13" stroke="#D98A38" stroke-width="1"/>' +
      '<polygon points="0,-22 13,0 0,0" fill="#EF6B53" fill-opacity=".8"/><circle cx="-2" cy="40" r="3" fill="#8ED0F0"/><circle cx="2" cy="55" r="3" fill="#F7C531"/>',
    balloons: '<path d="M-8 -52 Q-2 -26 0 0 M6 -60 Q4 -30 0 0 M14 -48 Q8 -24 0 0" stroke="#8A7A6A" stroke-width=".9" fill="none"/>' +
      '<ellipse cx="-8" cy="-62" rx="9" ry="11" fill="#EF6B53"/><ellipse cx="6" cy="-70" rx="9" ry="11" fill="#6FA8DC"/><ellipse cx="14" cy="-58" rx="9" ry="11" fill="#F7C531"/>' +
      '<ellipse cx="-11" cy="-66" rx="2.2" ry="3.4" fill="#fff" fill-opacity=".5"/><ellipse cx="3" cy="-74" rx="2.2" ry="3.4" fill="#fff" fill-opacity=".5"/>',
    tent: '<polygon points="-26,0 0,-34 26,0" fill="#E88F5A" stroke="#C7703A" stroke-width="1.4" stroke-linejoin="round"/><polygon points="-8,0 0,-19 8,0" fill="#7A3E20"/>' +
      '<polygon points="-26,0 -8,0 0,-34" fill="#F3A878" fill-opacity=".6"/><path d="M0 -34 V-44" stroke="#8A5A30" stroke-width="1.6"/><polygon points="0,-44 10,-41 0,-38" fill="#E5483C"/>',
    picnic: '<ellipse cx="0" cy="-1" rx="28" ry="6" fill="#E8806A"/><path d="M-20 -3 H20 M-10 -6 V3 M0 -7 V4 M10 -6 V3" stroke="#fff" stroke-width="2" stroke-opacity=".75"/>' +
      '<path d="M-10 -10 Q0 -26 10 -10" stroke="#8A5A30" stroke-width="2.4" fill="none"/><rect x="-12" y="-12" width="24" height="12" rx="3" fill="#C98F58"/><path d="M-12 -7 H12" stroke="#A87440" stroke-width="1.4"/>' +
      '<circle cx="19" cy="-6" r="3.6" fill="#E5483C"/><path d="M19 -9.6 Q20 -12 22 -12" stroke="#5E9E43" stroke-width="1.2" fill="none"/>',
    rainbow: [['#EF6B53', 62], ['#F7A64A', 56], ['#F7D048', 50], ['#7CC261', 44], ['#6FA8DC', 38], ['#9A7BD8', 32]].map(function (c) {
      return '<path d="M' + -c[1] + ' 0 A' + c[1] + ' ' + c[1] + ' 0 0 1 ' + c[1] + ' 0" stroke="' + c[0] + '" stroke-width="6" fill="none" stroke-opacity=".85"/>';
    }).join('')
  };

  /* ตำแหน่งในฉาก 400x440 (ฐานของรูป อยู่ที่ x,y) */
  const PLACE = {
    rainbow: { layer: 'back', x: 112, y: 232 }, kite: { layer: 'back', x: 66, y: 112 },
    swing: { layer: 'front', x: 44, y: 384 }, bigflower: { layer: 'front', x: 96, y: 396 }, tent: { layer: 'front', x: 140, y: 392 },
    fountain: { layer: 'front', x: 204, y: 394 }, picnic: { layer: 'front', x: 256, y: 398 }, lamp: { layer: 'front', x: 292, y: 388 },
    bench: { layer: 'front', x: 328, y: 390 }, snowman: { layer: 'front', x: 368, y: 392 },
    balloons: { layer: 'front', x: 304, y: 356 }, birdhouse: { layer: 'front', x: 112, y: 312 }
  };

  const VB = { rainbow: [-66, -66, 132, 70], kite: [-16, -26, 32, 90], bench: [-20, -28, 40, 32], swing: [-24, -50, 48, 54],
    lamp: [-20, -64, 40, 68], birdhouse: [-14, -42, 28, 32], bigflower: [-18, -64, 36, 68], tent: [-30, -48, 60, 52], picnic: [-32, -18, 64, 24],
    fountain: [-26, -44, 52, 50], snowman: [-22, -60, 44, 64], balloons: [-24, -84, 48, 88] };   // กรอบรูปไอคอนของชิ้นที่ไม่พอดีกรอบมาตรฐาน
  function icon(id, size) {
    const s = size || 64, v = VB[id] || [-34, -78, 68, 86];
    return '<svg viewBox="' + v.join(' ') + '" width="' + Math.round(s * v[2] / v[3]) + '" height="' + s + '" aria-hidden="true">' + (ART[id] || '') + '</svg>';
  }
  function node(id) {
    const pl = PLACE[id];
    return '<g class="scene-item" data-item="' + id + '" transform="translate(' + pl.x + ' ' + pl.y + ')">' + ART[id] + '</g>';
  }
  window.Items = { ART: ART, PLACE: PLACE, icon: icon, node: node };
})();
