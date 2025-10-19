/**
 * Аналитические скрипты для сайта "Зов Предков"
 * Включает Google Analytics, Яндекс.Метрику, VK Pixel
 */

// Google Analytics 4
(function() {
  // Создаем и добавляем скрипт Google Analytics
  const gaScript = document.createElement('script');
  gaScript.async = true;
  gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-36BE9YR60W';
  document.head.appendChild(gaScript);

  // Инициализируем Google Analytics
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-36BE9YR60W');

  // Делаем gtag доступным глобально
  window.gtag = gtag;
})();

// Яндекс.Метрика с улучшенной обработкой ошибок
(function(m,e,t,r,i,k,a){
  m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
  m[i].l=1*new Date();
  for (var j = 0; j < document.scripts.length; j++) {
    if (document.scripts[j].src === r) { return; }
  }
  k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r;
  
  // Обработка ошибок загрузки
  k.onerror = function() {
    console.warn('Яндекс.Метрика: ошибка загрузки скрипта');
  };
  
  a.parentNode.insertBefore(k,a);
})(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

// Инициализация с обработкой ошибок
try {
  ym(104290710, "init", {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true,
    // Отключаем экспериментальные функции для стабильности
    defer: true,
    params: {
      // Дополнительные параметры для совместимости
      __ym: {
        isEU: false
      }
    }
  });
} catch (error) {
  console.warn('Яндекс.Метрика: ошибка инициализации', error);
}

// Добавляем noscript для Яндекс.Метрики
(function() {
  const noscript = document.createElement('noscript');
  const img = document.createElement('img');
  img.src = 'https://mc.yandex.ru/watch/104290710';
  img.style.position = 'absolute';
  img.style.left = '-9999px';
  img.alt = '';
  const div = document.createElement('div');
  div.appendChild(img);
  noscript.appendChild(div);
  document.body.appendChild(noscript);
})();

// VK Pixel
(function(){
  var t=document.createElement("script");
  t.type="text/javascript";
  t.async=!0;
  t.src='https://vk.com/js/api/openapi.js?169';
  t.onload=function(){
    if (window.VK && VK.Retargeting) {
      VK.Retargeting.Init("VK_PIXEL_ID");
      VK.Retargeting.Hit();
    }
  };
  document.head.appendChild(t);
})();

// Добавляем noscript для VK Pixel
(function() {
  const noscript = document.createElement('noscript');
  const img = document.createElement('img');
  img.src = 'https://vk.com/rtrg?p=VK-RTRG-1968397-3VJeu';
  img.style.position = 'fixed';
  img.style.left = '-999px';
  img.alt = '';
  noscript.appendChild(img);
  document.body.appendChild(noscript);
})();

// Функции для отслеживания событий
window.trackEvent = function(eventName, parameters = {}) {
  // Google Analytics
  if (window.gtag) {
    gtag('event', eventName, parameters);
  }
  
  // Яндекс.Метрика
  if (window.ym) {
    ym(104290710, 'reachGoal', eventName, parameters);
  }
  
  console.log('Event tracked:', eventName, parameters);
};

// Отслеживание форм бронирования
document.addEventListener('DOMContentLoaded', function() {
  // Отслеживание отправки формы бронирования
  document.addEventListener('submit', function(e) {
    if (e.target.id === 'bookingForm') {
      trackEvent('form_submit', {
        form_name: 'booking',
        event_category: 'engagement'
      });
    }
  });
  
  // Отслеживание кликов по телефону
  document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="tel:"]')) {
      trackEvent('phone_click', {
        phone_number: e.target.href.replace('tel:', ''),
        event_category: 'contact'
      });
    }
  });
  
  // Отслеживание открытия модальных окон
  document.addEventListener('click', function(e) {
    if (e.target.matches('[data-modal-open]')) {
      const modalType = e.target.getAttribute('data-modal-open');
      trackEvent('modal_open', {
        modal_type: modalType,
        event_category: 'engagement'
      });
    }
  });
});

console.log('📊 Analytics loaded: Google Analytics, Яндекс.Метрика, VK Pixel');
