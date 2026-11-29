(() => {
  const languageButtons = Array.from(document.querySelectorAll('[data-language-choice]'));
  let savedLanguage = null;
  try {
    savedLanguage = localStorage.getItem('kadjar-guide-language');
  } catch {
    savedLanguage = null;
  }
  if (savedLanguage && ['both', 'uk', 'cs'].includes(savedLanguage)) {
    document.body.dataset.language = savedLanguage;
  }

  languageButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.languageChoice === document.body.dataset.language));
    button.addEventListener('click', () => {
      document.body.dataset.language = button.dataset.languageChoice;
      try {
        localStorage.setItem('kadjar-guide-language', button.dataset.languageChoice);
      } catch {
        // Language switching still works when browser storage is unavailable.
      }
      languageButtons.forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });
    });
  });

  const checks = Array.from(document.querySelectorAll('[data-check]'));
  const progressBar = document.querySelector('[data-progress-bar]');
  const progressLabel = document.querySelector('[data-progress-label]');
  const progressTrack = document.querySelector('.progress-track');
  const checkStorageKey = 'kadjar-guide-checks';
  let savedChecks = [];
  try {
    savedChecks = JSON.parse(localStorage.getItem(checkStorageKey) || '[]');
  } catch {
    savedChecks = [];
  }

  checks.forEach((check, index) => {
    check.checked = savedChecks[index] === true;
  });

  function updateProgress() {
    const completed = checks.filter((check) => check.checked).length;
    const total = checks.length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    progressBar.style.width = percentage + '%';
    progressLabel.textContent = completed + ' / ' + total;
    progressTrack.setAttribute('aria-valuemax', String(total));
    progressTrack.setAttribute('aria-valuenow', String(completed));
    try {
      localStorage.setItem(checkStorageKey, JSON.stringify(checks.map((check) => check.checked)));
    } catch {
      // Checklist progress is usable for the current page session without storage.
    }
  }

  checks.forEach((check) => check.addEventListener('change', updateProgress));
  document.querySelectorAll('[data-reset]').forEach((button) => {
    button.addEventListener('click', () => {
      checks.forEach((check) => { check.checked = false; });
      updateProgress();
    });
  });
  updateProgress();

  const lightContent = {
    drl: {
      title: ['Денні ходові вогні', 'Světla pro denní svícení'],
      text: ['Увімкни режим денних ходових вогнів і перевір передні світлові смуги. Окремої контрольної лампи денного світла на панелі може не бути.', 'Zapni denní svícení a zkontroluj přední světelné pásy. Samostatná kontrolka denního svícení na přístrojové desce nemusí být.'],
      icon: null,
      iconNote: ['Окремої контрольної лампи DRL може не бути. Перевіряй самі світлові смуги.', 'Samostatná kontrolka denního svícení nemusí být k dispozici. Zkontroluj samotné světelné pásy.']
    },
    position: {
      title: ['Габаритні вогні', 'Obrysová světla'],
      text: ['Увімкни габаритні вогні. Перевір передні й задні вогні, а також підсвічування номерного знака.', 'Zapni obrysová světla. Zkontroluj přední i zadní světla a také osvětlení registrační značky.'],
      icon: 'position'
    },
    low: {
      title: ['Ближнє світло', 'Potkávací světla'],
      text: ['Увімкни ближнє світло. Перевір, що світять обидві передні фари, а на панелі з’явився відповідний індикатор, якщо він передбачений.', 'Zapni potkávací světla. Zkontroluj, že svítí oba přední světlomety a na přístrojové desce se rozsvítí příslušná kontrolka, pokud ji vůz zobrazuje.'],
      icon: 'low'
    },
    high: {
      title: ['Дальнє світло', 'Dálková světla'],
      text: ['Увімкни дальнє світло коротким або постійним переміщенням важеля за інструкцією авто. Перевір обидві фари й синій індикатор дальнього світла.', 'Zapni dálková světla krátkým nebo trvalým přitažením páčky podle návodu vozidla. Zkontroluj oba světlomety a modrou kontrolku dálkových světel.'],
      icon: 'high'
    },
    turn: {
      title: ['Покажчики повороту й аварійна сигналізація', 'Směrová a výstražná světla'],
      text: ['Перевір лівий і правий покажчики повороту окремо. Потім увімкни аварійну сигналізацію та обійди авто: мають блимати всі покажчики.', 'Zkontroluj samostatně levá a pravá směrová světla. Potom zapni výstražná světla a obejdi auto: blikat mají všechny směrovky.'],
      icon: 'turn'
    },
    'front-fog': {
      title: ['Передні протитуманні ліхтарі', 'Přední mlhová světla'],
      text: ['Увімкни передні протитуманні ліхтарі лише якщо вони встановлені на цьому авто. Перевір обидва передні ліхтарі та зелений індикатор на панелі.', 'Zapni přední mlhová světla, pokud jsou ve výbavě vozidla. Zkontroluj oba přední světlomety a zelenou kontrolku na přístrojové desce.'],
      icon: 'front-fog'
    },
    'rear-fog': {
      title: ['Задній протитуманний ліхтар', 'Zadní mlhové světlo'],
      text: ['Увімкни задній протитуманний ліхтар за інструкцією авто. Перевір його ззаду та жовтий індикатор на панелі. Вимкни його, коли видимість покращиться.', 'Zapni zadní mlhové světlo podle návodu vozidla. Zkontroluj ho zezadu a žlutou kontrolku na přístrojové desce. Jakmile se viditelnost zlepší, vypni ho.'],
      icon: 'rear-fog'
    },
    brake: {
      title: ['Стоп-сигнали', 'Brzdová světla'],
      text: ['Натисни педаль гальма. Перевір усі задні стоп-сигнали, включно з додатковим верхнім стоп-сигналом.', 'Sešlápni brzdový pedál. Zkontroluj všechna zadní brzdová světla včetně přídavného horního brzdového světla.'],
      icon: null,
      iconNote: ['Окремого контрольного символу стоп-сигналів на панелі немає. Перевір зовнішні ліхтарі.', 'Brzdová světla nemají samostatnou kontrolku na přístrojové desce. Zkontroluj vnější svítilny.'],
      assist: true,
      assistCopy: ['Потрібна друга людина: нехай натисне гальмо, поки ти перевіряєш вогні ззаду, або навпаки.', 'Je potřeba druhá osoba: ať sešlápne brzdu, zatímco ty kontroluješ světla zezadu, nebo naopak.']
    },
    reverse: {
      title: ['Світло заднього ходу', 'Zpětná světla'],
      text: ['На надійно зафіксованому автомобілі увімкни запалювання та задню передачу за інструкцією авто. Перевір біле світло ззаду.', 'U bezpečně zajištěného vozidla zapni zapalování a zpátečku podle návodu. Zkontroluj bílé světlo vzadu.'],
      icon: null,
      iconNote: ['Окремого контрольного символу світла заднього ходу на панелі немає. Перевір зовнішній ліхтар.', 'Zpětná světla nemají samostatnou kontrolku na přístrojové desce. Zkontroluj vnější svítilnu.'],
      assist: true,
      assistCopy: ['Потрібна друга людина, яка подивиться на задні ліхтарі. Авто має бути зафіксоване стоянковим гальмом; не стій за ним, якщо воно може рушити.', 'Je potřeba druhá osoba, která se podívá na zadní svítilny. Auto musí být zajištěné parkovací brzdou; nestůj za ním, pokud by se mohlo rozjet.']
    },
    plate: {
      title: ['Підсвічування номерного знака', 'Osvětlení registrační značky'],
      text: ['Увімкни габаритні вогні та перевір, що номерний знак ззаду підсвічується й залишається читабельним.', 'Zapni obrysová světla a zkontroluj, že je zadní registrační značka osvětlená a čitelná.'],
      icon: null,
      iconNote: ['Підсвічування номерного знака перевіряють зовні; окремого символу на панелі немає.', 'Osvětlení registrační značky kontroluj zvenku; samostatný symbol na přístrojové desce není.']
    }
  };

  const lightButtons = Array.from(document.querySelectorAll('[data-light]'));
  const lightTitle = document.querySelector('[data-light-title]');
  const lightInstruction = document.querySelector('[data-light-instruction]');
  const lightIcon = document.querySelector('[data-light-icon]');
  const assistPanel = document.querySelector('[data-light-assist]');
  const assistCopy = document.querySelector('[data-light-assist-copy]');
  const iconSymbols = {
    position: 'dash-position',
    low: 'dash-low',
    high: 'dash-high',
    'front-fog': 'dash-front-fog',
    'rear-fog': 'dash-rear-fog',
    turn: 'dash-turn',
  };

  function pairText(uk, cs) {
    const ukSpan = document.createElement('span');
    const csSpan = document.createElement('span');
    ukSpan.className = 'lang-uk';
    csSpan.className = 'lang-cs';
    ukSpan.textContent = uk;
    csSpan.textContent = cs;
    return [ukSpan, csSpan];
  }

  function selectLight(key, activeButton) {
    const item = lightContent[key];
    if (!item) return;
    lightButtons.forEach((button) => {
      const active = button === activeButton;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    lightTitle.replaceChildren(...pairText(item.title[0], item.title[1]));
    lightInstruction.replaceChildren(...pairText(item.text[0], item.text[1]));
    if (item.icon) {
      lightIcon.innerHTML = '<svg viewBox="0 0 120 72" aria-hidden="true" focusable="false"><use href="#' + iconSymbols[item.icon] + '"></use></svg>';
      lightIcon.setAttribute('aria-label', item.title[0] + ' / ' + item.title[1]);
    } else {
      lightIcon.replaceChildren(...pairText(item.iconNote[0], item.iconNote[1]));
      lightIcon.setAttribute('aria-label', item.iconNote[0] + ' / ' + item.iconNote[1]);
    }
    lightIcon.classList.toggle('has-note', !item.icon);
    lightIcon.style.color = item.icon === 'high' ? '#68a8ff' : item.icon === 'rear-fog' ? '#f0c45b' : '#34d399';
    assistPanel.hidden = !item.assist;
    if (item.assist) assistCopy.replaceChildren(...pairText(item.assistCopy[0], item.assistCopy[1]));
  }

  lightButtons.forEach((button) => {
    button.addEventListener('click', () => selectLight(button.dataset.light, button));
  });

  document.querySelectorAll('[data-symbol]').forEach((symbol) => {
    const iconId = iconSymbols[symbol.dataset.symbol];
    symbol.innerHTML = '<svg viewBox="0 0 120 72" focusable="false"><use href="#' + iconId + '"></use></svg>';
  });
  selectLight('drl', lightButtons.find((button) => button.dataset.light === 'drl'));

  const dialog = document.querySelector('[data-photo-dialog]');
  const dialogImage = document.querySelector('[data-dialog-image]');
  const dialogCaption = document.querySelector('[data-dialog-caption]');
  function openPhoto(image, alt, caption) {
    dialogImage.src = image;
    dialogImage.alt = alt;
    dialogCaption.textContent = caption;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  document.querySelectorAll('[data-photo]').forEach((button) => {
    button.addEventListener('click', () => {
      const image = button.dataset.photo;
      const caption = document.body.dataset.language === 'cs'
        ? button.dataset.captionCs
        : document.body.dataset.language === 'uk'
          ? button.dataset.captionUk
          : button.dataset.captionUk + ' / ' + button.dataset.captionCs;
      const galleryImage = document.querySelector('[data-gallery-image]');
      galleryImage.src = image;
      galleryImage.alt = button.dataset.alt;
      document.querySelector('.print-gallery-main').src = image;
      const captionNode = document.querySelector('[data-gallery-caption]');
      captionNode.replaceChildren(...pairText(button.dataset.captionUk, button.dataset.captionCs));
      document.querySelectorAll('[data-photo]').forEach((item) => {
        const selected = item === button;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
    });
  });

  document.querySelectorAll('[data-open-photo]').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.hasAttribute('data-engine-photo')) {
        openPhoto('assets/engine-bay.jpg', 'Моторний відсік з підписами українською та чеською', 'Під капотом / Pod kapotou');
      } else {
        const image = document.querySelector('[data-gallery-image]');
        const caption = document.querySelector('[data-gallery-caption]');
        openPhoto(image.src, image.alt, caption.textContent.replace(/\s+/g, ' ').trim());
      }
    });
  });
  document.querySelector('[data-open-symbol-overview]').addEventListener('click', () => {
    const caption = document.body.dataset.language === 'cs'
      ? 'Přehled hlavních symbolů a světel'
      : document.body.dataset.language === 'uk'
        ? 'Огляд основних символів і світла'
        : 'Огляд основних символів і світла / Přehled hlavních symbolů a světel';
    openPhoto(
      'assets/kadjar-dashboard-symbols.jpg',
      'Двомовний огляд символів Renault Kadjar / Dvojjazyčný přehled symbolů Renault Kadjar',
      caption
    );
  });
  document.querySelector('[data-close-photo]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  document.querySelectorAll('[data-print]').forEach((button) => {
    button.addEventListener('click', () => window.print());
  });
})();
