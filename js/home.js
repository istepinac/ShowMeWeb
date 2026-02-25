// home.js

// --------------------
// Abstract DOMComponent
// --------------------
class DOMComponent {
    constructor(selector) {
        if (new.target === DOMComponent) {
            throw new Error('DOMComponent is abstract!');
        }
        this.element = document.querySelector(selector);
    }

    exists() {
        return !!this.element;
    }
}

// --------------------
// Strategy Pattern for scrolling
// --------------------
class ScrollStrategy {
    scroll(target) {
        throw new Error('scroll() must be implemented');
    }
}

class SmoothScrollOffset extends ScrollStrategy {
    constructor(offset) {
        super();
        this.offset = offset;
    }

    scroll(target) {
        if (!target) return;
        const position = target.getBoundingClientRect().top + window.scrollY - this.offset;
        window.scrollTo({ top: position, behavior: 'smooth' });
    }
}

class SmoothScrollIntoView extends ScrollStrategy {
    scroll(target) {
        if (!target) return;
        target.scrollIntoView({ behavior: 'smooth' });
    }
}

// --------------------
// Scroller using Strategy
// --------------------
class Scroller {
    constructor(strategy) {
        this.strategy = strategy;
    }

    scrollTo(target) {
        this.strategy.scroll(target);
    }

    setStrategy(strategy) {
        this.strategy = strategy;
    }
}

// --------------------
// NavLink component
// --------------------
class NavLink extends DOMComponent {
    constructor(selector, targetId, scroller, useOffset = false) {
        super(selector);
        this.targetId = targetId;
        this.scroller = scroller;

        if (!this.exists()) return;

        // choose strategy dynamically
        this.scroller.setStrategy(
            useOffset ? new SmoothScrollOffset(this.scroller.offset) : new SmoothScrollIntoView()
        );

        this.bindClick();
    }

    bindClick() {
        this.element.addEventListener('click', () => {
            const target = document.getElementById(this.targetId);
            this.scroller.scrollTo(target);
        });
    }
}

// --------------------
// ExternalLink component
// --------------------
class ExternalLink extends DOMComponent {
    constructor(selector, url) {
        super(selector);
        this.url = url;
        if (!this.exists()) return;
        this.bindClick();
    }

    bindClick() {
        this.element.addEventListener('click', () => window.open(this.url, '_blank'));
    }
}

// --------------------
// Initialize
// --------------------
const scroller = new Scroller(new SmoothScrollOffset(window.innerHeight * 0.25));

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

navLinksData.forEach(([selector, targetId, useOffset]) => new NavLink(selector, targetId, scroller, useOffset));

new ExternalLink('#ivandic', 'https://www.linkedin.com/in/marin-ivandic-246b0953/?originalSubdomain=hr');
new ExternalLink('#stepinac', 'https://www.linkedin.com/in/ivan-stepinac-a1a5ab318/?originalSubdomain=hr');
new ExternalLink('#purar', 'https://www.linkedin.com/in/mihael-purar-927993241/');

window.addEventListener('load', () => {
    const hash = window.location.hash;
    if (hash) {
        const target = document.querySelector(hash);
        if (target) new SmoothScrollIntoView().scroll(target);
    }
});