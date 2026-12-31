const colors = ['#CA505F', '#3857B9', '#4b3593', '#eac553', '#D87036', '#888888'];
const container = document.getElementById('circle-container');
let weights = new Array(colors.length).fill(1 / colors.length);
const textWall = document.getElementById('textwall');
const blueBand = document.getElementById('blue-band');
const aboutPanel = document.getElementById('about');
const aboutScroll = aboutPanel.querySelector('.about-scroll');
const tracks = document.getElementById('tracks');
const notes = [...aboutPanel.querySelectorAll('.note')];
let filterTimer;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function reduceWeight(weights, index) {
    const reductionFactor = 0.5;
    weights[index] *= reductionFactor;
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    return weights.map(w => w / totalWeight);
}

function getRandomColor() {
    const rnd = Math.random();
    let cumulativeWeight = 0;
    for (let i = 0; i < weights.length; i++) {
        cumulativeWeight += weights[i];
        if (rnd <= cumulativeWeight) {
            weights = reduceWeight(weights, i);
            return colors[i];
        }
    }
    return colors[colors.length - 1];
}

function createCircles() {
    container.innerHTML = '';
    const circleDiameter = 10 * window.innerHeight / 100;
    const rows = Math.ceil(window.innerHeight / circleDiameter) + 1;
    const cols = Math.ceil(window.innerWidth / circleDiameter) + 1;
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const circle = document.createElement('div');
            circle.classList.add('circle');
            circle.style.backgroundColor = getRandomColor();
            circle.style.left = `${col * circleDiameter}px`;
            circle.style.top = `${row * circleDiameter}px`;
            circle.style.filter = `blur(${Math.random()}px)`;
            circle.addEventListener('mouseover', () => {
                circle.style.backgroundColor = getRandomColor();
                circle.style.filter = `blur(${Math.random()}px)`;
            });
            container.appendChild(circle);
        }
    }
}

function randomizeCircleColors() {
    if (document.hidden || reducedMotion.matches || document.body.dataset.page !== 'cover') return;
    const allCircles = document.querySelectorAll('.circle');
    const totalCircles = allCircles.length;
    const numberToChange = Math.floor(totalCircles / 5);
    for (let i = 0; i < numberToChange; i++) {
        const randomindex = Math.floor(Math.random() * totalCircles);
        allCircles[randomindex].style.backgroundColor = getRandomColor();
        allCircles[randomindex].style.filter = `blur(${Math.random()}px)`;
    }
    document.getElementById('overbody').style.backgroundColor = getRandomColor();
}

function generateTextwall() {
    const links = [
        ['ART', 'https://art.coldboot.org'],
        ['BLOG', 'https://blog.coldboot.org'],
        ['GITHUB', 'https://github.com/matchcase'],
        ['LINKEDIN', 'https://linkedin.com/in/sarthak-shah-sos'],
        ['RESUME', 'https://coldboot.org/resume.pdf'],
        ['TOYS', 'https://toys.coldboot.org'],
        ['X', 'https://x.com/matchescase'],
    ];
    const row = links.map(([label, href]) => {
        const word = `<span>${label}</span>`;
        return `<a href="${href}" aria-label="${label}">${word}(${word})</a> • `;
    }).join('');
    textWall.innerHTML = row.repeat(10);
    // Keep the repeated pattern out of the keyboard and screen reader order.
    textWall.querySelectorAll('a').forEach((link, i) => {
        if (i >= links.length) {
            link.tabIndex = -1;
            link.setAttribute('aria-hidden', 'true');
        }
    });
    textWall.addEventListener('mouseover', event => {
        if (event.target.matches('span')) {
            event.target.style.setProperty('--ink', getRandomColor());
        }
    });
}

function showPage() {
    const hash = location.hash;
    const target = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
    let page = 'cover';
    if (hash === '#links') {
        page = 'links';
    } else if (hash === '#about' || hash === '#research' || (target && aboutPanel.contains(target))) {
        page = 'about';
    }
    const previousPage = document.body.dataset.page;
    document.body.dataset.page = page;
    for (const box of document.querySelectorAll('.nav-box')) {
        const selected = box.hash === '#' + page;
        box.classList.toggle('selected', selected);
        const label = box.querySelector('.selected-label');
        const bullet = box.querySelector('.nav-bullet');
        if (label) label.textContent = selected ? 'SELECTED' : '';
        if (bullet) bullet.textContent = selected ? '• ' : '';
        if (selected) box.setAttribute('aria-current', 'page');
        else box.removeAttribute('aria-current');
    }
    textWall.inert = page !== 'links';
    blueBand.inert = page === 'about';
    aboutPanel.inert = page !== 'about';
    if (page === 'about') showNote(notes.find(note => note === target) || null, previousPage !== 'about');
}

