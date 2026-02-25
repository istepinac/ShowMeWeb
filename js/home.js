
function scrollWithOffset(target, offset) {
    if (!target) return;

    const position =
        target.getBoundingClientRect().top +
        window.pageYOffset -
        offset;

    window.scrollTo({
        top: position,
        behavior: 'smooth'
    });
}

function scrollInto(target) {
    if (!target) return;

    target.scrollIntoView({
        behavior: 'smooth'
    });
}


function initNavLinks() {
    const navLinksData = [
        ['#goToAbout', 'about', false],
        ['#goToAbout2', 'about', false],
        ['#goToFeatures', 'features', false],
        ['#goToFeatures2', 'features', false],
        ['#goToUsage', 'usage', false],
        ['#goToUsage2', 'usage', false],
        ['#goToTeam', 'team', false],
        ['#goToTeam2', 'team', false],
        ['#goToAchievements', 'achievements', true],
        ['#goToAchievements2', 'achievements', true]
    ];

    const offset = window.innerHeight * 0.25;

    navLinksData.forEach(([selector, targetId, useOffset]) => {
        const element = document.querySelector(selector);
        if (!element) return;

        element.addEventListener('click', (e) => {
            e.preventDefault();

            const target = document.getElementById(targetId);
            if (!target) return;

            if (useOffset) {
                scrollWithOffset(target, offset);
            } else {
                scrollInto(target);
            }
        });
    });
}



function initExternalLinks() {
    const links = [
        ['#ivandic', 'https://www.linkedin.com/in/marin-ivandic-246b0953/?originalSubdomain=hr'],
        ['#stepinac', 'https://www.linkedin.com/in/ivan-stepinac-a1a5ab318/?originalSubdomain=hr'],
        ['#purar', 'https://www.linkedin.com/in/mihael-purar-927993241/']
    ];

    links.forEach(([selector, url]) => {
        const element = document.querySelector(selector);
        if (!element) return;

        element.addEventListener('click', () => {
            window.open(url, '_blank');
        });
    });
}



function initHashScroll() {
    const hash = window.location.hash;
    if (!hash) return;

    const target = document.querySelector(hash);
    if (!target) return;

    setTimeout(() => {
        scrollInto(target);
    }, 100);
}



window.addEventListener('load', () => {
    initNavLinks();
    initExternalLinks();
    initHashScroll();
});