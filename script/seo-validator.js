/**
 * SEO валидатор для проверки корректности seo-content.json
 * Инструмент для ИИ агента
 */

class SEOValidator {
  constructor() {
    this.errors = [];
    this.warnings = [];
  }

  /**
   * Валидация SEO контента
   */
  async validateSEOContent(seoContent = null) {
    this.errors = [];
    this.warnings = [];

    try {
      // Если контент не передан, загружаем из файла
      if (!seoContent) {
        const response = await fetch('/content/seo-content.json');
        seoContent = await response.json();
      }

      this.validateMeta(seoContent.meta);
      this.validateOpenGraph(seoContent.openGraph);
      this.validateTwitter(seoContent.twitter);
      this.validateJsonLd(seoContent.jsonLd);
      this.validateImageAltTags(seoContent.imageAltTags);
      this.validateLocalSeo(seoContent.localSeo);

      return {
        isValid: this.errors.length === 0,
        errors: this.errors,
        warnings: this.warnings,
        summary: this.generateSummary()
      };

    } catch (error) {
      this.errors.push(`Ошибка загрузки или парсинга SEO контента: ${error.message}`);
      return {
        isValid: false,
        errors: this.errors,
        warnings: this.warnings,
        summary: 'Критическая ошибка валидации'
      };
    }
  }

  /**
   * Валидация основных мета-тегов
   */
  validateMeta(meta) {
    if (!meta) {
      this.errors.push('Отсутствует секция meta');
      return;
    }

    // Title
    if (!meta.title) {
      this.errors.push('Отсутствует title');
    } else if (meta.title.length < 30) {
      this.warnings.push('Title слишком короткий (рекомендуется 30-60 символов)');
    } else if (meta.title.length > 60) {
      this.warnings.push('Title слишком длинный (рекомендуется 30-60 символов)');
    }

    // Description
    if (!meta.description) {
      this.errors.push('Отсутствует description');
    } else if (meta.description.length < 120) {
      this.warnings.push('Description слишком короткое (рекомендуется 120-160 символов)');
    } else if (meta.description.length > 160) {
      this.warnings.push('Description слишком длинное (рекомендуется 120-160 символов)');
    }

    // Keywords
    if (!meta.keywords) {
      this.warnings.push('Отсутствуют keywords');
    }

    // Canonical
    if (!meta.canonical) {
      this.warnings.push('Отсутствует canonical URL');
    } else if (!this.isValidUrl(meta.canonical)) {
      this.errors.push('Некорректный canonical URL');
    }
  }

  /**
   * Валидация Open Graph тегов
   */
  validateOpenGraph(og) {
    if (!og) {
      this.warnings.push('Отсутствуют Open Graph теги');
      return;
    }

    const requiredFields = ['type', 'url', 'title', 'description', 'image'];
    requiredFields.forEach(field => {
      if (!og[field]) {
        this.warnings.push(`Отсутствует OG поле: ${field}`);
      }
    });

    if (og.url && !this.isValidUrl(og.url)) {
      this.errors.push('Некорректный OG URL');
    }

    if (og.image && !this.isValidUrl(og.image)) {
      this.errors.push('Некорректный OG image URL');
    }
  }

  /**
   * Валидация Twitter Card тегов
   */
  validateTwitter(twitter) {
    if (!twitter) {
      this.warnings.push('Отсутствуют Twitter Card теги');
      return;
    }

    const requiredFields = ['card', 'title', 'description'];
    requiredFields.forEach(field => {
      if (!twitter[field]) {
        this.warnings.push(`Отсутствует Twitter поле: ${field}`);
      }
    });

    if (twitter.url && !this.isValidUrl(twitter.url)) {
      this.errors.push('Некорректный Twitter URL');
    }
  }

