(() => {
  /* ===== Navigation mobile ===== */
  const navToggle = document.getElementById('nav-toggle');
  const navList = document.getElementById('nav-list');

  navToggle.addEventListener('click', () => {
    const open = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
  });

  document.querySelectorAll('.nav a').forEach((link) => {
    link.addEventListener('click', () => {
      navList.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      navList.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      const lightbox = document.getElementById('lightbox');
      if (!lightbox.hidden) {
        closeLightbox();
      }
    }
  });

  /* ===== Smooth scroll vers les ancres ===== */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.length > 1) {
        event.preventDefault();
        const target = document.getElementById(targetId.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ===== Réveal au scroll ===== */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* ===== Parallaxe douce sur l'image hero ===== */
  const heroImage = document.querySelector('.hero-image');
  const heroSection = document.querySelector('.hero');

  if (heroImage && heroSection) {
    heroSection.addEventListener('mousemove', (event) => {
      const { clientX, clientY } = event;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const moveX = (clientX - centerX) * 0.03;
      const moveY = (clientY - centerY) * 0.03;
      heroImage.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  }

  /* ===== Galerie : filtre et lightbox ===== */
  const filterButtons = document.querySelectorAll('.filter button');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      const category = button.dataset.filter;
      galleryItems.forEach((item, index) => {
        const show = category === 'all' || item.dataset.category === category;
        item.style.display = show ? 'block' : 'none';
        if (show) item.classList.add('visible');
        if (show) {
          item.style.animation = 'none';
          item.offsetHeight; // reflow
          item.style.animation = `slideUp 500ms var(--ease-out, ease) ${index * 60}ms forwards`;
        }
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxInner = document.createElement('div');
  lightboxInner.className = 'lightbox-inner';
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  // Déplacer l'image et la légende à l'intérieur du conteneur lightbox-inner
  lightboxImg.parentNode.insertBefore(lightboxInner, lightboxImg);
  lightboxInner.appendChild(lightboxImg);
  lightboxInner.appendChild(lightboxCaption);

  // Flèches de navigation lightbox
  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'lightbox-nav-btn prev';
  prevBtn.setAttribute('aria-label', 'Image précédente');
  prevBtn.innerHTML = '&lsaquo;';
  const nextBtnLightbox = document.createElement('button');
  nextBtnLightbox.type = 'button';
  nextBtnLightbox.className = 'lightbox-nav-btn next';
  nextBtnLightbox.setAttribute('aria-label', 'Image suivante');
  nextBtnLightbox.innerHTML = '&rsaquo;';

  lightbox.appendChild(prevBtn);
  lightbox.appendChild(nextBtnLightbox);

  let currentImageIndex = 0;
  const galleryImages = Array.from(document.querySelectorAll('.gallery-item img'));

  function openLightbox(index) {
    currentImageIndex = index;
    const img = galleryImages[index];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.alt;
    lightbox.hidden = false;
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.gallery-item img').forEach((img, index) => {
    img.addEventListener('click', () => openLightbox(index));
  });

  prevBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    openLightbox(currentImageIndex);
  });

  nextBtnLightbox.addEventListener('click', (event) => {
    event.stopPropagation();
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    openLightbox(currentImageIndex);
  });

  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' && !lightbox.hidden) {
      prevBtn.click();
    }
    if (event.key === 'ArrowRight' && !lightbox.hidden) {
      nextBtnLightbox.click();
    }
  });

  /* ===== Quiz interactif ===== */
  const questions = [
    { title: 'Pour vos prochaines vacances, que choisissez-vous ?', choices: [
      { label: 'Visiter une ville et rencontrer ses habitants', type: 'reel' },
      { label: 'Explorer une ville en réalité virtuelle', type: 'virtuel' },
      { label: 'Lire un livre sur son histoire', type: 'intellectuel' }
    ] },
    { title: 'Comment préférez-vous découvrir un musée ?', choices: [
      { label: 'Me déplacer au musée', type: 'reel' },
      { label: 'Faire une visite virtuelle à 360°', type: 'virtuel' },
      { label: 'Étudier les œuvres dans un livre', type: 'intellectuel' }
    ] },
    { title: 'Que préférez-vous rapporter de votre voyage ?', choices: [
      { label: 'Des souvenirs et des photos personnelles', type: 'reel' },
      { label: 'Des captures de ma visite en ligne', type: 'virtuel' },
      { label: 'De nouvelles connaissances', type: 'intellectuel' }
    ] },
    { title: 'Vous avez une journée libre. Que faites-vous ?', choices: [
      { label: 'Partir en randonnée', type: 'reel' },
      { label: 'Explorer des paysages sur mon écran', type: 'virtuel' },
      { label: 'Découvrir une civilisation dans un livre', type: 'intellectuel' }
    ] },
    { title: 'Qu’est-ce qui rend un voyage intéressant ?', choices: [
      { label: 'Les rencontres et les sensations', type: 'reel' },
      { label: 'La possibilité de visiter sans me déplacer', type: 'virtuel' },
      { label: 'Les idées et les découvertes culturelles', type: 'intellectuel' }
    ] }
  ];
  const quizImages = {
    reel: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=80',
    virtuel: 'https://images.unsplash.com/photo-1626379953822-baec19c3accd?auto=format&fit=crop&w=600&q=80',
    intellectuel: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=600&q=80'
  };

  const resultats = {
    reel: {
      titre: 'Vous êtes un voyageur réel',
      description: 'Vous aimez le monde physique : les paysages, les odeurs, les rencontres et les imprévus font partie du voyage.'
    },
    virtuel: {
      titre: 'Vous êtes un voyageur virtuel',
      description: 'Vous préférez découvrir des lieux depuis votre écran grâce à la réalité virtuelle et aux visites interactives.'
    },
    intellectuel: {
      titre: 'Vous êtes un voyageur intellectuel',
      description: 'Vous voyagez par l’esprit : les livres, l&#39;art, l&#39;histoire et les idées sont vos meilleures destinations.'
    }
  };

  let questionIndex = 0;
  let scores = { reel: 0, virtuel: 0, intellectuel: 0 };
  let selected = null;

  const quizForm = document.getElementById('quiz-form');
  const quizResult = document.getElementById('quiz-result');
  const nextBtn = document.getElementById('quiz-next');
  const restartBtn = document.getElementById('quiz-restart');

  // Mélanger les réponses sans modifier leur catégorie.
  function melanger(liste) {
    const copie = [...liste];
    for (let i = copie.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copie[i], copie[j]] = [copie[j], copie[i]];
    }
    return copie;
  }

  function celebration() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const zone = document.createElement('div');
    zone.className = 'quiz-confetti';
    zone.setAttribute('aria-hidden', 'true');
    const couleurs = ['#38bdf8', '#818cf8', '#fbbf24', '#f472b6', '#34d399'];
    for (let i = 0; i < 65; i++) {
      const confetti = document.createElement('i');
      confetti.style.left = `${Math.random() * 100}%`;
      confetti.style.backgroundColor = couleurs[i % couleurs.length];
      confetti.style.animationDelay = `${Math.random() * 0.7}s`;
      confetti.style.setProperty('--drift', `${Math.random() * 160 - 80}px`);
      zone.appendChild(confetti);
    }
    document.body.appendChild(zone);
    window.setTimeout(() => zone.remove(), 3500);
  }

  function renderQuestion() {
    const question = questions[questionIndex];

    document.getElementById('q-current').textContent = questionIndex + 1;
    document.getElementById('q-total').textContent = questions.length;
    document.getElementById('q-fill').style.width = `${((questionIndex + 1) / questions.length) * 100}%`;
    document.getElementById('q-title').textContent = question.title;

    const choicesContainer = document.getElementById('q-choices');
    choicesContainer.innerHTML = '';

    selected = null;
    nextBtn.classList.add('disabled');
    nextBtn.disabled = true;

    melanger(question.choices).forEach((choice, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'choice';
      button.setAttribute('role', 'radio');
      button.setAttribute('aria-checked', 'false');
      button.innerHTML = `
        <img class="choice-image" src="${quizImages[choice.type]}" alt="">
        <span class="choice-letter">${String.fromCharCode(65 + index)}.</span>
        <span>${choice.label}</span>
        <input type="radio" name="quiz-choice" value="${choice.type}" aria-hidden="true">
      `;
      button.addEventListener('click', () => selectChoice(button, choice.type));
      button.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          event.preventDefault();
          const next = choicesContainer.children[index + 1] || choicesContainer.children[0];
          next.focus();
        }
        if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          event.preventDefault();
          const prev = choicesContainer.children[index - 1] || choicesContainer.children[choicesContainer.children.length - 1];
          prev.focus();
        }
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          button.click();
        }
      });
      choicesContainer.appendChild(button);
    });
  }

  function selectChoice(button, type) {
    selected = type;
    document.querySelectorAll('.choice').forEach((choice) => {
      choice.classList.remove('selected');
      choice.setAttribute('aria-checked', 'false');
    });
    button.classList.add('selected');
    button.setAttribute('aria-checked', 'true');
    nextBtn.classList.remove('disabled');
    nextBtn.disabled = false;
  }

  function showResult() {
    quizForm.hidden = true;
    quizResult.hidden = false;
    celebration();
    quizResult.classList.remove('result-appear');
    void quizResult.offsetWidth;
    quizResult.classList.add('result-appear');
    quizResult.scrollIntoView({ behavior: 'smooth', block: 'center' });

    const types = ['reel', 'virtuel', 'intellectuel'];
    let best = types[0];
    const maxScore = Math.max(...types.map(type => scores[type]));
    const winners = types.filter(type => scores[type] === maxScore);
    best = winners[0];
    if (winners.length > 1) {
      document.getElementById('result-title').textContent = 'Vous aimez plusieurs façons de voyager';
      document.getElementById('result-description').textContent = 'Vous appréciez autant ces styles : ' + winners.map(type => ({ reel: 'réel', virtuel: 'virtuel', intellectuel: 'intellectuel' })[type]).join(' et ') + '.';
      return;
    }

    document.getElementById('result-title').textContent = resultats[best].titre;
    document.getElementById('result-description').textContent = resultats[best].description.replace('&#39;', "'");
  }

  nextBtn.addEventListener('click', () => {
    if (!selected || nextBtn.classList.contains('disabled')) {
      return;
    }

    scores[selected] += 1;
    questionIndex += 1;

    if (questionIndex >= questions.length) {
      showResult();
    } else {
      renderQuestion();
    }
  });

  restartBtn.addEventListener('click', () => {
    questionIndex = 0;
    scores = { reel: 0, virtuel: 0, intellectuel: 0 };
    quizResult.hidden = true;
    quizForm.hidden = false;
    renderQuestion();
  });

  renderQuestion();
})();