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
    this.renderContact();
    this.renderFooter();
    this.renderModals();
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
    
    // Логотип
    const logo = document.querySelector('.top-logo');
    if (logo) logo.src = navigation.logo;
    
    // Телефон
    const phoneLink = document.querySelector('.phone strong');
    const phoneText = document.querySelector('.phone small');
    if (phoneLink) phoneLink.textContent = navigation.phone.number;
    if (phoneText) phoneText.textContent = navigation.phone.text;
    
    // Меню
    const navMenu = document.getElementById('navbarNav');
    if (navMenu) {
      navMenu.innerHTML = navigation.menu.map(item => 
        `<li class="nav-item"><a href="${item.href}" class="nav-link">${item.text}</a></li>`
      ).join('');
    }
  }

  /**
   * Отображение героя
   */
  renderHero() {
    const { hero } = this.content;
    
    const heroTitle = document.querySelector('.hero-content h1');
    const heroSubtitle = document.querySelector('.hero-content p');
    const heroCta = document.querySelector('.hero-content .btn');
    
    if (heroTitle) heroTitle.innerHTML = hero.title;
    if (heroSubtitle) heroSubtitle.textContent = hero.subtitle;
    if (heroCta) {
      heroCta.textContent = hero.cta.text;
      heroCta.href = hero.cta.href;
    }
  }

  /**
   * Отображение услуг
   */
  renderServices() {
    const { services } = this.content;
    
    // Заголовок и описание
    const servicesTitle = document.querySelector('#services h2');
    const servicesDesc = document.querySelector('#services .section-header p');
    
    if (servicesTitle) servicesTitle.innerHTML = services.title;
    if (servicesDesc) servicesDesc.textContent = services.description;
    
    // Фильтры
    const filtersContainer = document.querySelector('.service-filters');
    if (filtersContainer) {
      filtersContainer.innerHTML = services.filters.map(filter => 
        `<button class="filter-btn ${filter.value === 'all' ? 'active' : ''}" data-filter="${filter.value}">${filter.text}</button>`
      ).join('');
    }
    
    // Услуги
    const servicesGrid = document.querySelector('.services-grid');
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
    
    const aboutTitle = document.querySelector('#about h2');
    const aboutImage = document.querySelector('.about-image img');
    const aboutContentTitle = document.querySelector('.about-content h3');
    const aboutParagraphs = document.querySelectorAll('.about-content p');
    const featuresList = document.querySelector('.feature-list');
    
    if (aboutTitle) aboutTitle.textContent = about.title;
    if (aboutImage) aboutImage.src = about.image;
    if (aboutContentTitle) aboutContentTitle.textContent = about.content.title;
    
    // Обновляем параграфы
    if (aboutParagraphs.length >= 2) {
      aboutParagraphs[0].textContent = about.content.paragraphs[0];
      aboutParagraphs[1].textContent = about.content.paragraphs[1];
    }
    
    // Обновляем список особенностей
    if (featuresList) {
      featuresList.innerHTML = about.content.features.map(feature => 
        `<li><i class="${feature.icon} text-accent"></i> ${feature.text}</li>`
      ).join('');
    }
  }

  /**
   * Отображение раздела аренды
   */
  renderRental() {
    const { rental } = this.content;
    
    const rentalTitle = document.querySelector('#rent h2');
    const rentalDesc = document.querySelector('#rent .section-header p');
    
    if (rentalTitle) rentalTitle.textContent = rental.title;
    if (rentalDesc) rentalDesc.textContent = rental.description;
    
    // Карточки аренды
    const rentalCards = document.querySelector('.rental-cards');
    if (rentalCards) {
      rentalCards.innerHTML = rental.options.map(option => `
        <div class="rental-card ${option.id}-rental">
          <div class="rental-card-image">
            <img src="${option.image}" alt="${option.title}">
          </div>
          <div class="rental-card-content">
            <h3 class="rental-card-title">${option.title}</h3>
            <p class="rental-card-description">${option.description}</p>
            <div class="rental-card-price">${option.price}</div>
            <button class="btn btn-accent rental-details-btn" data-rental="${option.id}">Подробности</button>
          </div>
        </div>
      `).join('');
      
      // Reinitialize rental modal functionality after content is loaded
      this.initializeRentalModals();
    }
  }

  /**
   * Отображение акций
   */
  renderPromotions() {
    const { promotions } = this.content;
    
    const promotionsTitle = document.querySelector('.section.bg-dark h2');
    const promotionsDesc = document.querySelector('.section.bg-dark .section-header p');
    
    if (promotionsTitle && promotionsTitle.textContent.includes('Акции')) {
      promotionsTitle.textContent = promotions.title;
    }
    if (promotionsDesc && promotionsDesc.textContent.includes('старинным')) {
      promotionsDesc.textContent = promotions.description;
    }
    
    // Элементы акций
    const features = document.querySelectorAll('.feature');
    promotions.items.forEach((promo, index) => {
      if (features[index]) {
        const icon = features[index].querySelector('.feature-icon i');
        const title = features[index].querySelector('h3');
        const desc = features[index].querySelector('p');
        
        if (icon) icon.className = `${promo.icon} text-2xl text-accent`;
        if (title) title.textContent = promo.title;
        if (desc) desc.textContent = promo.description;
      }
    });
  }

  /**
   * Отображение галереи
   */
  renderGallery() {
    const { gallery } = this.content;
    
    const galleryTitle = document.querySelector('#gallery h2');
    const galleryDesc = document.querySelector('#gallery .section-header p');
    
    if (galleryTitle) galleryTitle.textContent = gallery.title;
    if (galleryDesc) galleryDesc.textContent = gallery.description;
    
    // Изображения галереи
    const carousel = document.getElementById('modernCarousel');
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
    // Ждем немного, чтобы DOM обновился
    setTimeout(() => {
      if (typeof initCarousel === 'function') {
        initCarousel();
      } else {
        console.warn('Функция initCarousel не найдена');
      }
    }, 100);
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
   * Инициализация модальных окон аренды
   */
  initializeRentalModals() {
    // Ждем немного, чтобы DOM обновился
    setTimeout(() => {
      const rentalDetailsButtons = document.querySelectorAll('.rental-details-btn');
      
      // Function to open rental modal
      function openRentalModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
          modal.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      }

      // Add click handlers for rental detail buttons
      rentalDetailsButtons.forEach(button => {
        // Remove any existing listeners to prevent duplicates
        button.removeEventListener('click', button._rentalClickHandler);
        
        // Create new handler and store reference
        button._rentalClickHandler = function() {
          const rentalType = this.getAttribute('data-rental');
          const modalId = rentalType + 'RentalModal';
          openRentalModal(modalId);
        };
        
        button.addEventListener('click', button._rentalClickHandler);
      });
      
      console.log('Rental modals initialized after content load');
    }, 100);
  }

  /**
   * Отображение контактов
   */
  renderContact() {
    const { contact } = this.content;
    
    const mapIframe = document.querySelector('.map-container iframe');
    if (mapIframe) {
      mapIframe.src = contact.map.src;
    }
  }

  /**
   * Отображение футера
   */
  renderFooter() {
    const { footer } = this.content;
    
    // Название компании
    const companyName = document.querySelector('.footer-column h3');
    if (companyName && companyName.textContent.includes('Зов')) {
      companyName.textContent = footer.company;
    }
    
    // Контактная информация
    const contactItems = document.querySelectorAll('.contact-item');
    if (contactItems.length >= 3) {
      // Адрес
      const addressSpan = contactItems[0].querySelector('span');
      if (addressSpan) addressSpan.textContent = footer.contact.address;
      
      // Телефон
      const phoneLink = contactItems[1].querySelector('a');
      if (phoneLink) {
        phoneLink.href = `tel:${footer.contact.phone}`;
        phoneLink.textContent = footer.contact.phone;
      }
      
      // Email
      const emailLink = contactItems[2].querySelector('a');
      if (emailLink) {
        emailLink.href = `mailto:${footer.contact.email}`;
        emailLink.textContent = footer.contact.email;
      }
    }
    
    // Часы работы
    const hoursItem = document.querySelector('.hours-item .time');
    if (hoursItem) hoursItem.textContent = footer.contact.hours.split(': ')[1];
    
    // Навигация
    const footerLinks = document.querySelector('.footer-links');
    if (footerLinks) {
      footerLinks.innerHTML = footer.navigation.map(link => 
        `<li><a href="${link.href}">${link.text}</a></li>`
      ).join('');
    }
    
    // Социальные сети
    const socialLinks = document.querySelector('.social-links');
    if (socialLinks) {
      socialLinks.innerHTML = footer.social.map(social => 
        `<a href="${social.href}" class="social-link" target="_blank" rel="noopener"><i class="${social.icon}"></i></a>`
      ).join('');
    }
    
    // Копирайт
    const copyright = document.querySelector('.footer-bottom p');
    if (copyright) copyright.textContent = footer.copyright;
  }

  /**
   * Отображение модальных окон
   */
  renderModals() {
    const { modals, rental } = this.content;
    
    // Модальное окно бронирования
    this.renderBookingModal(modals.booking);
    this.renderSuccessModal(modals.success);
    this.renderErrorModal(modals.error);
    
    // Модальные окна аренды
    this.renderRentalModals(rental.options);
  }

  /**
   * Отображение модального окна бронирования
   */
  renderBookingModal(booking) {
    const modalTitle = document.querySelector('#callbackModal h2');
    if (modalTitle) modalTitle.textContent = booking.title;
    
    // Поля формы
    booking.form.fields.forEach(field => {
      const element = document.getElementById(field.id);
      const label = document.querySelector(`label[for="${field.id}"]`);
      
      if (label) label.textContent = field.label;
      
      if (element) {
        if (field.type === 'select' && field.options) {
          element.innerHTML = field.options.map(option => 
            `<option value="${option.value}" ${option.disabled ? 'disabled' : ''} ${option.selected ? 'selected' : ''}>${option.text}</option>`
          ).join('');
        } else {
          if (field.placeholder) element.placeholder = field.placeholder;
        }
      }
    });
    
    // Кнопка отправки
    const submitBtn = document.querySelector('#bookingForm button[type="submit"]');
    if (submitBtn) submitBtn.textContent = booking.form.submitText;
  }

  /**
   * Отображение модального окна успеха
   */
  renderSuccessModal(success) {
    const modal = document.getElementById('successModal');
    if (modal) {
      const title = modal.querySelector('h2');
      const message = modal.querySelector('.success-message p:first-child');
      const description = modal.querySelector('.success-message p:nth-child(2)');
      const button = modal.querySelector('.success-actions button');
      
      if (title) title.innerHTML = `<i class="${success.icon} text-accent"></i> ${success.title}`;
      if (message) message.textContent = success.message;
      if (description) description.textContent = success.description;
      if (button) button.textContent = success.buttonText;
    }
  }

  /**
   * Отображение модального окна ошибки
   */
  renderErrorModal(error) {
    const modal = document.getElementById('errorModal');
    if (modal) {
      const title = modal.querySelector('h2');
      const message = modal.querySelector('.error-message p:first-child');
      const description = modal.querySelector('.error-message p:nth-child(2)');
      
      if (title) title.innerHTML = `<i class="${error.icon} text-accent"></i> ${error.title}`;
      if (message) message.textContent = error.message;
      if (description) description.textContent = error.description;
      
      // Кнопки
      const actionsContainer = modal.querySelector('.error-actions');
      if (actionsContainer) {
        actionsContainer.innerHTML = error.buttons.map(btn => 
          btn.href ? 
            `<a href="${btn.href}" class="${btn.class}">${btn.text}</a>` :
            `<button class="${btn.class}">${btn.text}</button>`
        ).join('');
      }
    }
  }

  /**
   * Отображение модальных окон аренды
   */
  renderRentalModals(rentalOptions) {
    rentalOptions.forEach(option => {
      const modalId = `${option.id}RentalModal`;
      const modal = document.getElementById(modalId);
      
      if (modal) {
        // Заголовок
        const title = modal.querySelector('h2');
        if (title) title.textContent = option.title;
        
        // Изображение
        const image = modal.querySelector('.rental-modal-image img');
        if (image) {
          image.src = option.image;
          image.alt = option.title;
        }
        
        // Цена
        const price = modal.querySelector('.rental-modal-price');
        if (price) price.textContent = option.price;
        
        // Детали
        if (option.details) {
          this.renderRentalModalDetails(modal, option.details);
        }
      }
    });
  }

  /**
   * Отображение деталей модального окна аренды
   */
  renderRentalModalDetails(modal, details) {
    // Рекомендация (только для индивидуальной аренды)
    if (details.recommendation) {
      const recommendationTitle = modal.querySelector('h4');
      const recommendationText = modal.querySelector('h4 + p');
      
      if (recommendationTitle && recommendationTitle.textContent.includes('Рекомендуем')) {
        recommendationTitle.textContent = details.recommendation;
      }
      if (recommendationText) {
        recommendationText.textContent = details.recommendationText;
      }
    }
    
    // Подзаголовок (для общественного формата)
    if (details.subtitle) {
      const subtitle = modal.querySelector('h4');
      if (subtitle && subtitle.textContent.includes('Доступный')) {
        subtitle.textContent = details.subtitle;
      }
    }
    
    // Формат (для общественного формата)
    if (details.format) {
      const formatParagraph = modal.querySelector('p strong');
      if (formatParagraph && formatParagraph.textContent.includes('Формат:')) {
        formatParagraph.parentElement.innerHTML = `<strong>Формат:</strong> ${details.format}`;
      }
    }
    
    // Особенности
    if (details.features) {
      const featuresList = modal.querySelector('.rental-features');
      if (featuresList) {
        // Обработка особенностей с учетом вложенных списков
        let featuresHTML = '';
        let inDailySchedule = false;
        
        details.features.forEach(feature => {
          if (feature.includes('Каждый день недели')) {
            featuresHTML += `<li>${feature}`;
            featuresHTML += '<ul class="daily-schedule">';
            inDailySchedule = true;
          } else if (inDailySchedule && feature.includes('–')) {
            featuresHTML += `<li>${feature}</li>`;
          } else if (inDailySchedule && !feature.includes('–')) {
            featuresHTML += '</ul></li>';
            featuresHTML += `<li>${feature}</li>`;
            inDailySchedule = false;
          } else {
            featuresHTML += `<li>${feature}</li>`;
          }
        });
        
        if (inDailySchedule) {
          featuresHTML += '</ul></li>';
        }
        
        featuresList.innerHTML = featuresHTML;
      }
    }
    
    // Для кого подходит
    if (details.suitableFor) {
      const suitableForTitle = modal.querySelector('h4');
      const suitableForText = modal.querySelector('h4 + p');
      
      // Найти правильный заголовок "Кому подойдёт:"
      const headings = modal.querySelectorAll('h4');
      headings.forEach(heading => {
        if (heading.textContent.includes('Кому подойдёт')) {
          const nextP = heading.nextElementSibling;
          if (nextP && nextP.tagName === 'P') {
            nextP.textContent = details.suitableFor;
          }
        }
      });
    }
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