// A note dissolves over the index, so the index keeps its scroll position.
function showNote(open, arriving) {
    const previous = notes.find(note => note.classList.contains('open'));
    aboutPanel.classList.toggle('has-note', Boolean(open));
    aboutScroll.inert = Boolean(open);
    for (const note of notes) {
        note.classList.toggle('open', note === open);
        note.inert = note !== open;
    }
    if (open) {
        open.scrollTop = 0;
        open.focus({ preventScroll: true });
    } else if (previous && !arriving) {
        aboutScroll.querySelector(`.work h3 a[href="#${previous.id}"]`).focus({ preventScroll: true });
    } else if (arriving) {
        aboutScroll.scrollTop = 0;
        aboutPanel.focus({ preventScroll: true });
    }
}

// Fade the index out, swap tracks while it is invisible, then fade it back in.
function setFilter(box) {
    if (box.classList.contains('selected')) return;
    for (const other of aboutPanel.querySelectorAll('.filter-box')) {
        const selected = other === box;
        other.classList.toggle('selected', selected);
        other.setAttribute('aria-pressed', selected);
        other.querySelector('.filter-state').textContent = selected ? 'SELECTED' : '';
        other.querySelector('.filter-bullet').textContent = selected ? '• ' : '';
    }
    tracks.classList.add('is-changing');
    clearTimeout(filterTimer);
    filterTimer = setTimeout(() => {
        for (const track of tracks.children) {
            track.hidden = box.dataset.filter !== 'all' && track.dataset.track !== box.dataset.filter;
        }
        tracks.classList.remove('is-changing');
    }, reducedMotion.matches ? 0 : 500);
}

// Code 128 (set B), the same symbology as the cover barcode. Each digit is a
// bar or space width in modules.
const code128 = (
    '212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 ' +
    '112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 ' +
    '311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 ' +
    '112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 ' +
    '313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 ' +
    '314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 ' +
    '122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 ' +
    '124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 ' +
    '114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112'
).split(' ');

function barcodeWidths(text) {
    const startB = 104;
    const stop = 106;
    const values = [...text].map(char => char.charCodeAt(0) - 32);
    const check = values.reduce((sum, value, i) => sum + value * (i + 1), startB) % 103;
    return [startB, ...values, check, stop].map(value => code128[value]).join('');
}

function drawBarcode(holder) {
    const text = holder.dataset.code;
    const px = 2;
    const quiet = 10;
    const widths = [...barcodeWidths(text)].map(Number);
    const length = widths.reduce((a, b) => a + b, 0) + quiet * 2;
    // Bars stack upwards from the bottom, like the rotated barcode on the cover.
    let y = length - quiet;
    let path = '';
    widths.forEach((width, i) => {
        y -= width;
        if (i % 2 === 0) path += `M8 ${y}h54v${width}h-54z`;
    });
    holder.innerHTML = `<svg viewBox="0 0 70 ${length}" width="${70 * px}" height="${length * px}" ` +
        `shape-rendering="crispEdges"><path fill="#fff" d="M0 0h70v${length}h-70z"/><path d="${path}"/></svg>` +
        `<span>${text}</span>`;
}

document.getElementById('overbody').style.backgroundColor = getRandomColor();
createCircles();
generateTextwall();
aboutPanel.querySelectorAll('.note-code').forEach(drawBarcode);
showPage();
setInterval(randomizeCircleColors, 1000);
window.addEventListener('resize', createCircles);
window.addEventListener('hashchange', showPage);
aboutPanel.querySelector('.filters').addEventListener('click', event => {
    const box = event.target.closest('.filter-box');
    if (box) setFilter(box);
});
window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && aboutPanel.classList.contains('has-note') && !aboutPanel.inert) {
        location.hash = '#about';
    }
});