  /**
   * Валидация JSON-LD структурированных данных
   */
  validateJsonLd(jsonLd) {
    if (!jsonLd) {
      this.warnings.push('Отсутствуют структурированные данные JSON-LD');
      return;
    }

    if (!jsonLd['@context']) {
      this.errors.push('Отсутствует @context в JSON-LD');
    }

    if (!jsonLd['@type']) {
      this.errors.push('Отсутствует @type в JSON-LD');
    }

    // Для LocalBusiness
    if (jsonLd['@type'] === 'LocalBusiness') {
      const requiredFields = ['name', 'description', 'url', 'telephone'];
      requiredFields.forEach(field => {
        if (!jsonLd[field]) {
          this.warnings.push(`Отсутствует поле ${field} в LocalBusiness`);
        }
      });

      if (jsonLd.address && !jsonLd.address['@type']) {
        this.errors.push('Некорректная структура address в JSON-LD');
      }
    }
  }

  /**
   * Валидация alt-тегов изображений
   */
  validateImageAltTags(imageAltTags) {
    if (!imageAltTags) {
      this.warnings.push('Отсутствуют alt-теги для изображений');
      return;
    }

    let totalImages = 0;
    
    const validateAltCategory = (category, categoryName = '') => {
      if (typeof category === 'object' && category !== null) {
        Object.entries(category).forEach(([key, value]) => {
          if (typeof value === 'string') {
            // Это alt-тег для изображения
            totalImages++;
            const altString = String(value || '');
            if (!altString || altString.trim().length === 0) {
              this.warnings.push(`Пустой alt-тег для изображения: ${key} ${categoryName ? `в категории ${categoryName}` : ''}`);
            } else if (altString.length < 10) {
              this.warnings.push(`Слишком короткий alt-тег для ${key} ${categoryName ? `в категории ${categoryName}` : ''}`);
            }
          } else if (typeof value === 'object' && value !== null) {
            // Это подкатегория (например, services -> parenie)
            validateAltCategory(value, key);
          }
        });
      }
    };
    
    Object.entries(imageAltTags).forEach(([categoryName, category]) => {
      validateAltCategory(category, categoryName);
    });

    if (totalImages === 0) {
      this.warnings.push('Не найдено alt-тегов для изображений');
    }
  }

  /**
   * Валидация локального SEO
   */
  validateLocalSeo(localSeo) {
    if (!localSeo) {
      this.warnings.push('Отсутствуют данные локального SEO');
      return;
    }

    const requiredFields = ['businessName', 'address', 'phone'];
    requiredFields.forEach(field => {
      if (!localSeo[field]) {
        this.warnings.push(`Отсутствует поле ${field} в локальном SEO`);
      }
    });

    if (localSeo.phone && !this.isValidPhone(localSeo.phone)) {
      this.warnings.push('Некорректный формат телефона');
    }
  }

  /**
   * Проверка валидности URL
   */
  isValidUrl(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Проверка валидности телефона
   */
  isValidPhone(phone) {
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
  }

  /**
   * Генерация сводки валидации
   */
  generateSummary() {
    const errorsCount = this.errors.length;
    const warningsCount = this.warnings.length;

    if (errorsCount === 0 && warningsCount === 0) {
      return '✅ SEO контент полностью валиден';
    } else if (errorsCount === 0) {
      return `⚠️ SEO контент валиден с ${warningsCount} предупреждениями`;
    } else {
      return `❌ SEO контент содержит ${errorsCount} ошибок и ${warningsCount} предупреждений`;
    }
  }

  /**
   * Вывод результатов валидации в консоль
   */
  printValidationResults(results) {
    console.group('🔍 Результаты валидации SEO');
    console.log(results.summary);
    
    if (results.errors.length > 0) {
      console.group('❌ Ошибки:');
      results.errors.forEach(error => console.error(error));
      console.groupEnd();
    }

    if (results.warnings.length > 0) {
      console.group('⚠️ Предупреждения:');
      results.warnings.forEach(warning => console.warn(warning));
      console.groupEnd();
    }

    console.groupEnd();
    return results;
  }
}

// Создаем глобальный экземпляр валидатора
window.seoValidator = new SEOValidator();

// Функция для быстрой валидации (для использования в консоли)
window.validateSEO = async function() {
  const results = await window.seoValidator.validateSEOContent();
  return window.seoValidator.printValidationResults(results);
};

// Экспорт
window.SEOValidator = SEOValidator;

console.log('🔍 SEO Validator загружен. Используйте validateSEO() для проверки SEO контента.');
