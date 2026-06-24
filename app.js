/* ============================================================
   CINEVAULT — app.js
   ============================================================ */

// ── Movie Data ────────────────────────────────────────────────
const MOVIES = {
  trending: [
    {
      id: 'dark-horizon',
      title: 'Dark Horizon',
      year: 2024, duration: '2h 18m', rating: 8.7,
      genres: ['Sci-Fi', 'Thriller'],
      badge: 'hot',
      desc: 'A rogue astrophysicist races against extinction after a deep-space signal begins rewriting human memory across the globe.',
      cast: 'Elena Vasquez, Marcus Webb, Rin Tanaka · Dir. Sofia Reinholt',
      img: 'https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?w=400&q=80',
    },
    {
      id: 'iron-protocol',
      title: 'The Iron Protocol',
      year: 2024, duration: '6 Episodes', rating: 9.1,
      genres: ['Thriller', 'Drama'],
      badge: 'new',
      desc: 'A government whistleblower uncovers an AI arms race hidden inside humanitarian aid networks.',
      cast: 'Dayo Amara, Li Chen, Pita Havili · Dir. Kwame Asante',
      img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80',
    },
    {
      id: 'silent-orbit',
      title: 'Silent Orbit',
      year: 2023, duration: '1h 55m', rating: 7.9,
      genres: ['Sci-Fi', 'Drama'],
      badge: null,
      desc: 'Stranded aboard a dying station, two rival cosmonauts must cooperate to survive the silence of deep space.',
      cast: 'Naomi Sato, Ilya Petrov · Dir. Camille Dubois',
      img: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&q=80',
    },
    {
      id: 'ember-road',
      title: 'Ember Road',
      year: 2024, duration: '2h 02m', rating: 8.2,
      genres: ['Action', 'Drama'],
      badge: 'new',
      desc: 'A former courier navigates a fractured America to deliver the one package that could end a shadow war.',
      cast: 'James Osei, Vera Molina · Dir. Taro Kishida',
      img: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&q=80',
    },
    {
      id: 'crimson-deep',
      title: 'Crimson Deep',
      year: 2023, duration: '1h 48m', rating: 7.5,
      genres: ['Horror', 'Thriller'],
      badge: null,
      desc: 'A marine biologist discovers a bioluminescent predator has intelligence — and a grudge — after a dive goes wrong.',
      cast: 'Asha Mehta, Daniel Reeves · Dir. Petra Voss',
      img: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=400&q=80',
    },
    {
      id: 'neon-saints',
      title: 'Neon Saints',
      year: 2024, duration: '1h 42m', rating: 8.0,
      genres: ['Action', 'Comedy'],
      badge: 'hot',
      desc: 'A heist crew of washed-up street artists takes on one last job that rewrites the laws of physics — and loyalty.',
      cast: 'Mia Falcone, Kwesi Boateng, Roo Hale · Dir. Ana Pryce',
      img: 'https://images.unsplash.com/photo-1580130379624-3a069adbffc5?w=400&q=80',
    },
    {
      id: 'pale-fire',
      title: 'Pale Fire',
      year: 2023, duration: '2h 28m', rating: 9.3,
      genres: ['Drama', 'History'],
      badge: null,
      desc: 'An exiled poet in a surveillance state encodes a revolution inside an epic about an imaginary king.',
      cast: 'Yusuf Dione, Astrid Lund · Dir. Hana Mori',
      img: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=400&q=80',
    },
    {
      id: 'ghost-lattice',
      title: 'Ghost Lattice',
      year: 2024, duration: '1h 59m', rating: 7.8,
      genres: ['Sci-Fi', 'Action'],
      badge: 'new',
      desc: 'A quantum hacker finds her consciousness copied and weaponised inside enemy infrastructure.',
      cast: 'Sera Jin, Cal Oduya · Dir. Farouk Hassan',
      img: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&q=80',
    },
  ],
  new: [
    {
      id: 'verdant-dark',
      title: 'Verdant Dark',
      year: 2024, duration: '2h 05m', rating: 8.4,
      genres: ['Thriller', 'Mystery'],
      badge: 'new',
      desc: 'A botanist in a remote research station discovers the jungle has been sending messages — for centuries.',
      cast: 'Nadia Ortega, Tom Vane · Dir. Olu Bankole',
      img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80',
    },
    {
      id: 'atlas-burn',
      title: 'Atlas Burn',
      year: 2024, duration: '2h 22m', rating: 8.6,
      genres: ['Action', 'Sci-Fi'],
      badge: 'new',
      desc: 'A mercenary discovers the world\'s most powerful AI is actually a missing child — and she\'s the only one who knows.',
      cast: 'Darius Blake, Yemi Adeyemi · Dir. Isolde Cruz',
      img: 'https://images.unsplash.com/photo-1500964757637-c85e8a162699?w=400&q=80',
    },
    {
      id: 'last-waltz',
      title: 'The Last Waltz',
      year: 2024, duration: '1h 36m', rating: 7.6,
      genres: ['Drama', 'Romance'],
      badge: 'new',
      desc: 'Two rival conductors fall in love while competing for the same final symphony — and the same secret.',
      cast: 'Clara Renault, Sven Holm · Dir. Miriam Osei',
      img: 'https://images.unsplash.com/photo-1501612780327-45045538702b?w=400&q=80',
    },
    {
      id: 'crows-cradle',
      title: 'Crow\'s Cradle',
      year: 2024, duration: '2h 12m', rating: 8.8,
      genres: ['Animation', 'Fantasy'],
      badge: 'new',
      desc: 'An orphaned crow discovers she is the last guardian of an ancient forest spirit — and the world needs her to fly.',
      cast: 'Voice: Amara Diop, Kai Ruiz · Dir. Yuki Tanaka',
      img: 'https://images.unsplash.com/photo-1553736026-ff14d158d222?w=400&q=80',
    },
    {
      id: 'zero-shift',
      title: 'Zero Shift',
      year: 2024, duration: '1h 50m', rating: 7.3,
      genres: ['Action', 'Comedy'],
      badge: 'new',
      desc: 'A time-displaced postal inspector must sort out paradoxes — and undelivered love letters — across five decades.',
      cast: 'Roberto Lima, Faye Adaeze · Dir. Ben Chow',
      img: 'https://images.unsplash.com/photo-1551913902-c92207136625?w=400&q=80',
    },
    {
      id: 'salt-kingdom',
      title: 'Salt Kingdom',
      year: 2024, duration: '2h 30m', rating: 9.0,
      genres: ['Drama', 'History'],
      badge: 'new',
      desc: 'In a drought-stricken empire, a salt merchant becomes an unlikely revolutionary in a war no one expected to survive.',
      cast: 'Adaeze Nwosu, Hamid Karimi · Dir. Fatou Diallo',
      img: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&q=80',
    },
    {
      id: 'thunder-static',
      title: 'Thunder Static',
      year: 2024, duration: '1h 45m', rating: 7.7,
      genres: ['Sci-Fi', 'Comedy'],
      badge: 'new',
      desc: 'A pirate radio DJ accidentally broadcasts a frequency that gives everyone within range their worst fears as holograms.',
      cast: 'Olu Mensah, Clara Zhang · Dir. Isaac Ndiaye',
      img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80',
    },
  ],
  action: [
    {
      id: 'ironclad-city',
      title: 'Ironclad City',
      year: 2023, duration: '2h 08m', rating: 8.1,
      genres: ['Action', 'Sci-Fi'],
      badge: null,
      desc: 'A city under martial AI rule is tested when its last human detective refuses an impossible order.',
      cast: 'Victor Cruz, Amara Osei · Dir. Song Li',
      img: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=400&q=80',
    },
    {
      id: 'fracture-zone',
      title: 'Fracture Zone',
      year: 2024, duration: '1h 58m', rating: 7.8,
      genres: ['Action', 'Thriller'],
      badge: 'hot',
      desc: 'A seismic engineer turned fixer races across a crumbling continent to stop an engineered mega-quake.',
      cast: 'Tunde Adewale, Keiko Mori · Dir. Nadia Volkov',
      img: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=400&q=80',
    },
    {
      id: 'breach-point',
      title: 'Breach Point',
      year: 2023, duration: '1h 52m', rating: 7.4,
      genres: ['Action'],
      badge: null,
      desc: 'A single-parent marine goes rogue to dismantle the cartel that took her son inside enemy territory.',
      cast: 'Jasmine Cole, Marcus Obi · Dir. Rafael Santos',
      img: 'https://images.unsplash.com/photo-1579762715118-a6f1d4b934f1?w=400&q=80',
    },
    {
      id: 'tempest-order',
      title: 'Tempest Order',
      year: 2024, duration: '2h 15m', rating: 8.5,
      genres: ['Action', 'Fantasy'],
      badge: 'hot',
      desc: 'An ancient secret society of weather-weavers wages their final war on a world that no longer believes in them.',
      cast: 'Lei Wang, Priya Nair · Dir. Amara Diallo',
      img: 'https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=400&q=80',
    },
    {
      id: 'coldfire',
      title: 'Coldfire',
      year: 2023, duration: '1h 44m', rating: 7.2,
      genres: ['Action', 'Thriller'],
      badge: null,
      desc: 'A cryogenics expert wakes up to find she\'s been weaponised — and has 12 hours to get clear.',
      cast: 'Astrid Berg, Kofi Owusu · Dir. Elias Stavros',
      img: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80',
    },
    {
      id: 'dead-weight',
      title: 'Dead Weight',
      year: 2024, duration: '2h 03m', rating: 8.3,
      genres: ['Action', 'Drama'],
      badge: null,
      desc: 'A retired bomb disposal expert gets one final call — her city has been wired, and she\'s the only map.',
      cast: 'Rosa Ferreira, Jin Park · Dir. David Mensah',
      img: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&q=80',
    },
  ],
  toprated: [
    {
      id: 'pale-fire',
      title: 'Pale Fire',
      year: 2023, duration: '2h 28m', rating: 9.3,
      genres: ['Drama', 'History'],
      badge: null,
      desc: 'An exiled poet in a surveillance state encodes a revolution inside an epic about an imaginary king.',
      cast: 'Yusuf Dione, Astrid Lund · Dir. Hana Mori',
      img: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=400&q=80',
    },
    {
      id: 'iron-protocol',
      title: 'The Iron Protocol',
      year: 2024, duration: '6 Episodes', rating: 9.1,
      genres: ['Thriller', 'Drama'],
      badge: 'series',
      desc: 'A government whistleblower uncovers an AI arms race hidden inside humanitarian aid networks.',
      cast: 'Dayo Amara, Li Chen · Dir. Kwame Asante',
      img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80',
    },
    {
      id: 'salt-kingdom',
      title: 'Salt Kingdom',
      year: 2024, duration: '2h 30m', rating: 9.0,
      genres: ['Drama', 'History'],
      badge: null,
      desc: 'In a drought-stricken empire, a salt merchant becomes an unlikely revolutionary in a war no one expected to survive.',
      cast: 'Adaeze Nwosu, Hamid Karimi · Dir. Fatou Diallo',
      img: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&q=80',
    },
    {
      id: 'atlas-burn',
      title: 'Atlas Burn',
      year: 2024, duration: '2h 22m', rating: 8.6,
      genres: ['Action', 'Sci-Fi'],
      badge: null,
      desc: 'A mercenary discovers the world\'s most powerful AI is a missing child — and she\'s the only one who knows.',
      cast: 'Darius Blake, Yemi Adeyemi · Dir. Isolde Cruz',
      img: 'https://images.unsplash.com/photo-1500964757637-c85e8a162699?w=400&q=80',
    },
    {
      id: 'crows-cradle',
      title: 'Crow\'s Cradle',
      year: 2024, duration: '2h 12m', rating: 8.8,
      genres: ['Animation', 'Fantasy'],
      badge: null,
      desc: 'An orphaned crow discovers she is the last guardian of an ancient forest spirit.',
      cast: 'Voice: Amara Diop, Kai Ruiz · Dir. Yuki Tanaka',
      img: 'https://images.unsplash.com/photo-1553736026-ff14d158d222?w=400&q=80',
    },
    {
      id: 'dark-horizon',
      title: 'Dark Horizon',
      year: 2024, duration: '2h 18m', rating: 8.7,
      genres: ['Sci-Fi', 'Thriller'],
      badge: null,
      desc: 'A rogue astrophysicist races against extinction after a deep-space signal rewrites human memory.',
      cast: 'Elena Vasquez, Marcus Webb · Dir. Sofia Reinholt',
      img: 'https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?w=400&q=80',
    },
    {
      id: 'verdant-dark',
      title: 'Verdant Dark',
      year: 2024, duration: '2h 05m', rating: 8.4,
      genres: ['Thriller', 'Mystery'],
      badge: null,
      desc: 'A botanist discovers the jungle has been sending messages — for centuries.',
      cast: 'Nadia Ortega, Tom Vane · Dir. Olu Bankole',
      img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80',
    },
  ],
};

