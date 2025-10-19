// Тестовый скрипт для проверки динамической загрузки SEO
// Выполните этот код в консоли браузера на сайте zov-predkov.com

console.log('=== Тест динамической загрузки SEO ===');

// 1. Проверяем наличие SEO загрузчика
console.log('1. Проверка SEO загрузчика:');
console.log('- SEO Loader instance:', !!window.seoLoader);
console.log('- SEO Loader class:', !!window.SEOLoader);
console.log('- SEO content loaded:', window.seoLoader?.isContentLoaded());

// 2. Проверяем загруженный SEO контент
console.log('\n2. Проверка загруженного SEO контента:');
const seoContent = window.seoLoader?.getCurrentSEOContent();
if (seoContent) {
    console.log('- Meta tags:', !!seoContent.meta);
    console.log('- Open Graph:', !!seoContent.openGraph);
    console.log('- Twitter Cards:', !!seoContent.twitter);
    console.log('- JSON-LD:', !!seoContent.jsonLd);
    console.log('- Image Alt Tags:', !!seoContent.imageAltTags);
    console.log('- H Tags:', !!seoContent.hTags);
} else {
    console.log('SEO контент не загружен');
}

// 3. Проверяем примененные мета-теги
console.log('\n3. Проверка примененных мета-тегов:');
console.log('- Title:', document.title);
console.log('- Description:', document.querySelector('meta[name="description"]')?.content);
console.log('- Keywords:', document.querySelector('meta[name="keywords"]')?.content);
console.log('- Robots:', document.querySelector('meta[name="robots"]')?.content);
console.log('- Canonical:', document.querySelector('link[rel="canonical"]')?.href);

// 4. Проверяем Open Graph теги
console.log('\n4. Проверка Open Graph тегов:');
const ogTags = {
    'og:type': document.querySelector('meta[property="og:type"]')?.content,
    'og:url': document.querySelector('meta[property="og:url"]')?.content,
    'og:title': document.querySelector('meta[property="og:title"]')?.content,
    'og:description': document.querySelector('meta[property="og:description"]')?.content,
    'og:image': document.querySelector('meta[property="og:image"]')?.content,
    'og:site_name': document.querySelector('meta[property="og:site_name"]')?.content
};

Object.entries(ogTags).forEach(([key, value]) => {
    console.log(`- ${key}:`, value || 'не найден');
});

// 5. Проверяем Twitter Card теги
console.log('\n5. Проверка Twitter Card тегов:');
const twitterTags = {
    'twitter:card': document.querySelector('meta[property="twitter:card"]')?.content,
    'twitter:url': document.querySelector('meta[property="twitter:url"]')?.content,
    'twitter:title': document.querySelector('meta[property="twitter:title"]')?.content,
    'twitter:description': document.querySelector('meta[property="twitter:description"]')?.content,
    'twitter:image': document.querySelector('meta[property="twitter:image"]')?.content
};

Object.entries(twitterTags).forEach(([key, value]) => {
    console.log(`- ${key}:`, value || 'не найден');
});

// 6. Проверяем JSON-LD структурированные данные
console.log('\n6. Проверка JSON-LD:');
const jsonLdScript = document.querySelector('script[type="application/ld+json"]');
if (jsonLdScript) {
    try {
        const jsonLdData = JSON.parse(jsonLdScript.textContent);
        console.log('- JSON-LD найден:', !!jsonLdData);
        console.log('- Тип:', jsonLdData['@type']);
        console.log('- Название:', jsonLdData.name);
        console.log('- Адрес:', jsonLdData.address?.streetAddress);
    } catch (e) {
        console.log('- Ошибка парсинга JSON-LD:', e.message);
    }
} else {
    console.log('- JSON-LD не найден');
}

// 7. Проверяем favicon
console.log('\n7. Проверка favicon:');
console.log('- Icon:', document.querySelector('link[rel="icon"]')?.href);
console.log('- Apple Touch Icon:', document.querySelector('link[rel="apple-touch-icon"]')?.href);

// 8. Функции для тестирования
window.testSEOReload = async function() {
    console.log('\n=== Тест перезагрузки SEO ===');
    try {
        await window.seoLoader.init();
        console.log('SEO контент перезагружен успешно');
        
        // Проверяем обновленный title
        console.log('Обновленный title:', document.title);
    } catch (error) {
        console.error('Ошибка перезагрузки SEO:', error);
    }
};

window.checkSEOForBot = function() {
    console.log('\n=== Проверка SEO для ботов ===');
    
    // Имитируем поведение бота
    const originalUserAgent = navigator.userAgent;
    Object.defineProperty(navigator, 'userAgent', {
        get: function() { return 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'; },
        configurable: true
    });
    
    console.log('User Agent изменен на Googlebot');
    console.log('Для полной проверки перезагрузите страницу');
    
    // Восстанавливаем оригинальный User Agent через 5 секунд
    setTimeout(() => {
        Object.defineProperty(navigator, 'userAgent', {
            get: function() { return originalUserAgent; },
            configurable: true
        });
        console.log('User Agent восстановлен');
    }, 5000);
};

window.validateSEOContent = function() {
    console.log('\n=== Валидация SEO контента ===');
    
    const issues = [];
    
    // Проверяем title
    if (!document.title || document.title.length < 30 || document.title.length > 60) {
        issues.push(`Title должен быть 30-60 символов (текущий: ${document.title.length})`);
    }
    
    // Проверяем description
    const description = document.querySelector('meta[name="description"]')?.content;
    if (!description || description.length < 120 || description.length > 160) {
        issues.push(`Description должен быть 120-160 символов (текущий: ${description?.length || 0})`);
    }
    
    // Проверяем Open Graph
    const ogTitle = document.querySelector('meta[property="og:title"]')?.content;
    const ogDescription = document.querySelector('meta[property="og:description"]')?.content;
    const ogImage = document.querySelector('meta[property="og:image"]')?.content;
    
    if (!ogTitle) issues.push('Отсутствует og:title');
    if (!ogDescription) issues.push('Отсутствует og:description');
    if (!ogImage) issues.push('Отсутствует og:image');
    
    // Проверяем JSON-LD
    const jsonLd = document.querySelector('script[type="application/ld+json"]');
    if (!jsonLd) issues.push('Отсутствует JSON-LD разметка');
    
    if (issues.length === 0) {
        console.log('✅ Все SEO проверки пройдены успешно!');
    } else {
        console.log('❌ Найдены проблемы SEO:');
        issues.forEach(issue => console.log(`  - ${issue}`));
    }
    
    return issues;
};

// Инструкции для тестирования
console.log('\n=== Инструкции для тестирования ===');
console.log('Выполните следующие команды в консоли:');
console.log('- testSEOReload() - перезагрузить SEO контент');
console.log('- checkSEOForBot() - проверить поведение для ботов');
console.log('- validateSEOContent() - валидация SEO контента');

// Автоматическая валидация
console.log('\n=== Автоматическая валидация ===');
setTimeout(() => {
    window.validateSEOContent();
    
    // Дополнительно запускаем валидатор, если он доступен
    if (window.validateSEO) {
        console.log('\n=== Запуск SEO валидатора ===');
        window.validateSEO().then(results => {
            console.log('Валидация завершена:', results.summary);
        }).catch(error => {
            console.error('Ошибка валидации:', error);
        });
    }
}, 2000);
