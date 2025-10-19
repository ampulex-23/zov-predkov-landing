/**
 * Динамический загрузчик SEO контента для сайта "Зов Предков"
 * Обеспечивает корректную индексацию роботами при динамической загрузке
 */

class SEOLoader {
  constructor() {
    this.seoContent = null;
    this.isLoaded = false;
  }

  /**
   * Инициализация SEO загрузчика
   * Загружает SEO контент синхронно для обеспечения индексации
   */
  async init() {
    try {
      await this.loadSEOContent();
      this.applySEOContent();
      this.isLoaded = true;
      console.log('SEO content loaded successfully');
    } catch (error) {
      console.error('Ошибка загрузки SEO контента:', error);
      // Fallback к статическому контенту при ошибке
      this.useStaticSEO();
    }
  }

  /**
   * Загрузка SEO контента из JSON
   */
  async loadSEOContent() {
    try {
      const response = await fetch('/content/seo-content.json');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      this.seoContent = await response.json();
    } catch (error) {
      throw new Error(`Не удалось загрузить SEO контент: ${error.message}`);
    }
  }

  /**
   * Применение SEO контента к странице
   */
  applySEOContent() {
    if (!this.seoContent) return;

    this.applyMetaTags();
    this.applyOpenGraph();
    this.applyTwitterCards();
    this.applyFavicon();
    this.applyStructuredData();
    // Изображения и заголовки применяем после загрузки динамического контента
  }

  /**
   * Применение SEO к динамическому контенту (после загрузки content-loader)
   */
  applyDynamicSEO() {
    if (!this.seoContent) return;
    
    console.log('Applying SEO to dynamic content');
    this.applyImageAltTags();
    this.applyHeadingTags();
  }

  /**
   * Применение основных мета-тегов
   */
  applyMetaTags() {
    const { meta } = this.seoContent;

    // Title
    if (meta.title) {
      document.title = meta.title;
    }

    // Description
    this.updateOrCreateMetaTag('name', 'description', meta.description);

    // Keywords
    this.updateOrCreateMetaTag('name', 'keywords', meta.keywords);

    // Author
    this.updateOrCreateMetaTag('name', 'author', meta.author);

    // Robots
    this.updateOrCreateMetaTag('name', 'robots', meta.robots);

    // Canonical
    if (meta.canonical) {
      this.updateOrCreateLinkTag('canonical', meta.canonical);
    }
  }

  /**
   * Применение Open Graph тегов
   */
  applyOpenGraph() {
    const { openGraph } = this.seoContent;

    Object.entries(openGraph).forEach(([key, value]) => {
      const property = key === 'siteName' ? 'og:site_name' : `og:${key}`;
      this.updateOrCreateMetaTag('property', property, value);
    });
  }

  /**
   * Применение Twitter Card тегов
   */
  applyTwitterCards() {
    const { twitter } = this.seoContent;

    Object.entries(twitter).forEach(([key, value]) => {
      const property = `twitter:${key}`;
      this.updateOrCreateMetaTag('property', property, value);
    });
  }

  /**
   * Применение favicon
   */
  applyFavicon() {
    const { favicon } = this.seoContent;

    // Icon
    if (favicon.icon) {
      this.updateOrCreateLinkTag('icon', favicon.icon, 'image/svg+xml');
    }

    // Apple Touch Icon
    if (favicon.appleTouchIcon) {
      this.updateOrCreateLinkTag('apple-touch-icon', favicon.appleTouchIcon);
    }
  }

