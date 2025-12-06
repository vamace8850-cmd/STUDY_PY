// ============================================
// STUDYPY - JAVASCRIPT INTERACTIVITY (FINAL)
// ============================================

// --- THEME TOGGLE ---
const themeToggle = document.getElementById('themeToggle');
const sunIcon = document.querySelector('.sun-icon');
const moonIcon = document.querySelector('.moon-icon');
const html = document.documentElement;

// Load saved theme
const currentTheme = localStorage.getItem('theme') || 'dark-mode';
if (currentTheme === 'light-mode') {
    html.classList.add('light-mode');
    if (sunIcon) sunIcon.classList.add('hidden');
    if (moonIcon) moonIcon.classList.remove('hidden');
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        html.classList.toggle('light-mode');
        if (html.classList.contains('light-mode')) {
            if (sunIcon) sunIcon.classList.add('hidden');
            if (moonIcon) moonIcon.classList.remove('hidden');
            localStorage.setItem('theme', 'light-mode');
        } else {
            if (sunIcon) sunIcon.classList.remove('hidden');
            if (moonIcon) moonIcon.classList.add('hidden');
            localStorage.setItem('theme', 'dark-mode');
        }
    });
}

// --- MOBILE MENU ---
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// --- RESOURCE DATA (PPTS & LINKS FIXED) ---
const allResources = [
    {
        title: 'Motion and its Types',
        description: 'Comprehensive presentation on Motion, its types, and related concepts in Physics.',
        class: '9',
        subject: 'physics',
        format: 'ppt',
        fileSize: '5.5 MB',
        uploadDate: 'Just now',
        downloads: '0',
        rating: '0.0',
        link: 'https://docs.google.com/presentation/d/1lZ_9v9ceM71D0rqvQu9vC57RdJWOTSEa/edit?usp=drivesdk',
        timestamp: Date.now() 
    },
    {
        title: 'Matter in Our Surroundings',
        description: 'Detailed explanation of Matter, its states, and characteristics for Class 9.',
        class: '9',
        subject: 'chemistry',
        format: 'ppt',
        fileSize: '4.2 MB',
        uploadDate: 'Just now',
        downloads: '0',
        rating: '0.0',
        link: 'https://docs.google.com/presentation/d/1r4yMVmS20X5yGiUds5hI5TzJpqnr7A-ns0J6AntK7DE/edit?usp=drivesdk',
        timestamp: Date.now() 
    },
    {
        title: 'Force and Laws of Motion',
        description: 'Class 9 Physics Chapter 2 Full Notes.',
        class: '9',
        subject: 'physics',
        format: 'pdf',
        fileSize: '3.1 MB',
        uploadDate: '2 days ago',
        downloads: '150',
        rating: '4.8',
        link: '#', // Locked
        timestamp: Date.now() - 172800000
    },
    {
        title: 'Atoms and Molecules',
        description: 'Class 9 Chemistry Chapter 3.',
        class: '9',
        subject: 'chemistry',
        format: 'notes',
        fileSize: '2.8 MB',
        uploadDate: '1 week ago',
        downloads: '320',
        rating: '4.6',
        link: '#', // Locked
        timestamp: Date.now() - 604800000
    }
];

// --- SEARCH ENGINE LOGIC ---
const searchBtn = document.getElementById('searchBtn');
const searchModal = document.getElementById('searchModal');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput'); 
const searchResultsEl = document.getElementById('searchResults');

