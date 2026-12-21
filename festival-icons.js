/* ============================================================================
   festival-icons.js  -  Forever Living by Muhd Isa
   A small set of refined vector icons for the festival themes. They replace the emoji that used to
   appear on product cards, the ground strip and the greeting pill, so the look is the same on every
   phone and computer: polished gold, enamel and jewel tones instead of cartoon faces.
   Usage:  FestivalIcons.html('🎄', 28)  ->  inline <svg> string      (accepts the old emoji or a key such as 'tree')
   ============================================================================ */
const FestivalIcons = (() => {
    const G = { gold: 'url(#flg-gold)', red: 'url(#flg-red)', green: 'url(#flg-green)', white: 'url(#flg-white)', orange: 'url(#flg-orange)',
        pink: 'url(#flg-pink)', purple: 'url(#flg-purple)', blue: 'url(#flg-blue)', brown: 'url(#flg-brown)', cream: 'url(#flg-cream)' };
    const RIM = 'stroke="#8a6a12" stroke-opacity=".55" stroke-width=".9" stroke-linejoin="round"';
    const HI = 'fill="#fff" fill-opacity=".38"';   // soft highlight

    function star(cx, cy, outer, inner, points, rot) {
        let d = '';
        for (let i = 0; i < points * 2; i++) {
            const r = i % 2 ? inner : outer, a = (rot || -Math.PI / 2) + i * Math.PI / points;
            d += (i ? 'L' : 'M') + (cx + Math.cos(a) * r).toFixed(2) + ' ' + (cy + Math.sin(a) * r).toFixed(2);
        }
        return d + 'Z';
    }
    function petals(cx, cy, n, len, wid, fill, rot) {
        let out = '';
        for (let i = 0; i < n; i++) {
            const a = (rot || 0) + i * 360 / n;
            out += '<ellipse cx="' + cx + '" cy="' + (cy - len / 2) + '" rx="' + wid + '" ry="' + len / 2 + '" fill="' + fill + '" ' + RIM + ' transform="rotate(' + a + ' ' + cx + ' ' + cy + ')"/>';
        }
        return out;
    }
    const lantern = (body) => '<path d="M24 3v5" stroke="#8a6a12" stroke-width="1.6" stroke-linecap="round"/>' +
        '<rect x="15" y="7" width="18" height="4.5" rx="1.6" fill="' + G.gold + '" ' + RIM + '/>' +
        '<ellipse cx="24" cy="24" rx="13" ry="12.5" fill="' + body + '" ' + RIM + '/>' +
        '<path d="M24 11.5c-4.6 3-4.6 22 0 25M24 11.5c4.6 3 4.6 22 0 25" fill="none" stroke="#ffe08a" stroke-opacity=".7" stroke-width="1"/>' +
        '<rect x="15" y="36" width="18" height="4" rx="1.6" fill="' + G.gold + '" ' + RIM + '/>' +
        '<path d="M20 40l-1 6M24 40v7M28 40l1 6" stroke="#e0b63a" stroke-width="1.4" stroke-linecap="round"/>' +
        '<ellipse cx="19" cy="19" rx="3" ry="5" ' + HI + ' transform="rotate(18 19 19)"/>';
    const balloon = (fill) => '<ellipse cx="24" cy="19" rx="12" ry="14.5" fill="' + fill + '" ' + RIM + '/>' +
        '<path d="M21.5 33.5h5l-2.5 3.2z" fill="' + fill + '" ' + RIM + '/>' +
        '<path d="M24 37c-3 3 3 5 0 8" fill="none" stroke="#8a6a12" stroke-opacity=".7" stroke-width="1.2" stroke-linecap="round"/>' +
        '<ellipse cx="18.5" cy="13" rx="3.2" ry="5.5" ' + HI + ' transform="rotate(20 18.5 13)"/>';

    const ICONS = {
        tree: '<path d="M24 5l9 12h-4l8 11h-5l9 12H7l9-12h-5l8-11h-4z" fill="' + G.green + '" ' + RIM + '/>' +
            '<rect x="21" y="40" width="6" height="5" rx="1" fill="' + G.brown + '"/>' +
            '<path d="M24 2.2l1.4 2.9 3.1.4-2.3 2.2.6 3.1L24 9.2l-2.8 1.6.6-3.1-2.3-2.2 3.1-.4z" fill="' + G.gold + '" ' + RIM + '/>' +
            '<circle cx="19" cy="25" r="1.7" fill="#ff5a5a"/><circle cx="28.5" cy="33" r="1.7" fill="#ffd34d"/><circle cx="17" cy="36" r="1.5" fill="#fff"/><circle cx="27" cy="19.5" r="1.5" fill="#fff"/>',
        bauble: '<rect x="20.5" y="3" width="7" height="6" rx="1.4" fill="' + G.gold + '" ' + RIM + '/><path d="M24 3v-1.5" stroke="#8a6a12" stroke-width="1.5" stroke-linecap="round"/>' +
            '<circle cx="24" cy="26" r="16.5" fill="' + G.red + '" ' + RIM + '/>' +
            '<path d="M9 28c5 3.5 25 3.5 30 0" fill="none" stroke="#ffe08a" stroke-opacity=".8" stroke-width="1.6"/>' +
            '<path d="M10.5 22c5-2.8 22-2.8 27 0" fill="none" stroke="#ffe08a" stroke-opacity=".5" stroke-width="1"/>' +
            '<ellipse cx="17.5" cy="18" rx="4" ry="6" ' + HI + ' transform="rotate(28 17.5 18)"/>',
        star5: '<path d="' + star(24, 25.5, 21, 9.2, 5) + '" fill="' + G.gold + '" ' + RIM + '/><path d="' + star(24, 25.5, 12.5, 5.4, 5) + '" fill="#fff" fill-opacity=".35"/>',
        gift: '<rect x="7" y="20" width="34" height="23" rx="3" fill="' + G.red + '" ' + RIM + '/><rect x="5" y="14" width="38" height="9" rx="2.5" fill="' + G.red + '" ' + RIM + '/>' +
            '<rect x="21" y="14" width="6" height="29" fill="' + G.gold + '"/>' +
            '<path d="M24 14c-3-9-12-9-10-3.5 1.4 4 7 3.5 10 3.5zM24 14c3-9 12-9 10-3.5-1.4 4-7 3.5-10 3.5z" fill="none" stroke="#d4af37" stroke-width="2.4" stroke-linejoin="round"/>' +
            '<rect x="9" y="22" width="6" height="14" rx="3" ' + HI + '/>',
        bell: '<path d="M24 5c-8 0-12 6-12 14 0 8-4 9-5 12h34c-1-3-5-4-5-12 0-8-4-14-12-14z" fill="' + G.gold + '" ' + RIM + '/>' +
            '<circle cx="24" cy="5" r="2.4" fill="' + G.gold + '" ' + RIM + '/><path d="M7 31h34" stroke="#8a6a12" stroke-opacity=".5" stroke-width="1.2"/>' +
            '<path d="M20 36a4.2 4.2 0 008.4 0z" fill="' + G.gold + '" ' + RIM + '/><path d="M16 12c-3 4-3.5 8-3.5 12" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.6" stroke-linecap="round"/>',
        snowflake: '<g stroke="url(#flg-white)" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M24 4v40M6.7 14l34.6 20M6.7 34l34.6-20"/>' +
            '<path d="M20 8l4 4 4-4M20 40l4-4 4 4M9 20.5l5.5 1-1.5 5.3M39 27.5l-5.5-1 1.5-5.3M9 27.5l5.5-1-1.5-5.3M39 20.5l-5.5 1 1.5 5.3"/></g><circle cx="24" cy="24" r="3" fill="#fff"/>',
        crescent: '<path d="M33 6a19 19 0 1 0 8 30 15 15 0 0 1-8-30z" fill="' + G.gold + '" ' + RIM + '/><path d="' + star(34, 16, 5.8, 2.4, 5) + '" fill="' + G.gold + '" ' + RIM + '/>' +
            '<path d="M14 14c-4 5-4 13-1 18" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/>',
        ketupat: '<path d="M24 3l19 21-19 21L5 24z" fill="' + G.green + '" ' + RIM + '/><g stroke="#d9f5c8" stroke-opacity=".75" stroke-width="1.2" fill="none"><path d="M14.5 13.5l19 21M33.5 13.5l-19 21M9.8 19l19 21M38.2 19l-19 21M9.8 29l19-21M38.2 29l-19-21"/></g>' +
            '<path d="M24 3v-1M20 45l-1 3M28 45l1 3" stroke="#8a6a12" stroke-width="1.6" stroke-linecap="round"/>',
        lanternRed: lantern(G.red),
        lanternOrange: lantern(G.orange),
        envelope: '<rect x="9" y="4" width="30" height="40" rx="3.5" fill="' + G.red + '" ' + RIM + '/><path d="M9 7.5c0 10 30 10 30 0" fill="#b30020" stroke="#ffd34d" stroke-opacity=".8" stroke-width="1"/>' +
            '<circle cx="24" cy="24.5" r="7" fill="' + G.gold + '" ' + RIM + '/><path d="M24 19.5v10M20 23h8M20.5 26.5h7" stroke="#b30020" stroke-width="1.6" stroke-linecap="round"/>' +
            '<rect x="11.5" y="10" width="3.2" height="30" rx="1.6" ' + HI + '/>',
        orange: '<circle cx="24" cy="27" r="16" fill="' + G.orange + '" ' + RIM + '/><path d="M24 11c0-3 3-6 7-6 0 4-3 6-7 6z" fill="' + G.green + '" ' + RIM + '/><path d="M24 11v-3" stroke="#6b3a0c" stroke-width="1.6" stroke-linecap="round"/>' +
            '<ellipse cx="17.5" cy="21" rx="3.6" ry="5.4" ' + HI + ' transform="rotate(28 17.5 21)"/>',
        coin: '<circle cx="24" cy="24" r="19.5" fill="' + G.gold + '" ' + RIM + '/><circle cx="24" cy="24" r="15" fill="none" stroke="#8a6a12" stroke-opacity=".45" stroke-width="1.2"/>' +
            '<rect x="19" y="19" width="10" height="10" rx="1.2" fill="#6b4f0a" fill-opacity=".85"/><path d="M12 14c3-4 8-6 12-6" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.4" stroke-linecap="round"/>',
        vel: '<path d="M24 2c6 6 7 14 0 22C17 16 18 8 24 2z" fill="' + G.gold + '" ' + RIM + '/><path d="M24 6v17" stroke="#8a6a12" stroke-opacity=".5" stroke-width="1.2"/>' +
            '<rect x="22.4" y="23" width="3.2" height="22" rx="1.4" fill="' + G.gold + '" ' + RIM + '/><path d="M15 27h18" stroke="#d4af37" stroke-width="3" stroke-linecap="round"/>' +
            '<path d="M13 31a11 11 0 0 0 22 0" fill="none" stroke="#d4af37" stroke-width="2.2" stroke-linecap="round"/>',
        diya: '<path d="M24 4c5 5 6 10 0 15-6-5-5-10 0-15z" fill="url(#flg-orange)" stroke="#b34700" stroke-opacity=".4" stroke-width=".8"/><path d="M24 9c2 2.4 2.4 4.6 0 6.8-2.4-2.2-2-4.4 0-6.8z" fill="#fff6c2"/>' +
            '<path d="M5 24h38c0 9-8 16-19 16S5 33 5 24z" fill="' + G.gold + '" ' + RIM + '/><path d="M5 24c8 4 30 4 38 0" fill="none" stroke="#8a6a12" stroke-opacity=".55" stroke-width="1.2"/>' +
            '<ellipse cx="14" cy="29" rx="2.5" ry="4" ' + HI + ' transform="rotate(35 14 29)"/>',
        marigold: petals(24, 24, 10, 17, 5.2, G.orange, 0) + petals(24, 24, 8, 12, 4.2, 'url(#flg-gold)', 22) + '<circle cx="24" cy="24" r="4.2" fill="#b34700"/><circle cx="22.8" cy="22.8" r="1.4" fill="#fff" fill-opacity=".5"/>',
        hibiscus: petals(24, 24, 5, 20, 8.5, G.red, 0) + '<path d="M24 24c0-6 2-10 5-13" stroke="#ffd34d" stroke-width="1.8" stroke-linecap="round" fill="none"/><circle cx="29.5" cy="10.5" r="2.2" fill="#ffd34d"/>' +
            '<circle cx="24" cy="24" r="3.4" fill="#7a0016"/>',
        star14: '<circle cx="24" cy="24" r="21" fill="' + G.blue + '" ' + RIM + '/><path d="' + star(24, 24, 17, 9.5, 14) + '" fill="' + G.gold + '" ' + RIM + '/><circle cx="24" cy="24" r="4" fill="#d90429"/>',
        balloonRed: balloon(G.red), balloonBlue: balloon(G.blue), balloonGold: balloon(G.gold),
        moon: '<circle cx="24" cy="24" r="20" fill="' + G.cream + '" ' + RIM + '/><circle cx="17" cy="19" r="4.2" fill="#d9c58a" fill-opacity=".55"/><circle cx="29.5" cy="28" r="5.5" fill="#d9c58a" fill-opacity=".45"/><circle cx="21" cy="33" r="2.4" fill="#d9c58a" fill-opacity=".5"/>' +
            '<ellipse cx="15.5" cy="14" rx="4.5" ry="7" ' + HI + ' transform="rotate(35 15.5 14)"/>',
        mooncake: '<circle cx="24" cy="24" r="20" fill="' + G.brown + '" ' + RIM + '/><circle cx="24" cy="24" r="15" fill="none" stroke="#f3d8a0" stroke-opacity=".7" stroke-width="1.2"/>' +
            '<path d="' + star(24, 24, 9, 4, 8) + '" fill="none" stroke="#f3d8a0" stroke-opacity=".85" stroke-width="1.3"/><circle cx="24" cy="24" r="2.2" fill="#f3d8a0" fill-opacity=".9"/>' +
            '<path d="M24 4.5v6M24 37.5v6M4.5 24h6M37.5 24h6" stroke="#f3d8a0" stroke-opacity=".6" stroke-width="1.2" stroke-linecap="round"/><ellipse cx="15" cy="14.5" rx="3.6" ry="6" ' + HI + ' transform="rotate(40 15 14.5)"/>',
        champagne: '<path d="M12 4h12l-1 9c-.5 6-3 9-5 10v15h6v3H11v-3h6V23c-2-1-4.5-4-5-10z" transform="translate(-1 0)" fill="url(#flg-cream)" stroke="#8a6a12" stroke-opacity=".5" stroke-width=".9" stroke-linejoin="round"/>' +
            '<path d="M13.5 12h9l-.3 4c-.3 4-2 6-4.2 6s-4-2-4.2-6z" fill="url(#flg-gold)" fill-opacity=".85"/><circle cx="18" cy="9" r="1" fill="#fff"/><circle cx="21" cy="7" r=".8" fill="#fff"/>' +
            '<path d="M29 12h12l-1 9c-.5 6-3 9-5 10v10h6v3H28v-3h6V31c-2-1-4.5-4-5-10z" transform="translate(0 0)" fill="url(#flg-cream)" stroke="#8a6a12" stroke-opacity=".5" stroke-width=".9" stroke-linejoin="round"/>' +
            '<path d="M30.5 19h9l-.3 3c-.3 4-2 6-4.2 6s-4-2-4.2-6z" fill="url(#flg-gold)" fill-opacity=".85"/><circle cx="34" cy="16" r="1" fill="#fff"/>',
        burst: '<path d="' + star(24, 24, 21, 8, 12, 0) + '" fill="' + G.gold + '" ' + RIM + '/><path d="' + star(24, 24, 12, 5, 12, 0.26) + '" fill="#fff" fill-opacity=".55"/>' +
            '<circle cx="24" cy="24" r="4" fill="#fff"/><circle cx="8" cy="8" r="2" fill="#ff6b6b"/><circle cx="40" cy="9" r="2" fill="#5ec8ff"/><circle cx="41" cy="39" r="2" fill="#b388ff"/><circle cx="8" cy="40" r="2" fill="#6fdc8c"/>',
        heart: '<path d="M24 43C8 31 4 22 4 15 4 9 8.5 5 14 5c4 0 8 2.5 10 6.5C26 7.5 30 5 34 5c5.5 0 10 4 10 10 0 7-4 16-20 28z" fill="' + G.red + '" ' + RIM + '/><ellipse cx="14" cy="15" rx="3.4" ry="5.5" ' + HI + ' transform="rotate(35 14 15)"/>',
        rose: '<path d="M24 24c0 8 0 16-2 22" stroke="#1f8a4c" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M23.5 36c-6-1-9-4-9-8 5 0 8 3 9 8z" fill="' + G.green + '" ' + RIM + '/>' +
            '<circle cx="24" cy="17" r="13" fill="' + G.red + '" ' + RIM + '/><path d="M24 17c-4-1-6 3-3 5s7 0 6-5c-1-4-8-4-9 1" fill="none" stroke="#ffb3b3" stroke-opacity=".8" stroke-width="1.4" stroke-linecap="round"/>' +
            '<path d="M13 15c2-6 8-9 14-8" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2.2" stroke-linecap="round"/>',
        letter: '<rect x="4" y="9" width="40" height="30" rx="4" fill="' + G.pink + '" ' + RIM + '/><path d="M5 11l19 15 19-15" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.8" stroke-linejoin="round"/>' +
            '<path d="M24 31c-6-4-7-7-7-9 0-2 1.6-3.4 3.4-3.4 1.6 0 2.9 1 3.6 2.4.7-1.4 2-2.4 3.6-2.4 1.8 0 3.4 1.4 3.4 3.4 0 2-1 5-7 9z" fill="' + G.red + '" transform="translate(0 2) scale(1)"/>',
        lotus: '<path d="M24 41C12 38 4 30 3 20c8 1 15 6 21 21z" fill="url(#flg-pink)" ' + RIM + '/><path d="M24 41C36 38 44 30 45 20c-8 1-15 6-21 21z" fill="url(#flg-pink)" ' + RIM + '/>' +
            '<path d="M24 42C15 35 12 22 17 8c5 6 8 18 7 34z" fill="url(#flg-pink)" ' + RIM + '/><path d="M24 42C33 35 36 22 31 8c-5 6-8 18-7 34z" fill="url(#flg-pink)" ' + RIM + '/>' +
            '<path d="M24 43C18 34 18 17 24 4c6 13 6 30 0 39z" fill="url(#flg-white)" ' + RIM.replace('#8a6a12', '#d6336c') + '/><path d="M4 42c8 5 32 5 40 0-9 2.2-31 2.2-40 0z" fill="url(#flg-green)" ' + RIM + '/>' +
            '<ellipse cx="22" cy="20" rx="1.4" ry="7" ' + HI + '/>',
        dove: '<path d="M6 30c6-1 10-4 13-9 3-5 8-8 15-7-2 3-3 5-3 7 4 0 7 1 9 4-3 0-6 0-8 1-1 7-7 13-17 13-4 0-7-2-9-9z" fill="' + G.white + '" ' + RIM.replace('#8a6a12', '#7a8aa0') + '/><path d="M30 21c-3 1-5 4-5 8" fill="none" stroke="#9fb0c6" stroke-width="1.4"/><circle cx="35.5" cy="17.5" r="1.1" fill="#34445a"/><path d="M40 20l4 1.6-4 1.4z" fill="#ffb347"/>'
    };

    // The emoji the theme files used to contain, and the icon that replaces each one.
    const EMOJI = {
        '🎄': 'tree', '⛄': 'snowflake', '🎁': 'gift', '🔔': 'bell', '⭐': 'star5', '🌙': 'crescent', '🕌': 'crescent', '🏮': 'lanternRed',
        '🧧': 'envelope', '🍊': 'orange', '🪙': 'coin', '🔱': 'vel', '🪔': 'diya', '🌼': 'marigold', '🌺': 'hibiscus', '🎈': 'balloonRed',
        '🥮': 'mooncake', '🌕': 'moon', '🥂': 'champagne', '🍾': 'champagne', '🎉': 'burst', '🎊': 'burst', '💖': 'heart', '💕': 'heart',
        '🌹': 'rose', '💌': 'letter', '🪷': 'lotus', '🕊️': 'dove', '🇲🇾': 'star14'
    };
    // A few emoji look better in a different colour depending on the festival (e.g. lanterns are orange for Mid-Autumn).
    const VARIANT = { MooncakeFestival: { '🏮': 'lanternOrange' }, Vesak: { '🏮': 'lanternOrange' }, GrandOpening: { '🎈': 'balloonGold' }, NationalDay: { '🎈': 'balloonBlue' }, MalaysiaDay: { '🎈': 'balloonBlue' } };

    const DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
        grad('gold', ['#fff3b8', '#e6c25a', '#b8892a', '#8a6a12']) + grad('red', ['#ff7b7b', '#e0112f', '#8e0019']) + grad('green', ['#7be09a', '#2a9d58', '#0b4b27']) +
        grad('white', ['#ffffff', '#eaf0f7', '#b9c6d6']) + grad('orange', ['#ffd98a', '#ff9a1f', '#c25400']) + grad('pink', ['#ffe3ef', '#ff8fb8', '#d6336c']) +
        grad('purple', ['#d7b8ff', '#7a3fc4', '#3a1766']) + grad('blue', ['#a6d4ff', '#2f78d9', '#123f86']) + grad('brown', ['#e0a35c', '#a8621f', '#5e330c']) +
        grad('cream', ['#fffdf2', '#f6ecc8', '#d9c58a']) + '</defs></svg>';
    function grad(id, stops) {
        return '<linearGradient id="flg-' + id + '" x1="0" y1="0" x2="1" y2="1">' + stops.map((c, i) => '<stop offset="' + (i / (stops.length - 1)).toFixed(2) + '" stop-color="' + c + '"/>').join('') + '</linearGradient>';
    }
    let mounted = false;
    function mount() {
        if (mounted || typeof document === 'undefined' || !document.body) return;
        mounted = true;
        const host = document.createElement('div'); host.id = 'fl-icon-defs'; host.setAttribute('aria-hidden', 'true'); host.innerHTML = DEFS;
        document.body.appendChild(host);
    }
    function key(name, theme) {
        const v = theme && VARIANT[theme] && VARIANT[theme][name];
        return v || ICONS[name] && name || EMOJI[name] && (EMOJI[name]) || null;
    }
    function html(name, size, theme) {
        mount();
        const k = key(name, theme) || 'star5';
        const body = ICONS[k] || ICONS.star5;
        const px = size || 28;
        return '<svg class="fl-icon" viewBox="0 0 48 48" width="' + px + '" height="' + px + '" aria-hidden="true" focusable="false">' + body + '</svg>';
    }
    return { html, mount, has: n => !!key(n), keys: () => Object.keys(ICONS) };
})();
