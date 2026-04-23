/**
 * Динамический загрузчик контента для сайта "Зов Предков"
 */

class ContentLoader {
  constructor() {
    this.content = null;
    this.isLoading = false;
    this.loadingStartTime = Date.now();
    this.minLoadingTime = 2000; // Минимальное время показа лоадера
  }

  /**
   * Инициализация загрузчика
   */
  async init() {
    if (this.isLoading) {
      console.log('Content loader already loading, skipping init');
      return;
    }
    
    // Проверяем, не показан ли уже лоадер
    if (document.getElementById('pageLoader')) {
      console.log('Page loader already exists, skipping showLoader');
      this.isLoading = true;
    } else {
      this.isLoading = true;
      this.showLoader();
    }
    
    try {
      await this.loadContent();
      await this.waitMinLoadingTime();
      this.renderContent();
      this.hideLoader();
    } catch (error) {
      console.error('Ошибка загрузки контента:', error);
      this.showError();
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Показать лоадер
   */
  showLoader() {
    document.body.classList.add('loading');
    
    // Создаем HTML лоадера
    const loaderHTML = `
      <div class="page-loader" id="pageLoader">
        <div class="loader-container">
          <img src="/img/logo2.svg" alt="Зов Предков" class="loader-logo">
          <div class="loader-spinner">
            <div class="spinner-ring"></div>
            <div class="spinner-ring"></div>
            <div class="spinner-ring"></div>
          </div>
          <div class="loader-text">Загружаем традиции...</div>
          <div class="loader-progress">
            <div class="loader-progress-bar"></div>
          </div>
        </div>
        <div class="loader-steam">
          <div class="steam-particle"></div>
          <div class="steam-particle"></div>
          <div class="steam-particle"></div>
          <div class="steam-particle"></div>
          <div class="steam-particle"></div>
        </div>
      </div>
    `;
    
    document.body.insertAdjacentHTML('afterbegin', loaderHTML);
  }

  /**
   * Скрыть лоадер
   */
  hideLoader() {
    const loader = document.getElementById('pageLoader');
    if (loader && !loader.classList.contains('fade-out')) {
      console.log('Hiding page loader');
      loader.classList.add('fade-out');
      setTimeout(() => {
        if (loader.parentNode) {
          loader.remove();
        }
        document.body.classList.remove('loading');
      }, 500);
    } else if (!loader) {
      console.log('Page loader not found, removing loading class from body');
      document.body.classList.remove('loading');
    }
  }

  /**
   * Ожидание минимального времени загрузки
   */
  async waitMinLoadingTime() {
    const elapsed = Date.now() - this.loadingStartTime;
    const remaining = this.minLoadingTime - elapsed;
    
    if (remaining > 0) {
      await new Promise(resolve => setTimeout(resolve, remaining));
    }
  }

  /**
   * Загрузка контента из JSON
   */
  async loadContent() {
    try {
      const response = await fetch('/content/site-content.json');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      this.content = await response.json();
    } catch (error) {
      throw new Error(`Не удалось загрузить контент: ${error.message}`);
    }
  }

  /**
   * Отображение контента на странице
   */
  renderContent() {
    if (!this.content) return;

    // Мета-теги теперь обрабатываются только в SEO загрузчике
    // this.renderMeta(); // УДАЛЕНО: избегаем конфликтов с seo-loader
    this.renderNavigation();
    this.renderHero();
    this.renderServices();
    this.renderAbout();
    this.renderRental();
    this.renderPromotions();
    this.renderGallery();
    this.renderReviews();
    this.renderContact();
    this.renderFooter();
    this.renderModals();
    
    // Инициализируем модальные окна после их создания
    this.initializeModals();
    
    // Уведомляем SEO загрузчик о завершении загрузки контента
    document.dispatchEvent(new CustomEvent('contentLoaded'));
    console.log('Content loading completed, SEO can now be applied to dynamic elements');
  }

  /**
   * Обновление мета-информации
   * ВАЖНО: Пропускаем если SEO контент уже загружен, чтобы избежать конфликтов
   */
  renderMeta() {
    // Проверяем, загружен ли уже SEO контент
    if (window.seoLoader && window.seoLoader.isLoaded) {
      console.log('SEO content already loaded, skipping meta rendering from site-content');
      return;
    }

    const { meta } = this.content;
    
    // Устанавливаем title только если SEO не загружен
    if (meta.title) {
      document.title = meta.title;
    }
    
    // Обновляем или создаем meta description только если SEO не загружен
    if (meta.description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
      }
      metaDesc.content = meta.description;
    }
  }

  /**
   * Отображение навигации
   */
  renderNavigation() {
    const { navigation } = this.content;
    const navbarContainer = document.querySelector('[data-content="navbar"]');
    
    if (navbarContainer) {
      const menuLeft = navigation.menuLeft || [];
      const menuRight = navigation.menuRight || [];
      navbarContainer.innerHTML = `
        <div class="navbar-side navbar-side-left">
          <ul class="navbar-nav navbar-nav-left">
            ${menuLeft.map(item =>
              `<li class="nav-item"><a href="${item.href}" class="nav-link">${item.text}</a></li>`
            ).join('')}
          </ul>
        </div>

        <a href="#" class="navbar-brand font-accent" aria-label="Зов Предков - Логотип банного комплекса">
          <span class="top-logo" role="img" aria-label="Зов Предков" style="--logo-url: url('${navigation.logo}')"></span>
        </a>

        <div class="navbar-side navbar-side-right">
          <ul class="navbar-nav navbar-nav-right">
            ${menuRight.map(item =>
              `<li class="nav-item"><a href="${item.href}" class="nav-link">${item.text}</a></li>`
            ).join('')}
          </ul>
          <div class="phone-wrap">
            <a class="phone nav-link" href="tel:${navigation.phone.number}" aria-label="${navigation.phone.text}"><i class="fas fa-phone phone-icon" aria-hidden="true"></i><span class="phone-text">${navigation.phone.text}</span></a>
          </div>
        </div>

        <div class="navbar-mobile-wrap" id="navbarNav">
          <ul class="navbar-nav navbar-nav-mobile">
            ${[...menuLeft, ...menuRight].map(item =>
              `<li class="nav-item"><a href="${item.href}" class="nav-link">${item.text}</a></li>`
            ).join('')}
          </ul>
        </div>

        <button class="navbar-toggler" id="menuToggle" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
          <span class="navbar-toggler-icon"></span>
          <span class="navbar-toggler-icon"></span>
        </button>
      `;
      
      // Инициализируем бургер-меню после создания навигации
      this.initializeBurgerMenu();
    }
  }

  /**
   * Инициализация бургер-меню
   */
  initializeBurgerMenu() {
    setTimeout(() => {
      const menuToggle = document.getElementById('menuToggle');
      const navbarNav = document.getElementById('navbarNav');
      
      if (menuToggle && navbarNav) {
        // Удаляем старые обработчики
        menuToggle.removeEventListener('click', menuToggle._clickHandler);
        
        // Создаем новый обработчик
        menuToggle._clickHandler = function() {
          menuToggle.classList.toggle('active');
          navbarNav.classList.toggle('active');
        };
        
        menuToggle.addEventListener('click', menuToggle._clickHandler);
        
        // Закрытие меню при клике на ссылки
        const navLinks = navbarNav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
          link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navbarNav.classList.remove('active');
          });
        });
        
        console.log('Burger menu initialized');
      }
    }, 50);
  }

  /**
   * Отображение героя
   */
  renderHero() {
    const { hero } = this.content;
    const heroContainer = document.querySelector('[data-content="hero"]');
    
    if (heroContainer) {
      heroContainer.innerHTML = `
        <div>
          <a href="${hero.cta.href}" class="btn btn-primary btn-lg">${hero.cta.text}</a>
        </div>
      `;
    }
  }

  /**
   * Отображение услуг
   */
  renderServices() {
    const { services } = this.content;
    
    // Заголовок и описание
    const servicesHeader = document.querySelector('[data-content="services-header"]');
    if (servicesHeader) {
      servicesHeader.innerHTML = `
        <h2 class="text-2xl font-accent text-light">${services.title}</h2>
        <p class="text-lg text-light mt-md mb-lg">${services.description}</p>
        <div class="section-divider"></div>
      `;
    }
    
    // Фильтры
    const filtersContainer = document.querySelector('[data-content="services-filters"]');
    if (filtersContainer) {
      filtersContainer.innerHTML = services.filters.map(filter => 
        `<button class="filter-btn ${filter.value === 'all' ? 'active' : ''}" data-filter="${filter.value}">${filter.text}</button>`
      ).join('');
    }
    
    // Услуги
    const servicesGrid = document.querySelector('[data-content="services-grid"]');
    if (servicesGrid) {
      servicesGrid.innerHTML = services.items.map(service => `
        <div class="service-card card shadow-lg" data-category="${service.category}">
          <div class="service-image">
            <img src="${service.image}" alt="${service.title}" class="w-full h-48 object-cover rounded-t-lg">
          </div>
          <div class="service-content p-md">
            <div class="service-category text-sm text-accent font-bold mb-sm">${this.getCategoryDisplayName(service.category)}</div>
            <h3 class="text-lg font-accent text-primary mb-sm">${service.title}</h3>
            <p class="text-sm mb-md">${service.description}</p>
            <div class="service-price text-xl font-bold text-accent">${service.price}</div>
          </div>
        </div>
      `).join('');
    }

    // Initialize service filters after content is loaded
    this.initializeServiceFilters();
  }

  /**
   * Получить отображаемое название категории
   */
  getCategoryDisplayName(category) {
    const categoryMap = {
      'парения': 'Парения',
      'spa': 'SPA-услуги',
      'массаж': 'Массаж',
      'пакет': 'Пакет услуг'
    };
    return categoryMap[category] || category;
  }

  /**
   * Отображение раздела "О нас"
   */
  renderAbout() {
    const { about } = this.content;
    
    // Заголовок
    const aboutHeader = document.querySelector('[data-content="about-header"]');
    if (aboutHeader) {
      aboutHeader.innerHTML = `
        <h2 class="text-2xl font-accent text-primary">${about.title}</h2>
        <div class="section-divider"></div>
      `;
    }
    
    // Контент
    const aboutContent = document.querySelector('[data-content="about-content"]');
    if (aboutContent) {
      aboutContent.innerHTML = `
        <div class="about-image">
          <div class="">
            <img src="${about.image}" alt="Русская баня" class="w-full">
          </div>
        </div>
        <div class="about-content">
          <h3 class="text-xl font-accent text-primary mb-md">${about.content.title}</h3>
          <p class="mb-md">${about.content.paragraphs[0]}</p>
          <p class="mb-md">${about.content.paragraphs[1]}</p>
          <ul class="feature-list">
            ${about.content.features.map(feature => 
              `<li><i class="${feature.icon} text-accent"></i> ${feature.text}</li>`
            ).join('')}
          </ul>
        </div>
      `;
    }
  }

  /**
   * Отображение раздела аренды
   */
  renderRental() {
    const { rental } = this.content;
    
    // Заголовок
    const rentalHeader = document.querySelector('[data-content="rental-header"]');
    if (rentalHeader) {
      rentalHeader.innerHTML = `
        <h2 class="text-2xl font-accent text-light">${rental.title}</h2>
        <p class="text-center mb-md text-light">${rental.description}</p>
        <div class="section-divider"></div>
      `;
    }
    
    // Карточки аренды
    const rentalCards = document.querySelector('[data-content="rental-cards"]');
    if (rentalCards) {
      rentalCards.innerHTML = rental.options.map(option => `
        <div class="rental-card ${option.id}-rental">
          <div class="rental-card-image">
            <img src="${option.image}" alt="${option.title}">
          </div>
          <div class="rental-card-content">
            <h3 class="rental-card-title">${option.title}</h3>
            <p class="rental-card-description">${option.description}</p>
            ${option.price ? `<div class="rental-card-price">${option.price}</div>` : ''}
            <button class="btn btn-accent rental-details-btn" data-rental="${option.id}">Подробности</button>
          </div>
        </div>
      `).join('');
    }
  }

  /**
   * Отображение акций
   */
  renderPromotions() {
    const { promotions } = this.content;
    
    // Заголовок
    const promotionsHeader = document.querySelector('[data-content="promotions-header"]');
    if (promotionsHeader) {
      promotionsHeader.innerHTML = `
        <h2 class="text-2xl font-accent text-primary">${promotions.title}</h2>
        <p>${promotions.description}</p>
        <div class="section-divider"></div>
      `;
    }
    
    // Элементы акций
    const promotionsGrid = document.querySelector('[data-content="promotions-grid"]');
    if (promotionsGrid) {
      promotionsGrid.innerHTML = promotions.items.map(promo => `
        <div class="feature text-center">
          <div class="feature-icon mb-md">
            <i class="${promo.icon} text-2xl text-accent"></i>
          </div>
          <h3 class="text-lg font-accent mb-sm">${promo.title}</h3>
          <p>${promo.description}</p>
        </div>
      `).join('');
    }
  }

  /**
   * Отображение галереи
   */
  renderGallery() {
    const { gallery } = this.content;
    
    // Заголовок
    const galleryHeader = document.querySelector('[data-content="gallery-header"]');
    if (galleryHeader) {
      galleryHeader.innerHTML = `
        <h2 class="text-2xl font-accent text-primary">${gallery.title}</h2>
        <p class="text-center mb-md text-dark">${gallery.description}</p>
        <div class="section-divider"></div>
      `;
    }
    
    // Изображения галереи
    const carousel = document.querySelector('[data-content="gallery-carousel"]');
    if (carousel) {
      carousel.innerHTML = gallery.images.map(image => 
        `<img src="${image.src}" alt="${image.alt}">`
      ).join('');
      
      // Переинициализируем карусель после загрузки новых изображений
      this.reinitializeCarousel();
    }
  }

  /**
   * Переинициализация карусели
   */
  reinitializeCarousel() {
    // Ждем немного, чтобы DOM обновился и изображения загрузились
    setTimeout(() => {
      if (typeof initCarousel === 'function') {
        console.log('Reinitializing carousel after content load');
        initCarousel();
      } else {
        console.warn('Функция initCarousel не найдена');
      }
    }, 300);
  }

  /**
   * Отображение отзывов
   */
  renderReviews() {
    const { reviews } = this.content;
    if (!reviews) return;
    
    // Заголовок
    const reviewsHeader = document.querySelector('[data-content="reviews-header"]');
    if (reviewsHeader) {
      reviewsHeader.innerHTML = `
        <h2 class="text-2xl font-accent text-light">${reviews.title}</h2>
        <p class="text-lg text-light mt-md mb-lg">${reviews.description}</p>
        <div class="section-divider"></div>
      `;
    }
    
    // Карточки отзывов
    const reviewsGrid = document.querySelector('[data-content="reviews-grid"]');
    if (reviewsGrid) {
      reviewsGrid.innerHTML = reviews.items.map(review => `
        <div class="review-card">
          <div class="review-header">
            <div class="review-avatar">
              <img src="${review.avatar}" alt="${review.author}">
            </div>
            <div class="review-author-info">
              <div class="review-author">${review.author}</div>
              <div class="review-date">${this.formatDate(review.date)}</div>
            </div>
          </div>
          <div class="review-rating">
            ${this.renderStars(review.rating)}
          </div>
          <div class="review-text">${review.text}</div>
        </div>
      `).join('');
    }
    
    // Ссылка на все отзывы
    const reviewsLink = document.querySelector('[data-content="reviews-link"]');
    if (reviewsLink) {
      reviewsLink.innerHTML = `
        <a href="${reviews.twogisLink}" target="_blank" rel="noopener noreferrer" class="reviews-link-btn">
          <i class="fas fa-external-link-alt"></i>
          <span>Все отзывы на 2ГИС</span>
        </a>
      `;
    }
  }

  /**
   * Генерация звёзд рейтинга
   */
  renderStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars += '<i class="fas fa-star review-star"></i>';
      } else {
        stars += '<i class="far fa-star review-star empty"></i>';
      }
    }
    return stars;
  }

  /**
   * Форматирование даты
   */
  formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('ru-RU', options);
  }

  /**
   * Инициализация фильтров услуг
   */
  initializeServiceFilters() {
    // Ждем немного, чтобы DOM обновился
    setTimeout(() => {
      if (typeof window.initServiceFilters === 'function') {
        window.initServiceFilters();
        console.log('Service filters initialized after content load');
      } else {
        console.warn('Функция initServiceFilters не найдена');
      }
    }, 100);
  }

  /**
   * Старый метод инициализации модальных окон аренды (заменен на новый)
   */
  initializeRentalModalsOld() {
    // Этот метод больше не используется, заменен на initializeRentalModals в initializeModals
    console.log('Old rental modals initialization method called - using new method instead');
  }

  /**
   * Отображение контактов
   */
  renderContact() {
    const { contact } = this.content;
    
    const mapContainer = document.querySelector('[data-content="contact-map"]');
    if (mapContainer) {
      mapContainer.innerHTML = `
        <iframe
          src="${contact.map.src}"
          width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"></iframe>
      `;
    }
  }

  /**
   * Отображение футера
   */
  renderFooter() {
    const { footer } = this.content;
    
    // Основной контент футера
    const footerContent = document.querySelector('[data-content="footer-content"]');
    if (footerContent) {
      footerContent.innerHTML = `
        <div class="grid grid-cols-1 md-grid-cols-4 gap-lg">
          <!-- Колонка 1: Контакты -->
          <div class="footer-column">
            <h3 class="text-lg font-accent mb-md">${footer.company}</h3>
            <div class="contact-item mb-sm">
              <i class="fas fa-map-marker-alt"></i>
              <span>${footer.contact.address}</span>
            </div>
            <div class="contact-item mb-sm">
              <i class="fas fa-phone"></i>
              <a href="tel:${footer.contact.phone}">${footer.contact.phone}</a>
            </div>
            <div class="contact-item mb-sm">
              <i class="fas fa-envelope"></i>
              <a href="mailto:${footer.contact.email}">${footer.contact.email}</a>
            </div>
            <div class="hours-item">
              <span class="day">Ежедневно:</span>
              <span class="time">${footer.contact.hours.split(': ')[1]}</span>
            </div>
          </div>

          <!-- Колонка 2: Навигация -->
          <div class="footer-column">
            <h3 class="text-lg font-accent mb-md">Навигация</h3>
            <ul class="footer-links">
              ${footer.navigation.map(link => 
                `<li><a href="${link.href}">${link.text}</a></li>`
              ).join('')}
            </ul>
          </div>

          <!-- Колонка 3: Социальные сети -->
          <div class="footer-column">
            <h3 class="text-lg font-accent mb-md">Социальные сети</h3>
            <div class="social-links">
              ${footer.social.map(social => 
                `<a href="${social.href}" class="social-link" target="_blank" rel="noopener"><i class="${social.icon}"></i></a>`
              ).join('')}
            </div>
          </div>

          <!-- Колонка 4: Дополнительно -->
          <div class="footer-column">
            <h3 class="text-lg font-accent mb-md">Дополнительно</h3>
            <button class="btn btn-accent w-full" type="button" data-modal-open="callbackModal">Забронировать</button>
            <p class="text-sm mt-sm">Оставьте заявку — мы перезвоним.</p>
          </div>
        </div>
      `;
    }
    
    // Копирайт
    const footerBottom = document.querySelector('[data-content="footer-bottom"]');
    if (footerBottom) {
      footerBottom.innerHTML = `<p>${footer.copyright}</p>`;
    }
  }

  /**
   * Отображение модальных окон
   */
  renderModals() {
    const { modals, rental } = this.content;
    const modalsContainer = document.querySelector('[data-content="modals"]');
    
    if (modalsContainer) {
      // Создаем все модальные окна
      modalsContainer.innerHTML = `
        ${this.createBookingModal(modals.booking)}
        ${this.createSuccessModal(modals.success)}
        ${this.createErrorModal(modals.error)}
        ${rental.options.map(option => this.createRentalModal(option)).join('')}
      `;
    }
  }

  /**
   * Создание модального окна бронирования
   */
  createBookingModal(booking) {
    return `
      <!-- Booking Modal Dialog -->
      <div id="callbackModal" class="modal">
        <div class="modal-overlay"></div>
        <div class="modal-content">
          <div class="modal-header">
            <h2 class="text-2xl font-accent text-primary">${booking.title}</h2>
            <button class="modal-close" aria-label="Закрыть модальное окно">
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div class="modal-body">
            <div class="grid grid-cols-1 md-grid-cols-1 gap-lg">
              <div class="booking-form">
                <form class="" id="bookingForm">
                  <input type="hidden" id="serviceType" name="serviceType" value="">
                  ${booking.form.fields.map(field => {
                    if (field.type === 'select') {
                      return `
                        <div class="form-group mb-md">
                          <label for="${field.id}" class="form-label">${field.label}</label>
                          <select id="${field.id}" name="${field.name}" class="form-control" ${field.required ? 'required' : ''}>
                            ${field.options.map(option => 
                              `<option value="${option.value}" ${option.disabled ? 'disabled' : ''} ${option.selected ? 'selected' : ''}>${option.text}</option>`
                            ).join('')}
                          </select>
                        </div>
                      `;
                    } else {
                      return `
                        <div class="form-group mb-md">
                          <label for="${field.id}" class="form-label">${field.label}</label>
                          <input type="${field.type}" id="${field.id}" name="${field.name}" class="form-control" placeholder="${field.placeholder || ''}" ${field.required ? 'required' : ''}>
                        </div>
                      `;
                    }
                  }).join('')}
                  <button type="submit" class="btn btn-primary w-full steam-effect">${booking.form.submitText}</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Создание модального окна успеха
   */
  createSuccessModal(success) {
    return `
      <!-- Success Modal -->
      <div id="successModal" class="modal">
        <div class="modal-overlay"></div>
        <div class="modal-content success-modal-content">
          <div class="modal-header success-header">
            <h2 class="text-2xl font-accent text-primary">
              <i class="${success.icon} text-accent"></i>
              ${success.title}
            </h2>
            <button class="modal-close" aria-label="Закрыть модальное окно">
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div class="modal-body">
            <div class="success-message">
              <p class="text-lg mb-md">${success.message}</p>
              <p class="mb-lg">${success.description}</p>
              <div class="success-actions">
                <button class="btn btn-primary modal-close">${success.buttonText}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Создание модального окна ошибки
   */
  createErrorModal(error) {
    return `
      <!-- Error Modal -->
      <div id="errorModal" class="modal">
        <div class="modal-overlay"></div>
        <div class="modal-content error-modal-content">
          <div class="modal-header error-header">
            <h2 class="text-2xl font-accent text-primary">
              <i class="${error.icon} text-accent"></i>
              ${error.title}
            </h2>
            <button class="modal-close" aria-label="Закрыть модальное окно">
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div class="modal-body">
            <div class="error-message">
              <p class="text-lg mb-md">${error.message}</p>
              <p class="mb-lg">${error.description}</p>
              <div class="error-actions">
                ${error.buttons.map(btn => 
                  btn.href ? 
                    `<a href="${btn.href}" class="${btn.class}">${btn.text}</a>` :
                    `<button class="${btn.class}">${btn.text}</button>`
                ).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Создание модального окна аренды
   */
  createRentalModal(option) {
    const modalId = `${option.id}RentalModal`;
    const details = option.details || {};
    
    return `
      <!-- ${option.title} Modal -->
      <div id="${modalId}" class="modal">
        <div class="modal-overlay"></div>
        <div class="modal-content rental-modal-content">
          <div class="modal-header">
            <h2 class="text-2xl font-accent text-primary">${option.title}</h2>
            <button class="modal-close" aria-label="Закрыть модальное окно">
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div class="modal-body">
            <div class="rental-modal-image">
              <img src="${option.image}" alt="${option.title}">
            </div>
            <div class="rental-modal-details">
              ${option.price ? `<div class="rental-modal-price">${option.price}</div>` : ''}
              
              ${this.createRentalModalContent(details)}
              
              <div class="rental-modal-actions">
                <button class="btn btn-primary btn-lg" data-modal-open="callbackModal">Забронировать</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Создание контента модального окна аренды
   */
  createRentalModalContent(details) {
    let content = '';
    
    // Рекомендация (для индивидуальной аренды)
    if (details.recommendation) {
      content += `
        <h4>${details.recommendation}</h4>
        <p>${details.recommendationText}</p>
      `;
    }
    
    // Подзаголовок (для общественного формата)
    if (details.subtitle) {
      content += `<h4>${details.subtitle}</h4>`;
    }
    
    // Формат (для общественного формата)
    if (details.format) {
      content += `<p><strong>Формат:</strong> ${details.format}</p>`;
    }
    
    // Особенности
    if (details.features) {
      content += '<h4>Что предоставляет:</h4>';
      content += '<ul class="rental-features">';
      
      let inDailySchedule = false;
      details.features.forEach(feature => {
        if (feature.includes('Каждый день недели')) {
          content += `<li>${feature}<ul class="daily-schedule">`;
          inDailySchedule = true;
        } else if (inDailySchedule && feature.includes('–')) {
          content += `<li>${feature}</li>`;
        } else if (inDailySchedule && !feature.includes('–')) {
          content += '</ul></li>';
          content += `<li>${feature}</li>`;
          inDailySchedule = false;
        } else {
          content += `<li>${feature}</li>`;
        }
      });
      
      if (inDailySchedule) {
        content += '</ul></li>';
      }
      
      content += '</ul>';
    }
    
    // Для кого подходит
    if (details.suitableFor) {
      content += `
        <h4>Кому подойдёт:</h4>
        <p>${details.suitableFor}</p>
      `;
    }
    
    return content;
  }

  /**
   * Инициализация модальных окон после их создания
   */
  initializeModals() {
    // Ждем немного, чтобы DOM обновился
    setTimeout(() => {
      this.initializeBookingModal();
      this.initializeRentalModals();
      this.initializeResponseModals();
      this.initializeGlobalEventHandlers();
      
      // Инициализируем валидацию формы после создания модальных окон
      if (window.formValidator) {
        window.formValidator.initRealTimeValidation();
        console.log('Form validation initialized after modal creation');
      }
      
      console.log('All modals initialized after content load');
    }, 100);
  }

  /**
   * Инициализация глобальных обработчиков событий
   */
  initializeGlobalEventHandlers() {
    // Удаляем старый обработчик, если он существует
    if (window.globalBookingHandler) {
      document.removeEventListener('click', window.globalBookingHandler);
    }

    // Создаем новый глобальный обработчик
    window.globalBookingHandler = function(e) {
      // Проверяем клики по кнопкам бронирования
      if (e.target.matches('[data-modal-open="callbackModal"]') || 
          e.target.matches('a[href="#booking"]') ||
          e.target.closest('a[href="#booking"]') ||
          e.target.closest('[data-modal-open="callbackModal"]')) {
        e.preventDefault();
        
        if (window.bookingModalFunctions && window.bookingModalFunctions.openModal) {
          // Определяем источник бронирования
          let source = 'banner';
          const rentalModalContext = e.target.closest('.rental-modal-content');
          if (rentalModalContext) {
            source = 'аренда';
          } else if (e.target.closest('footer')) {
            source = 'футер';
          }
          
          // Устанавливаем тип услуги, если бронирование из модального окна аренды
          if (rentalModalContext) {
            const rentalTitle = rentalModalContext.querySelector('h2')?.textContent || '';
            const serviceTypeField = document.getElementById('serviceType');
            if (serviceTypeField) {
              serviceTypeField.value = rentalTitle;
            }
          }
          
          window.bookingModalFunctions.openModal(source);
        }
        return;
      }
      
      // Проверяем клики по карточкам услуг
      const serviceCard = e.target.closest('.service-card');
      if (serviceCard) {
        e.preventDefault();
        
        if (window.bookingModalFunctions && window.bookingModalFunctions.openModal) {
          const serviceName = serviceCard.querySelector('.service-content h3')?.textContent || 'Неизвестная услуга';
          
          // Устанавливаем тип услуги в скрытое поле
          const serviceTypeField = document.getElementById('serviceType');
          if (serviceTypeField) {
            serviceTypeField.value = serviceName;
          }
          
          window.bookingModalFunctions.openModal('услуга');
        }
        return;
      }
    };

    // Добавляем глобальный обработчик
    document.addEventListener('click', window.globalBookingHandler);

    // Обработчик для Escape
    if (!window.globalEscapeHandler) {
      window.globalEscapeHandler = function(e) {
        if (e.key === 'Escape') {
          // Закрываем модальное окно бронирования
          if (document.getElementById('callbackModal')?.classList.contains('active')) {
            window.bookingModalFunctions?.closeModal();
          }
          
          // Закрываем модальные окна ответа
          const successModal = document.getElementById('successModal');
          const errorModal = document.getElementById('errorModal');
          
          if (successModal?.classList.contains('active')) {
            successModal.classList.remove('active');
            successModal.style.display = '';
            document.body.style.overflow = '';
          }
          
          if (errorModal?.classList.contains('active')) {
            errorModal.classList.remove('active');
            errorModal.style.display = '';
            document.body.style.overflow = '';
          }
          
          // Закрываем модальные окна аренды
          document.querySelectorAll('[id$="RentalModal"].active').forEach(modal => {
            modal.classList.remove('active');
            const openModals = document.querySelectorAll('.modal.active');
            if (openModals.length === 0) {
              document.body.style.overflow = '';
            }
          });
        }
      };
      
      document.addEventListener('keydown', window.globalEscapeHandler);
    }
  }

  /**
   * Инициализация модального окна бронирования
   */
  initializeBookingModal() {
    const modal = document.getElementById('callbackModal');
    const bookingForm = document.getElementById('bookingForm');
    
    if (!modal || !bookingForm) {
      console.warn('Booking modal or form not found');
      return;
    }

    const modalOverlay = modal.querySelector('.modal-overlay');
    const modalClose = modal.querySelector('.modal-close');
    
    // Сохраняем ссылки на функции для глобального доступа
    window.bookingModalFunctions = window.bookingModalFunctions || {};
    
    // Функции для работы с модальным окном
    window.bookingModalFunctions.openModal = (source = 'banner') => {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      console.log('Booking modal opened from:', source);
    };

    window.bookingModalFunctions.closeModal = () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
      console.log('Booking modal closed');
    };

    // Обработчики для закрытия модального окна
    if (modalClose) {
      modalClose.addEventListener('click', window.bookingModalFunctions.closeModal);
    }
    if (modalOverlay) {
      modalOverlay.addEventListener('click', window.bookingModalFunctions.closeModal);
    }

    // Обработка отправки формы
    bookingForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const formData = new FormData(bookingForm);
      const data = Object.fromEntries(formData);
      
      // Валидация формы
      if (window.formValidator && !window.formValidator.validateForm(data)) {
        console.log('Form validation failed');
        return;
      }
      
      // Форматируем телефон перед отправкой
      if (window.formValidator && data.phone) {
        data.phone = window.formValidator.formatPhone(data.phone);
      }
      
      data.timestamp = new Date().toISOString();
      
      const submitButton = bookingForm.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent;
      submitButton.textContent = 'Отправка...';
      submitButton.disabled = true;
      
      try {
        const response = await fetch('https://n8n.metodoxia25.net/webhook/zov-predkov/feedback', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data)
        });
        
        if (response.ok) {
          window.bookingModalFunctions.closeModal();
          this.showSuccessModal();
          bookingForm.reset();
        } else {
          throw new Error('Server error');
        }
      } catch (error) {
        console.error('Form submission error:', error);
        window.bookingModalFunctions.closeModal();
        this.showErrorModal();
      } finally {
        submitButton.textContent = originalText;
        submitButton.disabled = false;
      }
    }.bind(this));
  }

  /**
   * Инициализация модальных окон аренды
   */
  initializeRentalModals() {
    const rentalDetailsButtons = document.querySelectorAll('.rental-details-btn');
    
    const openRentalModal = (modalId) => {
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    };

    const closeRentalModal = (modal) => {
      modal.classList.remove('active');
      // Проверяем, есть ли другие открытые модальные окна
      const openModals = document.querySelectorAll('.modal.active');
      if (openModals.length === 0) {
        document.body.style.overflow = '';
      }
    };

    // Обработчики для кнопок "Подробности"
    rentalDetailsButtons.forEach(button => {
      // Удаляем старые обработчики
      button.removeEventListener('click', button._rentalClickHandler);
      
      // Создаем новый обработчик
      button._rentalClickHandler = function() {
        const rentalType = this.getAttribute('data-rental');
        const modalId = rentalType + 'RentalModal';
        openRentalModal(modalId);
      };
      
      button.addEventListener('click', button._rentalClickHandler);
    });

    // Обработчики для закрытия модальных окон аренды
    const rentalModals = document.querySelectorAll('[id$="RentalModal"]');
    rentalModals.forEach(modal => {
      const modalOverlay = modal.querySelector('.modal-overlay');
      const modalClose = modal.querySelector('.modal-close');
      
      if (modalOverlay) {
        modalOverlay.addEventListener('click', () => closeRentalModal(modal));
      }
      
      if (modalClose) {
        modalClose.addEventListener('click', () => closeRentalModal(modal));
      }
      
      // Обработчики для кнопок "Забронировать" внутри модальных окон аренды
      const bookingButtons = modal.querySelectorAll('[data-modal-open="callbackModal"]');
      bookingButtons.forEach(button => {
        button.addEventListener('click', function(e) {
          e.preventDefault();
          console.log('Booking button clicked in rental modal');
          
          // Закрываем модальное окно аренды перед открытием формы бронирования
          if (window.bookingModalFunctions && window.bookingModalFunctions.openModal) {
            // Получаем название услуги аренды
            const rentalTitle = modal.querySelector('h2')?.textContent || '';
            const serviceTypeField = document.getElementById('serviceType');
            if (serviceTypeField) {
              serviceTypeField.value = rentalTitle;
            }
            
            // Закрываем модальное окно аренды
            modal.classList.remove('active');
            
            // Открываем форму бронирования
            window.bookingModalFunctions.openModal('аренда');
          }
        });
      });
    });
  }

  /**
   * Инициализация модальных окон ответа (успех/ошибка)
   */
  initializeResponseModals() {
    const successModal = document.getElementById('successModal');
    const errorModal = document.getElementById('errorModal');
    
    if (!successModal || !errorModal) {
      console.warn('Success or Error modal not found');
      return;
    }

    const closeResponseModal = (responseModal) => {
      responseModal.classList.remove('active');
      responseModal.style.display = '';
      responseModal.style.opacity = '';
      responseModal.style.visibility = '';
      responseModal.style.zIndex = '';
      
      const openModals = document.querySelectorAll('.modal.active');
      if (openModals.length === 0) {
        document.body.style.overflow = '';
      }
    };

    // Обработчики для закрытия модальных окон успеха и ошибки
    [successModal, errorModal].forEach(modal => {
      const modalOverlay = modal.querySelector('.modal-overlay');
      const modalClose = modal.querySelector('.modal-close');
      const closeButtons = modal.querySelectorAll('.btn');
      
      if (modalOverlay) {
        modalOverlay.addEventListener('click', () => closeResponseModal(modal));
      }
      
      if (modalClose) {
        modalClose.addEventListener('click', () => closeResponseModal(modal));
      }
      
      closeButtons.forEach(btn => {
        btn.addEventListener('click', () => closeResponseModal(modal));
      });
      
      // Закрытие по Escape
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
          closeResponseModal(modal);
        }
      });
    });

    // Сохраняем методы для показа модальных окон
    this.showSuccessModal = () => {
      document.querySelectorAll('.modal.active').forEach(modal => {
        modal.classList.remove('active');
      });
      
      successModal.classList.add('active');
      successModal.style.display = 'flex';
      successModal.style.opacity = '1';
      successModal.style.visibility = 'visible';
      successModal.style.zIndex = '1100';
      document.body.style.overflow = 'hidden';
    };

    this.showErrorModal = () => {
      document.querySelectorAll('.modal.active').forEach(modal => {
        modal.classList.remove('active');
      });
      
      errorModal.classList.add('active');
      errorModal.style.display = 'flex';
      errorModal.style.opacity = '1';
      errorModal.style.visibility = 'visible';
      errorModal.style.zIndex = '1100';
      document.body.style.overflow = 'hidden';
    };
  }

  /**
   * Показать ошибку загрузки
   */
  showError() {
    const loader = document.getElementById('pageLoader');
    if (loader) {
      loader.innerHTML = `
        <div class="loader-container">
          <div class="loader-text" style="color: #ff6b6b;">
            Ошибка загрузки контента
          </div>
          <button onclick="location.reload()" class="btn btn-primary" style="margin-top: 20px;">
            Обновить страницу
          </button>
        </div>
      `;
    }
  }
}

// Глобальная переменная для предотвращения двойной инициализации
let contentLoaderInitialized = false;

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
  if (contentLoaderInitialized) {
    console.log('Content loader already initialized, skipping');
    return;
  }

  const contentLoader = new ContentLoader();
  
  // Функция безопасной инициализации
  const safeInit = () => {
    if (contentLoaderInitialized) {
      console.log('Content loader already initialized, skipping duplicate init');
      return;
    }
    contentLoaderInitialized = true;
    contentLoader.init();
  };
  
  // Ждем загрузки SEO контента перед загрузкой основного контента
  if (window.seoLoader && window.seoLoader.isLoaded === true) {
    safeInit();
  } else {
    // Слушаем событие готовности SEO
    document.addEventListener('seoContentReady', safeInit);
    
    // Fallback: если SEO не загрузился в течение 3 секунд, загружаем контент
    setTimeout(() => {
      if (!contentLoaderInitialized && !contentLoader.isLoading) {
        console.log('SEO timeout reached, initializing content loader');
        safeInit();
      }
    }, 3000);
  }
});

// Экспорт для использования в других скриптах
window.ContentLoader = ContentLoader;