if (searchBtn && searchModal) {
    searchBtn.addEventListener('click', () => {
        searchModal.classList.add('active');
        setTimeout(() => searchInput.focus(), 100);
    });

    searchClose.addEventListener('click', () => searchModal.classList.remove('active'));
    
    searchModal.addEventListener('click', (e) => {
        if(e.target === searchModal) searchModal.classList.remove('active');
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchModal.classList.contains('active')) {
            searchModal.classList.remove('active');
        }
    });
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        searchResultsEl.innerHTML = '';

        if (query.length === 0) {
            searchResultsEl.innerHTML = '<p class="search-no-results">Type to start searching...</p>';
            return;
        }

        const results = allResources.filter(resource => {
            return resource.title.toLowerCase().includes(query) || 
                   resource.subject.toLowerCase().includes(query) ||
                   resource.description.toLowerCase().includes(query);
        });

        if (results.length > 0) {
            results.forEach(r => {
                const item = document.createElement('div');
                item.className = 'search-result-item';
                item.innerHTML = `
                    <div class="result-info">
                        <h4>${r.title}</h4>
                        <p>${r.subject} • ${r.format.toUpperCase()}</p>
                    </div>
                    <button class="btn btn-sm" onclick="window.open('${r.link}', '_blank')">View</button>
                `;
                searchResultsEl.appendChild(item);
            });
        } else {
            searchResultsEl.innerHTML = '<p class="search-no-results">No resources found.</p>';
        }
    });
}

// --- LATEST UPLOADS LOGIC ---
const latestUploadsBtn = document.getElementById('latestUploadsBtn');
const latestUploadsModal = document.getElementById('latestUploadsModal');
const latestUploadsClose = document.getElementById('latestUploadsClose');
const latestUploadsResultsEl = document.getElementById('latestUploadsResults');

if (latestUploadsBtn && latestUploadsModal) {
    latestUploadsBtn.addEventListener('click', () => {
        const cutoff = Date.now() - (48 * 60 * 60 * 1000); // Last 48 hours
        const recent = allResources.filter(r => r.timestamp && r.timestamp >= cutoff);

        latestUploadsResultsEl.innerHTML = '';
        
        if (recent.length > 0) {
            recent.forEach(r => {
                const item = document.createElement('div');
                item.className = 'latest-upload-item';
                item.innerHTML = `
                    <div style="flex:1">
                        <div class="latest-upload-item-title">${r.title}</div>
                        <div class="latest-upload-item-meta">${r.format.toUpperCase()} • ${r.subject}</div>
                    </div>
                    <button class="btn btn-sm" onclick="window.open('${r.link}', '_blank')">Open</button>
                `;
                latestUploadsResultsEl.appendChild(item);
            });
        } else {
            latestUploadsResultsEl.innerHTML = '<p class="no-uploads-message">No new uploads recently.</p>';
        }
        latestUploadsModal.classList.add('active');
    });

    if(latestUploadsClose) latestUploadsClose.addEventListener('click', () => latestUploadsModal.classList.remove('active'));
    
    latestUploadsModal.addEventListener('click', (e) => {
        if(e.target === latestUploadsModal) latestUploadsModal.classList.remove('active');
    });
}

// --- RESOURCE GRID RENDERING ---
const resourcesGrid = document.getElementById('resourcesGrid');
const classFilter = document.getElementById('classFilter');
const subjectFilter = document.getElementById('subjectFilter');
const formatFilter = document.getElementById('formatFilter');
const sortSelect = document.getElementById('sortSelect');

function renderResources(resources) {
    if (!resourcesGrid) return;
    resourcesGrid.innerHTML = '';

    if (resources.length === 0) {
        resourcesGrid.innerHTML = '<p class="no-resources-message">No resources found.</p>';
        return;
    }

    resources.forEach((r, idx) => {
        const card = document.createElement('div');
        card.className = 'resource-card';
        card.style.animationDelay = `${idx * 0.1}s`;
        
        // Google Drive Link Handling
        const isDrive = r.link.includes('drive.google.com') || r.link.includes('docs.google.com');
        let fileId = null;
        if(isDrive) {
            const match = r.link.match(/[-\w]{25,}/);
            fileId = match ? match[0] : null;
        }

        // Preview URL
        const previewUrl = (isDrive && fileId) 
            ? `https://docs.google.com/presentation/d/${fileId}/preview`
            : r.link;

        // Download URL (Force PPTX)
        const downloadUrl = (isDrive && fileId)
            ? `https://docs.google.com/presentation/d/${fileId}/export/pptx`
            : r.link;

        // Determine actions (Locked vs Open)
        // If link is '#', it's locked.
        const previewAction = r.link !== '#' ? `onclick="window.open('${previewUrl}', '_blank')"` : `onclick="openLoginModal()"`;
        const downloadAction = r.link !== '#' ? `onclick="window.location.href='${downloadUrl}'"` : `onclick="openLoginModal()"`;
        const lockIcon = r.link === '#' ? '🔒' : '';

        card.innerHTML = `
            <div class="resource-header">
                <span class="category-tag ${r.format}">${r.format.toUpperCase()}</span>
                <button class="favorite-btn">♡</button>
            </div>
            <h3 class="resource-title">${r.title}</h3>
            <p class="resource-description">${r.description}</p>
            <div class="resource-meta">
                <span>${r.fileSize}</span> • <span>${r.uploadDate}</span>
            </div>
            <div class="resource-stats">
                <span>${r.downloads} ⬇️</span>
                <span>⭐ ${r.rating}</span>
            </div>
            <div class="resource-actions">
                <button class="btn-preview" ${previewAction}>Preview</button>
                <button class="btn-download" ${downloadAction}>Download ${lockIcon}</button>
            </div>
        `;
        resourcesGrid.appendChild(card);
    });
}