// ── Build a movie card ─────────────────────────────────────────
function createCard(movie, rank) {
  const card = document.createElement('div');
  card.className = 'movie-card';
  card.setAttribute('data-id', movie.id);
  card.setAttribute('data-genres', movie.genres.join(' ').toLowerCase());

  card.innerHTML = `
    <img class="card-thumb" src="${movie.img}" alt="${movie.title}" loading="lazy" />
    ${rank ? `<div class="card-rank">#${rank}</div>` : ''}
    ${movie.badge ? `<div class="card-badge ${movie.badge}">${movie.badge === 'series' ? 'Series' : movie.badge === 'new' ? 'New' : 'Hot'}</div>` : ''}
    <div class="card-overlay">
      <div class="card-play" role="button" aria-label="Play ${movie.title}">
        <svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
      </div>
      <div class="card-info">
        <div class="card-title">${movie.title}</div>
        <div class="card-meta">
          <span class="star">★</span>${movie.rating} &nbsp;·&nbsp; ${movie.year}
        </div>
      </div>
    </div>
    <div class="card-label">
      <div class="card-title">${movie.title}</div>
      <div class="card-meta">
        <span class="star">★</span>${movie.rating} &nbsp;·&nbsp; ${movie.year}
      </div>
    </div>
  `;

  card.addEventListener('click', () => openModal(movie.id));
  return card;
}

// ── Populate rows ──────────────────────────────────────────────
function populateRow(trackId, movies, showRank = false) {
  const track = document.getElementById(trackId);
  if (!track) return;
  movies.forEach((m, i) => track.appendChild(createCard(m, showRank ? i + 1 : null)));
}

populateRow('trending-row',  MOVIES.trending);
populateRow('new-row',       MOVIES.new);
populateRow('action-row',    MOVIES.action);
populateRow('toprated-row',  MOVIES.toprated, true);


// ── Scroll row ─────────────────────────────────────────────────
function scrollRow(trackId, dir) {
  const track = document.getElementById(trackId);
  if (!track) return;
  const scrollBy = track.clientWidth * 0.7;
  track.scrollBy({ left: dir * scrollBy, behavior: 'smooth' });
}


// ── Navbar scroll behaviour ────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });


// ── Hamburger / mobile menu ────────────────────────────────────
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  }
});


// ── Genre filter ───────────────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    const filter = this.dataset.filter;
    document.querySelectorAll('.movie-card').forEach(card => {
      const genres = card.dataset.genres || '';
      if (filter === 'all' || genres.includes(filter)) {
        card.style.display = '';
        card.style.opacity = '1';
      } else {
        card.style.opacity = '0.2';
        card.style.pointerEvents = 'none';
      }
    });

    // Re-show all pointers when switching back
    if (filter === 'all') {
      document.querySelectorAll('.movie-card').forEach(card => {
        card.style.pointerEvents = '';
      });
    }
  });
});


// ── Search ─────────────────────────────────────────────────────
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', function () {
  const q = this.value.toLowerCase().trim();
  document.querySelectorAll('.movie-card').forEach(card => {
    const title = card.querySelector('.card-title').textContent.toLowerCase();
    if (!q || title.includes(q)) {
      card.style.display = '';
      card.style.opacity = '1';
      card.style.pointerEvents = '';
    } else {
      card.style.opacity = '0.15';
      card.style.pointerEvents = 'none';
    }
  });
});


// ── Modal ─────────────────────────────────────────────────────
const modalOverlay = document.getElementById('modalOverlay');
const allMovies = Object.values(MOVIES).flat();

function openModal(movieId) {
  const movie = allMovies.find(m => m.id === movieId);
  if (!movie) return;

  document.getElementById('modalImg').src       = movie.img;
  document.getElementById('modalImg').alt       = movie.title;
  document.getElementById('modalTitle').textContent   = movie.title;
  document.getElementById('modalRating').textContent  = `★ ${movie.rating}`;
  document.getElementById('modalYear').textContent    = movie.year;
  document.getElementById('modalDuration').textContent= movie.duration;
  document.getElementById('modalDesc').textContent    = movie.desc;
  document.getElementById('modalCast').textContent    = movie.cast;

  const genreContainer = document.getElementById('modalGenres');
  genreContainer.innerHTML = movie.genres.map(g => `<span class="genre-tag">${g}</span>`).join('');

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});


// ── Add to List ────────────────────────────────────────────────
function addToList(btn) {
  if (btn.classList.contains('added')) {
    btn.classList.remove('added');
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> My List`;
    showToast('Removed from My List');
  } else {
    btn.classList.add('added');
    btn.innerHTML = `✓ In My List`;
    showToast('Added to My List ✓');
  }
}


// ── Toast ──────────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}


// ── Lazy load / intersection observer for scroll animations ────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.movie-row, .spotlight-banner').forEach(el => observer.observe(el));


// ── Expose globals for inline HTML handlers ────────────────────
window.openModal   = openModal;
window.closeModal  = closeModal;
window.scrollRow   = scrollRow;
window.addToList   = addToList;
