// Тестовый скрипт для проверки функциональности бронирования
// Выполните этот код в консоли браузера на сайте zov-predkov.com

console.log('=== Тест функциональности бронирования ===');

// 1. Проверяем наличие модальных окон
console.log('1. Проверка модальных окон:');
const bookingModal = document.getElementById('callbackModal');
const successModal = document.getElementById('successModal');
const errorModal = document.getElementById('errorModal');
const individualModal = document.getElementById('individualRentalModal');
const publicModal = document.getElementById('publicRentalModal');

console.log('- Booking modal:', !!bookingModal);
console.log('- Success modal:', !!successModal);
console.log('- Error modal:', !!errorModal);
console.log('- Individual rental modal:', !!individualModal);
console.log('- Public rental modal:', !!publicModal);

// 2. Проверяем наличие глобальных функций
console.log('\n2. Проверка глобальных функций:');
console.log('- bookingModalFunctions:', !!window.bookingModalFunctions);
console.log('- globalBookingHandler:', !!window.globalBookingHandler);
console.log('- globalEscapeHandler:', !!window.globalEscapeHandler);

// 3. Проверяем наличие кнопок и карточек
console.log('\n3. Проверка элементов интерфейса:');
const serviceCards = document.querySelectorAll('.service-card');
const bookingButtons = document.querySelectorAll('[data-modal-open="callbackModal"]');
const rentalButtons = document.querySelectorAll('.rental-details-btn');

console.log('- Service cards:', serviceCards.length);
console.log('- Booking buttons:', bookingButtons.length);
console.log('- Rental detail buttons:', rentalButtons.length);

// 4. Тестовые функции
window.testBookingFromService = function() {
    console.log('\n=== Тест бронирования из карточки услуги ===');
    const firstServiceCard = document.querySelector('.service-card');
    if (firstServiceCard) {
        console.log('Кликаем по первой карточке услуги...');
        firstServiceCard.click();
        
        setTimeout(() => {
            const isOpen = document.getElementById('callbackModal')?.classList.contains('active');
            console.log('Модальное окно бронирования открыто:', isOpen);
            
            if (isOpen) {
                const serviceType = document.getElementById('serviceType')?.value;
                console.log('Тип услуги установлен:', serviceType);
            }
        }, 100);
    } else {
        console.log('Карточки услуг не найдены');
    }
};

window.testBookingFromRental = function() {
    console.log('\n=== Тест бронирования из модального окна аренды ===');
    const rentalButton = document.querySelector('.rental-details-btn');
    if (rentalButton) {
        console.log('Открываем модальное окно аренды...');
        rentalButton.click();
        
        setTimeout(() => {
            const bookingButton = document.querySelector('#individualRentalModal [data-modal-open="callbackModal"], #publicRentalModal [data-modal-open="callbackModal"]');
            if (bookingButton) {
                console.log('Кликаем по кнопке "Забронировать" в модальном окне аренды...');
                bookingButton.click();
                
                setTimeout(() => {
                    const isOpen = document.getElementById('callbackModal')?.classList.contains('active');
                    console.log('Модальное окно бронирования открыто:', isOpen);
                    
                    if (isOpen) {
                        const serviceType = document.getElementById('serviceType')?.value;
                        console.log('Тип услуги установлен:', serviceType);
                    }
                }, 100);
            } else {
                console.log('Кнопка "Забронировать" в модальном окне аренды не найдена');
            }
        }, 100);
    } else {
        console.log('Кнопки "Подробности" не найдены');
    }
};

window.testBookingFromFooter = function() {
    console.log('\n=== Тест бронирования из футера ===');
    const footerButton = document.querySelector('footer [data-modal-open="callbackModal"]');
    if (footerButton) {
        console.log('Кликаем по кнопке в футере...');
        footerButton.click();
        
        setTimeout(() => {
            const isOpen = document.getElementById('callbackModal')?.classList.contains('active');
            console.log('Модальное окно бронирования открыто:', isOpen);
        }, 100);
    } else {
        console.log('Кнопка бронирования в футере не найдена');
    }
};

window.closeAllModals = function() {
    console.log('\n=== Закрытие всех модальных окон ===');
    document.querySelectorAll('.modal.active').forEach(modal => {
        modal.classList.remove('active');
        modal.style.display = '';
        modal.style.opacity = '';
        modal.style.visibility = '';
        modal.style.zIndex = '';
    });
    document.body.style.overflow = '';
    console.log('Все модальные окна закрыты');
};

// Инструкции для тестирования
console.log('\n=== Инструкции для тестирования ===');
console.log('Выполните следующие команды в консоли:');
console.log('- testBookingFromService() - тест бронирования из карточки услуги');
console.log('- testBookingFromRental() - тест бронирования из модального окна аренды');
console.log('- testBookingFromFooter() - тест бронирования из футера');
console.log('- closeAllModals() - закрыть все модальные окна');

console.log('\n=== Автоматический тест ===');
console.log('Запускаем автоматический тест через 2 секунды...');

setTimeout(() => {
    console.log('Тестируем бронирование из карточки услуги...');
    window.testBookingFromService();
    
    setTimeout(() => {
        window.closeAllModals();
        console.log('Тестируем бронирование из модального окна аренды...');
        window.testBookingFromRental();
        
        setTimeout(() => {
            window.closeAllModals();
            console.log('Автоматический тест завершен');
        }, 2000);
    }, 2000);
}, 2000);