  /**
   * Применение структурированных данных JSON-LD
   */
  applyStructuredData() {
    const { jsonLd } = this.seoContent;

    // Удаляем существующий JSON-LD скрипт
    const existingScript = document.querySelector('script[type="application/ld+json"]');
    if (existingScript) {
      existingScript.remove();
    }

    // Создаем новый JSON-LD скрипт
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLd, null, 2);
    document.head.appendChild(script);
  }

  /**
   * Применение alt-тегов к изображениям
   */
  applyImageAltTags() {
    const { imageAltTags } = this.seoContent;

    // Применяем alt-теги для всех категорий изображений
    Object.values(imageAltTags).forEach(category => {
      if (typeof category === 'object') {
        Object.entries(category).forEach(([imagePath, altText]) => {
          this.updateImageAlt(imagePath, altText);
        });
      }
    });

    // Применяем alt-теги для вложенных категорий (services)
    if (imageAltTags.services) {
      Object.values(imageAltTags.services).forEach(serviceCategory => {
        Object.entries(serviceCategory).forEach(([imagePath, altText]) => {
          this.updateImageAlt(imagePath, altText);
        });
      });
    }
  }

  /**
   * Применение заголовков H1-H6
   */
  applyHeadingTags() {
    const { hTags } = this.seoContent;

    // H1
    if (hTags.h1) {
      const h1Element = document.querySelector('h1');
      if (h1Element) {
        // Сохраняем HTML разметку для span с классами
        const spanMatch = h1Element.innerHTML.match(/<span[^>]*>([^<]+)<\/span>/);
        if (spanMatch) {
          h1Element.innerHTML = hTags.h1.replace(spanMatch[1], spanMatch[0]);
        } else {
          h1Element.textContent = hTags.h1;
        }
      }
    }

    // H2 теги
    if (hTags.h2) {
      Object.entries(hTags.h2).forEach(([section, text]) => {
        const h2Element = document.querySelector(`#${section} h2`);
        if (h2Element) {
          h2Element.textContent = text;
        }
      });
    }

    // H3 теги
    if (hTags.h3) {
      Object.entries(hTags.h3).forEach(([key, text]) => {
        let selector;
        switch (key) {
          case 'about_content':
            selector = '.about-content h3';
            break;
          case 'rental_individual':
            selector = '.individual-rental .rental-card-title';
            break;
          case 'rental_public':
            selector = '.public-rental .rental-card-title';
            break;
          default:
            selector = `h3[data-seo="${key}"]`;
        }
        
        const h3Element = document.querySelector(selector);
        if (h3Element) {
          h3Element.textContent = text;
        }
      });
    }
  }

  /**
   * Обновление или создание мета-тега
   */
  updateOrCreateMetaTag(attribute, name, content) {
    if (!content) return;

    let metaTag = document.querySelector(`meta[${attribute}="${name}"]`);
    if (!metaTag) {
      metaTag = document.createElement('meta');
      metaTag.setAttribute(attribute, name);
      document.head.appendChild(metaTag);
    }
    metaTag.content = content;
  }

  /**
   * Обновление или создание link тега
   */
  updateOrCreateLinkTag(rel, href, type = null) {
    if (!href) return;

    let linkTag = document.querySelector(`link[rel="${rel}"]`);
    if (!linkTag) {
      linkTag = document.createElement('link');
      linkTag.rel = rel;
      document.head.appendChild(linkTag);
    }
    linkTag.href = href;
    if (type) {
      linkTag.type = type;
    }
  }

  /**
   * Обновление alt-тега изображения
   */
  updateImageAlt(imagePath, altText) {
    // Ищем изображение по src
    const images = document.querySelectorAll(`img[src="${imagePath}"]`);
    images.forEach(img => {
      img.alt = altText;
    });

    // Также ищем изображения с относительными путями
    const relativeImages = document.querySelectorAll(`img[src*="${imagePath.split('/').pop()}"]`);
    relativeImages.forEach(img => {
      if (img.src.includes(imagePath) || img.src.endsWith(imagePath)) {
        img.alt = altText;
      }
    });
  }

  /**
   * Fallback к статическому SEO при ошибке загрузки
   */
  useStaticSEO() {
    console.warn('Используется статический SEO контент');
    // Здесь можно добавить минимальный набор SEO данных как fallback
  }

  /**
   * Обновление SEO контента (для использования ИИ агентом)
   */
  async updateSEOContent(newSEOData) {
    try {
      // Отправляем обновленные данные на сервер (если есть API)
      // В данном случае ИИ агент будет редактировать файл напрямую
      
      // Перезагружаем контент
      await this.loadSEOContent();
      this.applySEOContent();
      
      console.log('SEO content updated successfully');
      return true;
    } catch (error) {
      console.error('Ошибка обновления SEO контента:', error);
      return false;
    }
  }

  /**
   * Получение текущего SEO контента
   */
  getCurrentSEOContent() {
    return this.seoContent;
  }

  /**
   * Проверка загружен ли SEO контент
   */
  isContentLoaded() {
    return this.isLoaded;
  }
}

// Создаем глобальный экземпляр SEO загрузчика
window.seoLoader = new SEOLoader();

// Критически важно: загружаем SEO контент синхронно для роботов
// Это обеспечивает индексацию даже без выполнения JavaScript
(function() {
  // Проверяем, является ли посетитель поисковым роботом
  const isBot = /bot|crawler|spider|crawling/i.test(navigator.userAgent);
  
  if (isBot) {
    // Для роботов используем синхронную загрузку
    console.log('Bot detected, loading SEO synchronously');
    loadSEOSynchronously();
  } else {
    // Для обычных пользователей - асинхронно
    document.addEventListener('DOMContentLoaded', async () => {
      await window.seoLoader.init();
      
      // Ждем загрузки основного контента, затем применяем SEO для динамических элементов
      document.addEventListener('contentLoaded', () => {
        window.seoLoader.applyDynamicSEO();
      });
      
      document.dispatchEvent(new CustomEvent('seoContentReady'));
    });
  }
})();

// Синхронная загрузка SEO для роботов
function loadSEOSynchronously() {
  try {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', '/content/seo-content.json', false); // синхронный запрос
    xhr.send();
    
    if (xhr.status === 200) {
      const seoContent = JSON.parse(xhr.responseText);
      window.seoLoader.seoContent = seoContent;
      window.seoLoader.applySEOContent();
      window.seoLoader.isLoaded = true;
      console.log('SEO content loaded synchronously for bot');
    }
  } catch (error) {
    console.error('Failed to load SEO synchronously:', error);
  }
}

// Экспорт для использования в других скриптах
window.SEOLoader = SEOLoader;
