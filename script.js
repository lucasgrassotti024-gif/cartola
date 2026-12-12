/* ==================== Timeline Interactive ==================== */

const timelineEvents = document.querySelectorAll('.timeline-event');
const timelineCards = document.querySelectorAll('.timeline-card');
const timelineInfo = document.getElementById('timelineInfo');

// Map year data for info cards
const yearData = {
    1908: {
        title: 'Nascimento',
        description: '11 de outubro — Nasce em Catete, Rio de Janeiro'
    },
    1928: {
        title: 'Fundação da Mangueira',
        description: 'Estação Primeira de Mangueira é fundada com cores verde e rosa'
    },
    1933: {
        title: 'Primeiro Sucesso',
        description: '"Divina Dama" gravada por Francisco Alves'
    },
    1946: {
        title: 'Desaparecimento',
        description: 'Meningite e morte de Deolinda o afastam da música'
    },
    1957: {
        title: 'Redescoberta',
        description: 'Jornalista Sérgio Porto o resgata do esquecimento'
    },
    1964: {
        title: 'Zicartola & Casamento',
        description: 'Casa com Dona Zica e abre o famoso restaurante'
    },
    1974: {
        title: 'Primeiro Álbum Solo',
        description: 'Aos 66 anos lança seu primeiro LP dedicado'
    },
    1980: {
        title: 'Legado',
        description: 'Falece aos 72 anos — deixa 500+ composições'
    }
};

/* ==================== Timeline Click Navigation ==================== */

timelineEvents.forEach(event => {
    event.addEventListener('click', () => {
        const year = event.dataset.year;
        scrollToYear(year);
    });

    // Keyboard support: Enter/Space to activate
    event.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const year = event.dataset.year;
            scrollToYear(year);
        }
    });
});

function scrollToYear(year) {
    // Find content section with matching year
    const targetCard = document.querySelector(`.timeline-card[data-year="${year}"]`);

    if (targetCard) {
        // Smooth scroll to content
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Update active state
        updateActiveTimeline(year);

        // Show info card
        showInfoCard(year);
    }
}

function updateActiveTimeline(year) {
    // Remove active from all events
    timelineEvents.forEach(event => {
        event.classList.remove('active');
    });

    // Add active to current event
    const activeEvent = document.querySelector(`.timeline-event[data-year="${year}"]`);
    if (activeEvent) {
        activeEvent.classList.add('active');
    }
}

function showInfoCard(year) {
    const data = yearData[year];
    if (data) {
        timelineInfo.innerHTML = `
            <strong>${data.title}</strong>
            <p>${data.description}</p>
        `;
        timelineInfo.classList.add('active');

        // Auto-hide after 5 seconds
        setTimeout(() => {
            timelineInfo.classList.remove('active');
        }, 5000);
    }
}

/* ==================== Scroll Detection for Timeline ==================== */

const timelineObserverOptions = {
    threshold: 0.5,
    rootMargin: '-50px'
};

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const year = entry.target.dataset.year;
            updateActiveTimeline(year);
        }
    });
}, timelineObserverOptions);

// Observe all timeline cards
timelineCards.forEach(card => {
    timelineObserver.observe(card);
});

/* ==================== Scroll-Triggered Animations for Sections ==================== */

const sectionObserverOptions = {
    threshold: 0.3,
    rootMargin: '-50px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
        }
    });
}, sectionObserverOptions);

// Observe all sections for fade-in animations
document.querySelectorAll('.section').forEach(section => {
    sectionObserver.observe(section);
});

/* ==================== Timeline Card Animations ==================== */

// Add animated class to timeline cards on load (for staggered effect)
timelineCards.forEach((card, index) => {
    setTimeout(() => {
        card.classList.add('animated');
    }, index * 100);
});

/* ==================== Smooth Scroll to Top (Footer Link) ==================== */

document.querySelectorAll('a[href="#header"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

/* ==================== Smooth Scroll for Section Navigation ==================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#header') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

/* ==================== Keyboard Navigation (Arrow Keys) ==================== */

let currentEventIndex = -1;

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        currentEventIndex++;
        if (currentEventIndex >= timelineEvents.length) {
            currentEventIndex = 0;
        }
        timelineEvents[currentEventIndex].focus();
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        currentEventIndex--;
        if (currentEventIndex < 0) {
            currentEventIndex = timelineEvents.length - 1;
        }
        timelineEvents[currentEventIndex].focus();
    }
});

/* ==================== Timeline Event Focus Management ==================== */

timelineEvents.forEach((event, index) => {
    event.addEventListener('focus', () => {
        currentEventIndex = index;
    });
});