function filterAndSortResources() {
    const classVal = classFilter ? classFilter.value : '';
    const subjectVal = subjectFilter ? subjectFilter.value : '';
    const formatVal = formatFilter ? formatFilter.value : '';
    const sortVal = sortSelect ? sortSelect.value : 'newest';

    let filtered = allResources.filter(r => {
        return (!classVal || r.class === classVal) &&
               (!subjectVal || r.subject === subjectVal) &&
               (!formatVal || r.format === formatVal);
    });

    if (sortVal === 'newest') {
        filtered.sort((a, b) => b.timestamp - a.timestamp);
    } else if (sortVal === 'downloaded') {
        filtered.sort((a, b) => parseInt(b.downloads) - parseInt(a.downloads));
    }

    renderResources(filtered);
}

// Initial Render
renderResources(allResources);

if (classFilter) classFilter.addEventListener('change', filterAndSortResources);
if (subjectFilter) subjectFilter.addEventListener('change', filterAndSortResources);
if (formatFilter) formatFilter.addEventListener('change', filterAndSortResources);
if (sortSelect) sortSelect.addEventListener('change', filterAndSortResources);

// --- FLOATING PARTICLES ---
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 2 + 's';
        particle.style.animationDuration = 4 + Math.random() * 4 + 's';
        particlesContainer.appendChild(particle);
    }
}
window.addEventListener('load', createParticles);

// --- FAVORITE BUTTON TOGGLE ---
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('favorite-btn')) {
        e.target.classList.toggle('favorited');
        e.target.textContent = e.target.classList.contains('favorited') ? '♥' : '♡';
    }
});

// --- CONTACT FORM TELEGRAM INTEGRATION (FIXED) ---
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '🚀 Sending...';
        submitBtn.style.background = '#d3a26f'; 
        submitBtn.disabled = true;

        // ============================================
        // ⚠️ TELEGRAM CREDENTIALS (UPDATED)
        // ============================================
        const BOT_TOKEN = '8408431430:AAEj2oYO61h3GlsS2wZA5TmZhkR5549fx-w';
        const CHAT_ID = '6033687360'; // ✅ Added your Chat ID
        // ============================================

        const telegramMessage = `
📩 *New StudyPy Contact*
👤 *Name:* ${name}
📧 *Email:* ${email}
📝 *Message:*
${message}
        `;

        fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: telegramMessage,
                parse_mode: 'Markdown'
            })
        })
        .then(response => {
            if (response.ok) {
                submitBtn.textContent = '✅ Message Sent!';
                submitBtn.style.background = '#22c55e';
                contactForm.reset();
            } else {
                console.error('Telegram Error:', response);
                submitBtn.textContent = '❌ Error (Check Console)';
                submitBtn.style.background = '#ff2e57';
            }
        })
        .catch(error => {
            submitBtn.textContent = '❌ Network Error';
            console.error('Network Error:', error);
        })
        .finally(() => {
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
        });
    });
}