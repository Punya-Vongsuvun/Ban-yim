/* สัตว์เพิ่ม 40 ชนิด: รูปวาด SVG (สร้างจากตัวช่วย quad/bird) + ตารางพฤติกรรม
   animals.js นำไปรวมกับสัตว์เดิม | รหัสต้องตรงกับ ANIMALS ใน store-firebase.js และ firestore.rules */
(function () {
  'use strict';
  const D = '#3A2418';
  const eye = x => '<circle cx="' + x + '" cy="-6" r="1.5" fill="' + D + '"/><circle cx="' + (x + .5) + '" cy="-6.6" r=".5" fill="#fff"/>';

  /* ---------- สัตว์สี่ขา (หันขวา) ---------- */
  function quad(o) {
    const b = o.body, h = o.head || b, l = o.leg || b, sn = o.snout || h, ec = o.ear || h, tc = o.tailc || b;
    let s = o.back || '';
    s += '<path d="M-11 7 V13 M-5 7 V13 M3 7 V13 M9 7 V13" stroke="' + l + '" stroke-width="3.4" stroke-linecap="round"/>';
    if (o.tail === 'curl') s += '<path d="M-16 0 Q-25 -5 -21 -13" stroke="' + tc + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    else if (o.tail === 'long') s += '<path d="M-16 1 Q-26 4 -24 13" stroke="' + tc + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    else if (o.tail === 'tuft') s += '<circle cx="-17.5" cy="-1" r="3.6" fill="' + tc + '"/>';
    else if (o.tail === 'fox') s += '<ellipse cx="-21" cy="-2" rx="9" ry="4.2" fill="' + tc + '" transform="rotate(-28 -21 -2)"/><ellipse cx="-27" cy="-6" rx="3.4" ry="2.6" fill="#fff" transform="rotate(-28 -27 -6)"/>';
    s += '<ellipse cx="-3" cy="2" rx="14" ry="9" fill="' + b + '"/>';
    if (o.belly) s += '<ellipse cx="-1" cy="6" rx="9" ry="4" fill="' + o.belly + '"/>';
    s += o.mid || '';
    s += o.pre || '';
    if (o.ear === 'floppy' || o.earKind === 'floppy') s += '<ellipse cx="7" cy="-3" rx="3.4" ry="7" fill="' + ec + '"/>';
    if (o.tall) s += '<rect x="7" y="-' + (o.tall + 8) + '" width="7" height="' + (o.tall + 10) + '" rx="3" fill="' + b + '"/>';
    const hy = o.tall ? -o.tall : 0;
    s += '<g transform="translate(0 ' + hy + ')">';
    s += '<circle cx="12" cy="-4" r="8" fill="' + h + '"/>';
    const ek = o.earKind;
    if (ek === 'round') s += '<circle cx="8.5" cy="-11.5" r="3.7" fill="' + ec + '"/><circle cx="16.5" cy="-11" r="3.7" fill="' + ec + '"/>';
    else if (ek === 'point') s += '<polygon points="6.5,-8 8.5,-17.5 12.5,-10" fill="' + ec + '"/><polygon points="13,-10 17.5,-17.5 19,-8" fill="' + ec + '"/>';
    else if (ek === 'long') s += '<ellipse cx="10" cy="-17" rx="2.7" ry="7.5" fill="' + ec + '" transform="rotate(-8 10 -17)"/><ellipse cx="16" cy="-16.5" rx="2.7" ry="7.5" fill="' + ec + '" transform="rotate(10 16 -16.5)"/>';
    s += '<ellipse cx="18" cy="-1.5" rx="4.4" ry="3.3" fill="' + sn + '"/><circle cx="21" cy="-2.6" r="1.3" fill="' + D + '"/>';
    s += eye(14.5);
    s += o.extra || '';
    s += '</g>';
    return o.scale ? '<g transform="scale(' + o.scale + ') translate(0 ' + (o.dy || 0) + ')">' + s + '</g>' : s;
  }

  /* ---------- นก (หันขวา) ---------- */
  function bird(o) {
    const lc = o.leg || '#F29A3D';
    let s = '<path d="M-3 8 V14 M3 8 V14" stroke="' + lc + '" stroke-width="2.4" stroke-linecap="round"/>';
    s += o.back || '';
    s += '<polygon points="-12,-1 ' + (o.tailLen || -23) + ',-5 ' + (o.tailLen || -23) + ',5" fill="' + (o.tailc || o.wing) + '"/>';
    s += '<ellipse cx="-1" cy="1" rx="' + (o.rx || 13) + '" ry="' + (o.ry || 9) + '" fill="' + o.body + '"/>';
    if (o.belly) s += '<ellipse cx="2" cy="4" rx="8" ry="5" fill="' + o.belly + '"/>';
    s += o.neck || '';
    s += '<circle cx="11" cy="-7" r="6.5" fill="' + (o.head || o.body) + '"/>';
    s += o.crest || '';
    s += '<polygon points="16.5,-8.4 23,-6 16.5,-3.8" fill="' + (o.beak || '#F29A3D') + '"/>';
    s += '<circle cx="13.6" cy="-8.4" r="1.4" fill="' + D + '"/><circle cx="14.1" cy="-8.9" r=".45" fill="#fff"/>';
    s += '<g transform="translate(-3 -3)"><g class="fw"><ellipse cx="-1" cy="4" rx="9" ry="5.6" fill="' + o.wing + '" transform="rotate(-12 -1 4)"/></g></g>';
    s += o.extra || '';
    return s;
  }

  /* ---------- ชามน้ำ + สัตว์น้ำเล็กๆ ข้างใน (class tk ขยับขึ้นลง) ---------- */
  function tank(inner) {
    return '<path d="M-17 -12 Q-23 12 0 16 Q23 12 17 -12 Z" fill="#CFEFFA" fill-opacity=".55" stroke="#8CC3D6" stroke-width="1.4"/>' +
      '<path d="M-19.5 0 Q0 6 19.5 0 Q21 12 0 16 Q-21 12 -19.5 0 Z" fill="#9ED8EE" fill-opacity=".5"/>' +
      '<ellipse cx="0" cy="19" rx="12" ry="3" fill="#B89B7A"/>' +
      '<ellipse cx="-12" cy="-12" rx="4" ry="1.4" fill="none" stroke="#8CC3D6" stroke-width="1.2"/><ellipse cx="12" cy="-12" rx="4" ry="1.4" fill="none" stroke="#8CC3D6" stroke-width="1.2"/>' +
      '<g class="tk">' + inner + '</g>' +
      '<circle cx="-9" cy="-4" r="1.2" fill="#fff" fill-opacity=".7"/>';
  }

  const spots = (c, pts) => pts.map(p => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="' + c + '"/>').join('');

  const ART = {
    /* สัตว์สี่ขา */
    cat: quad({ body: '#F2A65A', snout: '#FDE3C2', earKind: 'point', tail: 'curl',
      mid: '<path d="M-10 -5 L-6 2 M-3 -6 L-1 2 M4 -4 L5 3" stroke="#D98A38" stroke-width="2" stroke-linecap="round"/>',
      extra: '<path d="M20 -1 L26 -3 M20 0 L26 1" stroke="#3A2418" stroke-width=".7"/><polygon points="9,-10 11,-14 13,-10" fill="#F7B8B0"/>' }),
    dog: quad({ body: '#C98F58', snout: '#F4E2C8', ear: '#8A5A30', earKind: 'floppy', tail: 'curl', tailc: '#C98F58',
      extra: '<ellipse cx="22" cy="-2.8" rx="2" ry="1.4" fill="#3A2418"/><path d="M19 1 Q21 4 24 1" stroke="#F29AAA" stroke-width="1.6" fill="none"/>' }),
    pig: quad({ body: '#F6B5C0', snout: '#F29AAA', ear: '#F29AAA', earKind: 'point', tail: 'curl',
      extra: '<ellipse cx="20.5" cy="-1.5" rx="1" ry="1.4" fill="#C97788"/><ellipse cx="23" cy="-1.5" rx="1" ry="1.4" fill="#C97788"/>' }),
    calf: quad({ body: '#fff', ear: '#8A5A30', earKind: 'round', snout: '#F7C6C0', tail: 'long', tailc: '#8A5A30', leg: '#E9E2DA',
      mid: spots('#8A5A30', [[-9, -2, 4.2], [0, 3, 3.4], [-4, 8, 2.2]]),
      extra: '<polygon points="8,-11 9,-15 11,-11" fill="#E8D5B8"/><polygon points="15,-11 17,-15 18,-10" fill="#E8D5B8"/>' + spots('#8A5A30', [[10, -9, 2.4]]) }),
    lamb: quad({ body: '#F4EFE6', head: '#4A3A2E', snout: '#5A4838', ear: '#4A3A2E', earKind: 'floppy', leg: '#4A3A2E', tail: 'tuft', tailc: '#F4EFE6',
      pre: spots('#F4EFE6', [[-12, -3, 6], [-4, -6, 6.5], [4, -4, 5.5], [-8, 6, 5.5], [0, 7, 5]]) }),
    zebra: quad({ body: '#fff', snout: '#E9E4DE', ear: '#fff', earKind: 'point', tail: 'long', tailc: '#3A3A3A', leg: '#E9E4DE',
      mid: '<path d="M-12 -5 L-9 8 M-6 -7 L-3 9 M0 -6 L2 9 M6 -3 L7 7" stroke="#3A3A3A" stroke-width="2.2" stroke-linecap="round"/>',
      extra: '<path d="M7 -9 L9 0 M12 -11 L13 -3" stroke="#3A3A3A" stroke-width="2" stroke-linecap="round"/><path d="M5 -9 Q2 -4 3 2" stroke="#3A3A3A" stroke-width="3" fill="none" stroke-linecap="round"/>' }),
    pony: quad({ body: '#B8703A', snout: '#E5C29A', ear: '#B8703A', earKind: 'point', tail: 'long', tailc: '#4A2E1B', leg: '#9A5A2C',
      extra: '<path d="M6 -10 Q1 -4 4 3 L8 -4 Z" fill="#E58AB0"/>' }),
    panda: quad({ body: '#fff', leg: '#2E2E2E', ear: '#2E2E2E', earKind: 'round', snout: '#fff', tail: 'tuft', tailc: '#fff',
      mid: '<ellipse cx="3" cy="-1" rx="5" ry="9" fill="#2E2E2E"/>',
      extra: '<ellipse cx="9.5" cy="-6" rx="2.6" ry="3.4" fill="#2E2E2E" transform="rotate(20 9.5 -6)"/><ellipse cx="14.5" cy="-6.2" rx="2.4" ry="3.2" fill="#2E2E2E" transform="rotate(-10 14.5 -6.2)"/>' }),
    bear: quad({ body: '#8A5A3A', snout: '#D9B38C', ear: '#8A5A3A', earKind: 'round', tail: 'tuft', tailc: '#8A5A3A' }),
    fox: quad({ body: '#E8803A', snout: '#FFF0DC', ear: '#E8803A', earKind: 'point', tail: 'fox', tailc: '#E8803A', leg: '#4A3426',
      extra: '<ellipse cx="14" cy="1" rx="6" ry="3.4" fill="#FFF0DC"/><polygon points="7.5,-9 9,-15 11.5,-10" fill="#4A3426"/><polygon points="14,-10 17,-15 18,-9" fill="#4A3426"/>' }),
    monkey: quad({ body: '#A9743F', snout: '#F2D3A8', ear: '#F2D3A8', earKind: 'round', leg: '#8A5A2E',
      back: '<path d="M-16 2 Q-28 4 -26 -8 Q-25 -14 -20 -12" stroke="#A9743F" stroke-width="3" fill="none" stroke-linecap="round"/>',
      extra: '<ellipse cx="13.5" cy="-3" rx="5.2" ry="4.6" fill="#F2D3A8"/>' + eye(14.5) }),
    elephant: quad({ body: '#A9B4BF', snout: '#A9B4BF', ear: '#8E9AA6', earKind: 'none', tail: 'long', tailc: '#8E9AA6', leg: '#8E9AA6', scale: .9, dy: 1,
      pre: '<ellipse cx="7" cy="-1" rx="7.4" ry="9.4" fill="#8E9AA6"/>',
      extra: '<path d="M19 -2 Q27 0 25 10 Q24 14 21 12" stroke="#A9B4BF" stroke-width="5" fill="none" stroke-linecap="round"/><polygon points="22,6 26,8 23,9" fill="#fff"/>' }),
    giraffe: quad({ body: '#F2C24E', snout: '#F7D98A', ear: '#F2C24E', earKind: 'point', tail: 'long', tailc: '#8A5A30', leg: '#E3B03A', tall: 9, scale: .82, dy: 4,
      mid: spots('#B07A30', [[-10, -1, 3], [-2, 4, 2.6], [-5, -4, 2], [4, 0, 2.4]]),
      extra: '<rect x="9.5" y="-12" width="1.6" height="4" rx=".8" fill="#8A5A30"/><rect x="15" y="-12" width="1.6" height="4" rx=".8" fill="#8A5A30"/>' }),
    koala: quad({ body: '#9AA3AB', snout: '#9AA3AB', ear: '#B9C0C6', earKind: 'round', tail: 'none', belly: '#C9CED2',
      extra: '<ellipse cx="19.4" cy="-3.6" rx="3.2" ry="4.2" fill="#3A3A3A"/>' }),
    mouse: quad({ body: '#C9C4BE', snout: '#E8D4D4', ear: '#F2B8C0', earKind: 'round', tail: 'long', tailc: '#F2B8C0', leg: '#B5AFA8', scale: .85, dy: 3 }),
    hamster: quad({ body: '#E8C48F', snout: '#FFF1DC', ear: '#F2B8A0', earKind: 'round', belly: '#FFF1DC', leg: '#D4A86A',
      extra: '<circle cx="19.5" cy="1" r="3.6" fill="#F5D6A0" fill-opacity=".8"/>' }),
    otter: quad({ body: '#8A6A4A', snout: '#E8D5B8', ear: '#8A6A4A', earKind: 'round', tail: 'long', tailc: '#7A5A3A', leg: '#7A5A3A',
      extra: '<path d="M20 0 L25 -1 M20 1 L25 2" stroke="#fff" stroke-width=".8"/>' }),
    unicorn: quad({ body: '#fff', snout: '#FBE4EE', ear: '#fff', earKind: 'point', tail: 'long', tailc: '#C98AE6', leg: '#F1E8F4',
      extra: '<polygon points="11,-11 13,-24 15,-11" fill="#FFD25E"/><path d="M12 -15 L14.6 -16 M12 -19 L14.2 -20" stroke="#E5A92E" stroke-width="1"/><path d="M5 -9 Q0 -4 3 3 L8 -3 Z" fill="#C98AE6"/><path d="M7 -8 Q4 -2 6 4" stroke="#8ED0F0" stroke-width="2.4" fill="none"/>' }),

    /* นกเดินและนกบิน */
    duck: bird({ body: '#FFD23C', wing: '#F5BE1E', beak: '#F28A2E', leg: '#F28A2E', tailLen: -20 }),
    goose: bird({ body: '#fff', wing: '#E8E8E8', beak: '#F28A2E', leg: '#F28A2E', rx: 14, ry: 9.5, tailLen: -23,
      neck: '<ellipse cx="8" cy="-5" rx="3.6" ry="8" fill="#fff" transform="rotate(14 8 -5)"/>' }),
    hen: bird({ body: '#F4E7D3', wing: '#C98F58', beak: '#F2B94A', leg: '#F2B94A', tailLen: -24, tailc: '#8A5A30',
      crest: '<circle cx="9.5" cy="-13" r="2.4" fill="#E5483C"/><circle cx="12.5" cy="-14" r="2.6" fill="#E5483C"/><circle cx="15.4" cy="-12.6" r="2.2" fill="#E5483C"/>',
      extra: '<ellipse cx="17" cy="-2.6" rx="1.6" ry="2.6" fill="#E5483C"/>' }),
    pigeon: bird({ body: '#9AA5B1', head: '#7F8A97', wing: '#6B7683', beak: '#E0A58C', leg: '#D88A8A', tailLen: -22,
      neck: '<ellipse cx="6" cy="-3" rx="6" ry="5" fill="#6FA39B"/>' }),
    parrot: bird({ body: '#E5483C', head: '#E5483C', wing: '#2A9DDB', beak: '#F7D048', leg: '#8A8A8A', tailLen: -28, tailc: '#2A9DDB', belly: '#F26B5C',
      extra: '<circle cx="14" cy="-8" r="2.6" fill="#fff"/><circle cx="14.4" cy="-8.2" r="1.3" fill="' + D + '"/>' }),
    sparrow: bird({ body: '#B98A5E', head: '#A87848', wing: '#8A5A30', beak: '#E0A040', leg: '#C99A6B', belly: '#E8D5B8', rx: 11, ry: 7.6, tailLen: -21 }),
    peacock: '<path d="M-3 8 V14 M3 8 V14" stroke="#8A8A8A" stroke-width="2.2" stroke-linecap="round"/>' +
      '<g transform="translate(-10 -2)">' + [-50, -25, 0, 25, 50].map(function (r) {
        return '<g transform="rotate(' + (r - 90) + ')"><ellipse cx="14" cy="0" rx="13" ry="4.2" fill="#2A9D8F"/><circle cx="22" cy="0" r="3" fill="#F2C94C"/><circle cx="22" cy="0" r="1.4" fill="#2E5FA8"/></g>';
      }).join('') + '</g>' +
      '<ellipse cx="-1" cy="2" rx="11" ry="8" fill="#2E6FB5"/><ellipse cx="2" cy="5" rx="7" ry="4" fill="#2A9D8F"/>' +
      '<path d="M9 -2 Q12 -10 12 -14" stroke="#2E6FB5" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="12.5" cy="-14" r="4.2" fill="#2E6FB5"/><polygon points="16,-14.4 21,-13 16,-12" fill="#F2B94A"/>' +
      '<circle cx="13.5" cy="-15" r="1" fill="' + D + '"/><path d="M11 -18 L10.5 -22 M13 -18.5 L13.5 -22.5" stroke="#2E6FB5" stroke-width="1"/><circle cx="10.5" cy="-22.4" r="1.2" fill="#2A9D8F"/><circle cx="13.6" cy="-22.8" r="1.2" fill="#2A9D8F"/>',
    penguin: '<ellipse cx="-4" cy="14" rx="4" ry="1.8" fill="#F29A3D"/><ellipse cx="5" cy="14" rx="4" ry="1.8" fill="#F29A3D"/>' +
      '<ellipse cx="0" cy="2" rx="11" ry="14" fill="#2F3A4A"/><ellipse cx="2" cy="4" rx="7.4" ry="10.4" fill="#fff"/>' +
      '<ellipse cx="-11" cy="3" rx="3" ry="8" fill="#2F3A4A" transform="rotate(14 -11 3)"/><ellipse cx="11" cy="3" rx="3" ry="8" fill="#2F3A4A" transform="rotate(-14 11 3)"/>' +
      '<circle cx="3.6" cy="-8" r="1.5" fill="#fff"/><circle cx="4" cy="-8" r=".8" fill="' + D + '"/><circle cx="-1.6" cy="-8" r="1.5" fill="#fff"/><circle cx="-1.2" cy="-8" r=".8" fill="' + D + '"/>' +
      '<polygon points="4,-6 11,-4 4,-2.4" fill="#F29A3D"/>',
    kangaroo: '<path d="M-10 6 Q-26 8 -24 15 L-8 14 Z" fill="#B8703A"/><path d="M-6 8 L-14 14 L-2 14 Z" fill="#9A5A2C"/>' +
      '<ellipse cx="-2" cy="1" rx="10" ry="13" fill="#C98F58" transform="rotate(10 -2 1)"/><ellipse cx="2" cy="6" rx="6" ry="6.4" fill="#E8C69A"/>' +
      '<path d="M4 7 Q9 5 13 7" stroke="#B07A45" stroke-width="1.4" fill="none"/>' +
      '<path d="M5 -2 Q9 -1 11 3" stroke="#C98F58" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<circle cx="9" cy="-12" r="6.5" fill="#C98F58"/><ellipse cx="14" cy="-9.6" rx="4.4" ry="3.4" fill="#E8C69A"/><circle cx="17.4" cy="-10.4" r="1.2" fill="' + D + '"/>' +
      '<ellipse cx="6" cy="-20" rx="2.2" ry="6" fill="#C98F58" transform="rotate(-12 6 -20)"/><ellipse cx="11.6" cy="-19.4" rx="2.2" ry="6" fill="#C98F58" transform="rotate(12 11.6 -19.4)"/>' +
      '<circle cx="11" cy="-13" r="1.4" fill="' + D + '"/><circle cx="11.5" cy="-13.5" r=".45" fill="#fff"/>',
    crab: '<path d="M-14 6 L-20 12 M-10 8 L-15 14 M10 8 L15 14 M14 6 L20 12" stroke="#E5604A" stroke-width="2.4" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="3" rx="14" ry="9" fill="#EF6B53"/><ellipse cx="0" cy="5" rx="9" ry="4" fill="#F59A86"/>' +
      '<path d="M-13 -2 Q-22 -6 -20 -13" stroke="#E5604A" stroke-width="2.6" fill="none"/><path d="M13 -2 Q22 -6 20 -13" stroke="#E5604A" stroke-width="2.6" fill="none"/>' +
      '<path d="M-24 -13 Q-20 -22 -16 -13 L-20 -15 Z" fill="#E5604A"/><path d="M16 -13 Q20 -22 24 -13 L20 -15 Z" fill="#E5604A"/>' +
      '<path d="M-4 -4 V-10 M4 -4 V-10" stroke="#E5604A" stroke-width="1.6"/><circle cx="-4" cy="-11" r="2.4" fill="#fff"/><circle cx="4" cy="-11" r="2.4" fill="#fff"/><circle cx="-4" cy="-11" r="1.1" fill="' + D + '"/><circle cx="4" cy="-11" r="1.1" fill="' + D + '"/>',

    /* แมลง */
    beetle: '<path d="M-9 5 L-14 11 M-1 7 L-3 14 M7 5 L12 11 M-9 -2 L-15 -4" stroke="#2E2E2E" stroke-width="1.8" stroke-linecap="round"/>' +
      '<ellipse cx="-2" cy="1" rx="12" ry="9" fill="#3E7A5A"/><path d="M-2 -8 V10" stroke="#2C5A42" stroke-width="1.4"/>' +
      '<ellipse cx="-8" cy="-1" rx="3" ry="4" fill="#fff" fill-opacity=".18"/>' +
      '<circle cx="12" cy="0" r="5" fill="#2E2E2E"/><path d="M14 -4 Q18 -9 20 -7 M15 -2 Q20 -4 21 -2" stroke="#2E2E2E" stroke-width="1.2" fill="none"/>' +
      '<circle cx="14" cy="-1.4" r="1.1" fill="#fff"/>',
    spider: '<path d="M-6 1 L-16 -7 L-21 4 M-5 3 L-14 3 L-18 12 M5 3 L14 3 L18 12 M6 1 L16 -7 L21 4" stroke="#3A2E4A" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="-4" cy="2" r="9" fill="#4A3A5E"/><circle cx="-6" cy="-1" r="3" fill="#E5483C" fill-opacity=".85"/>' +
      '<circle cx="8" cy="0" r="5.4" fill="#4A3A5E"/><circle cx="10.5" cy="-1.8" r="1.4" fill="#fff"/><circle cx="10.8" cy="-1.8" r=".7" fill="' + D + '"/><circle cx="7.6" cy="-2.4" r="1.2" fill="#fff"/><circle cx="7.9" cy="-2.4" r=".6" fill="' + D + '"/>',
    silkworm: spots('#F7F2E4', [[-18, 4, 5], [-11, 3, 5.6], [-4, 2, 6], [3, 1, 6], [10, 0, 6.4]]) +
      '<path d="M-15 8 V12 M-8 8 V12 M0 8 V12" stroke="#E3DCC6" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="15" cy="-3" r="6.6" fill="#F7F2E4"/><circle cx="17.6" cy="-4.4" r="1.4" fill="' + D + '"/><path d="M14 -9 Q12 -14 9 -13 M17 -9 Q19 -14 22 -13" stroke="#B8AC8C" stroke-width="1.3" fill="none"/>' +
      '<path d="M-14 -2 V4 M-7 -3 V3 M0 -4 V2 M7 -5 V1" stroke="#E3DCC6" stroke-width="1"/>',
    wasp: '<g transform="translate(0 -4)"><g class="fw"><ellipse cx="-2" cy="-4" rx="9" ry="4.4" fill="#fff" fill-opacity=".75" stroke="#CFE0EA" stroke-width=".7" transform="rotate(-25 -2 -4)"/></g></g>' +
      '<ellipse cx="-3" cy="2" rx="11" ry="6.4" fill="#F7C531"/><path d="M-9 -3 V7 M-3 -4 V8 M3 -3 V7" stroke="#2E2E2E" stroke-width="2.6"/>' +
      '<polygon points="-14,2 -21,2 -14,4.4" fill="#2E2E2E"/><circle cx="10" cy="0" r="5" fill="#E8A21F"/><circle cx="12.4" cy="-1.4" r="1.3" fill="' + D + '"/>' +
      '<path d="M12 -4 Q15 -9 18 -8" stroke="#2E2E2E" stroke-width="1.2" fill="none"/>',
    moth: '<g class="fw"><ellipse cx="-9" cy="-3" rx="11" ry="7.4" fill="#D9C2A0" stroke="#B8A07C" stroke-width=".8" transform="rotate(-20 -9 -3)"/><circle cx="-12" cy="-4" r="2.6" fill="#8A6A44" fill-opacity=".6"/></g>' +
      '<g class="fw"><ellipse cx="9" cy="-3" rx="11" ry="7.4" fill="#D9C2A0" stroke="#B8A07C" stroke-width=".8" transform="rotate(20 9 -3)"/><circle cx="12" cy="-4" r="2.6" fill="#8A6A44" fill-opacity=".6"/></g>' +
      '<ellipse cx="0" cy="3" rx="3.4" ry="9" fill="#9A7B58"/><circle cx="0" cy="-7" r="3" fill="#8A6A44"/><path d="M-1 -9 Q-5 -15 -8 -14 M1 -9 Q5 -15 8 -14" stroke="#6A4E30" stroke-width="1" fill="none"/>',
    bat: '<g class="fw"><path d="M-3 0 Q-12 -14 -24 -8 Q-20 -4 -22 2 Q-14 -2 -12 6 Q-8 0 -3 4 Z" fill="#5B4A78"/></g>' +
      '<g class="fw"><path d="M3 0 Q12 -14 24 -8 Q20 -4 22 2 Q14 -2 12 6 Q8 0 3 4 Z" fill="#5B4A78"/></g>' +
      '<ellipse cx="0" cy="3" rx="5.4" ry="8" fill="#3E3256"/><circle cx="0" cy="-6" r="5" fill="#3E3256"/>' +
      '<polygon points="-5,-9 -4,-16 -1,-10" fill="#3E3256"/><polygon points="1,-10 4,-16 5,-9" fill="#3E3256"/>' +
      '<circle cx="-2" cy="-6" r="1.2" fill="#FFE08A"/><circle cx="2" cy="-6" r="1.2" fill="#FFE08A"/>',
    dragon: '<path d="M-14 4 Q-26 6 -24 -2 Q-22 -6 -18 -3" stroke="#6CBD55" stroke-width="3.6" fill="none" stroke-linecap="round"/><polygon points="-25,-3 -29,-7 -23,-6" fill="#E5483C"/>' +
      '<g transform="translate(-2 -6)"><g class="fw"><path d="M0 0 Q-10 -18 -22 -12 Q-16 -8 -18 -2 Q-10 -6 -6 2 Z" fill="#F29A3D" fill-opacity=".92" stroke="#D97A1E" stroke-width=".8"/></g></g>' +
      '<ellipse cx="-2" cy="3" rx="13" ry="8.6" fill="#6CBD55"/><ellipse cx="0" cy="6" rx="8" ry="4" fill="#F2E08A"/>' +
      '<path d="M-6 12 V15 M4 12 V15" stroke="#5AA845" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="12" cy="-4" r="7.4" fill="#6CBD55"/><ellipse cx="18" cy="-2" rx="4.4" ry="3.4" fill="#8FD36E"/>' +
      '<polygon points="8,-9 8,-16 12,-10" fill="#F2E08A"/><polygon points="13,-10 15,-16 17,-9" fill="#F2E08A"/>' +
      '<circle cx="14.2" cy="-6.4" r="1.6" fill="' + D + '"/><circle cx="14.7" cy="-6.9" r=".5" fill="#fff"/><circle cx="21" cy="-3" r=".8" fill="#4A8A3A"/>',

    /* สัตว์น้ำในชาม */
    clownfish: tank('<g transform="translate(0 3) scale(1.1)"><polygon points="-5,0 -13,-5 -13,5" fill="#FF8A2E"/><ellipse cx="1" cy="0" rx="8.4" ry="5.6" fill="#FF8A2E"/><path d="M-2 -5 V5 M5 -5 V5" stroke="#fff" stroke-width="2.4"/><path d="M-1 -5.4 Q2 -9 6 -5" fill="#FF8A2E"/><circle cx="6" cy="-1" r="1.5" fill="#fff"/><circle cx="6.4" cy="-1" r=".8" fill="' + D + '"/></g>'),
    seaturtle: tank('<g transform="translate(0 3) scale(1.05)"><ellipse cx="-2" cy="6" rx="5" ry="2.4" fill="#6FA86A" transform="rotate(-18 -2 6)"/><ellipse cx="0" cy="0" rx="9" ry="6.4" fill="#5E9A62"/><path d="M-4 -5 L-6 1 L-2 5 M3 -5 L5 1 L1 5" stroke="#3E7A44" stroke-width="1" fill="none"/><ellipse cx="9" cy="-2" rx="4.4" ry="3.4" fill="#8FC27A"/><circle cx="10.4" cy="-3" r="1" fill="' + D + '"/><ellipse cx="-3" cy="-6" rx="5" ry="2.4" fill="#6FA86A" transform="rotate(18 -3 -6)"/></g>'),
    octopus: tank('<g transform="translate(0 2)"><path d="M-7 3 Q-11 10 -6 12 M-3 4 Q-4 12 0 12 M2 4 Q4 12 8 11 M6 3 Q12 8 10 12" stroke="#C86AA8" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="0" cy="-3" r="8" fill="#D77AB8"/><circle cx="-3" cy="-4" r="1.6" fill="#fff"/><circle cx="3" cy="-4" r="1.6" fill="#fff"/><circle cx="-3" cy="-4" r=".8" fill="' + D + '"/><circle cx="3" cy="-4" r=".8" fill="' + D + '"/><path d="M-2 0 Q0 2 2 0" stroke="#A8508A" stroke-width="1" fill="none"/></g>'),
    seahorse: tank('<g transform="translate(0 2)"><path d="M1 -9 Q8 -8 6 -1 Q4 5 -2 6 Q-8 7 -5 11 Q-3 13 0 11" stroke="#F2B94A" stroke-width="4.4" fill="none" stroke-linecap="round"/><circle cx="1" cy="-9" r="4.2" fill="#F2B94A"/><path d="M4 -10 L10 -9 L4 -7.6" fill="#F2B94A"/><circle cx="1.6" cy="-10" r="1" fill="' + D + '"/><path d="M-1 -12 L-3 -15 M1 -13 L1 -16" stroke="#E5A92E" stroke-width="1.2"/></g>'),
    dolphin: tank('<g transform="translate(0 2) scale(.95)"><path d="M-12 -2 Q-6 -10 6 -6 Q12 -4 15 -6 L13 -1 Q8 3 0 4 Q-8 6 -12 -2 Z" fill="#6FA8DC"/><path d="M-12 -2 L-17 -7 L-15 0 L-17 4 Z" fill="#5A93C8"/><path d="M-1 -8 L2 -13 L4 -7 Z" fill="#5A93C8"/><path d="M-3 1 Q2 7 6 3" fill="#DCEBF7"/><circle cx="8" cy="-3" r="1.1" fill="' + D + '"/></g>')
  };

  /* ---------- พฤติกรรม: [ชนิด, ตัวเลือก] ---------- */
  const g = (speed, wobble, bob, tilt, y) => ['crawl', { speed: speed, wobble: wobble, bob: bob, tilt: tilt, y: y }];
  const MOVE = {
    cat: g(14, 11, 1.2, 2, 396), dog: g(15, 12, 1.4, 3, 396), pig: g(9, 8, 1, 2, 398), calf: g(8, 6, 1, 1.4, 394),
    lamb: g(9, 8, 1.4, 2.4, 398), zebra: g(11, 8, 1, 1.6, 392), pony: g(13, 9, 1.2, 1.6, 392), panda: g(6, 5, .8, 1.4, 396),
    bear: g(7, 6, .9, 1.6, 396), fox: g(14, 11, 1, 2, 396), monkey: g(12, 10, 1.6, 3, 396), elephant: g(5, 4, .6, 1, 394),
    giraffe: g(6, 4, .8, 1, 392), koala: g(5, 4, .6, 1, 398), mouse: g(18, 16, .8, 2, 402), hamster: g(10, 12, .8, 2, 402),
    otter: g(12, 10, 1, 3, 400), unicorn: g(10, 8, 1, 1.6, 392), duck: g(10, 12, 1.6, 4, 400), goose: g(9, 9, 1.4, 3, 398),
    hen: g(12, 14, 1.8, 4, 398), peacock: g(7, 6, .8, 1.4, 398), penguin: g(6, 10, 1.4, 5, 396), crab: g(10, 16, .5, 2, 404),
    beetle: g(8, 14, .5, 2, 404), spider: g(11, 18, .6, 2, 404), silkworm: g(4, 5, 1.2, 1, 406),
    kangaroo: ['hop', { dist: 36, dur: .5, h: 22, w0: 1, w1: 3, y: 394 }],
    pigeon: ['fly', { cx: 200, ax: 120, cy: 120, ay: 28, sp: .26, flap: 7, fmin: .3, rot: 6 }],
    parrot: ['fly', { cx: 190, ax: 140, cy: 190, ay: 36, sp: .22, flap: 6, fmin: .3, rot: 5 }],
    sparrow: ['fly', { cx: 210, ax: 110, cy: 230, ay: 40, sp: .5, flap: 14, fmin: .25, rot: 8 }],
    wasp: ['fly', { cx: 200, ax: 130, cy: 170, ay: 45, sp: .8, flap: 40, fmin: .35, rot: 10 }],
    moth: ['fly', { cx: 200, ax: 120, cy: 250, ay: 30, sp: .2, flap: 8, fmin: .25, rot: 10 }],
    bat: ['fly', { cx: 200, ax: 140, cy: 100, ay: 34, sp: .45, flap: 10, fmin: .2, rot: 12 }],
    dragon: ['fly', { cx: 200, ax: 120, cy: 90, ay: 24, sp: .18, flap: 5, fmin: .25, rot: 6 }],
    clownfish: ['tank', {}], seaturtle: ['tank', {}], octopus: ['tank', {}], seahorse: ['tank', {}], dolphin: ['tank', {}]
  };

  window.AnimalsMore = { ART: ART, MOVE: MOVE };
})();
