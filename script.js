const colors = ['#CA505F', '#3857B9', '#4b3593', '#eac553', '#D87036', '#888888'];
const container = document.getElementById('circle-container');
let weights = new Array(colors.length).fill(1 / colors.length);
const textWall = document.getElementById('textwall');
const research = document.getElementById('research');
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
    if (document.hidden || reducedMotion.matches || document.body.dataset.page === 'about') return;
    const allCircles = document.querySelectorAll('.circle');
    const totalCircles = allCircles.length;
    const numberToChange = Math.floor(totalCircles / 5);
    for (let i = 0; i < numberToChange; i++) {
        const randomindex = Math.floor(Math.random() * totalCircles);
        allCircles[randomindex].style.backgroundColor = getRandomColor();
        allCircles[randomindex].style.filter = `blur(${Math.random()}px)`;
    }
    document.getElementById("overbody").style.backgroundColor = getRandomColor();
}

function generateTextwall() {
    const links = [
        ['BLOG', 'https://blog.coldboot.org'],
        ['GITHUB', 'https://github.com/matchcase'],
        ['LINKEDIN', 'https://linkedin.com/in/sarthak-shah-sos'],
        ['RESUME', 'https://coldboot.org/resume.pdf'],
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
    const target = document.getElementById(location.hash.slice(1));
    let page = 'home';
    if (location.hash === '#about') page = 'about';
    if (research.contains(target)) page = 'research';
    document.body.dataset.page = page;
    for (const box of document.querySelectorAll('.nav-box')) {
        const selected = box.hash === '#' + page;
        box.classList.toggle('selected', selected);
        if (selected) box.setAttribute('aria-current', 'page');
        else box.removeAttribute('aria-current');
    }
    textWall.inert = page !== 'about';
    research.hidden = page !== 'research';
    if (!research.hidden) {
        research.scrollTop = 0;
        research.focus({ preventScroll: true });
    }
}

document.getElementById('overbody').style.backgroundColor = getRandomColor();
createCircles();
generateTextwall();
showPage();
setInterval(randomizeCircleColors, 1000);
window.addEventListener('resize', createCircles);
window.addEventListener('hashchange', showPage);
