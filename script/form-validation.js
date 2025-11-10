/**
 * Валидация формы бронирования
 */

class FormValidator {
  constructor() {
    this.phoneRegex = /^(\+7|8)?[\s\-]?\(?[0-9]{3}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
    this.errors = {};
  }

  /**
   * Валидация телефона
   */
  validatePhone(phone) {
    if (!phone || phone.trim() === '') {
      return 'Телефон обязателен для заполнения';
    }

    // Очищаем телефон от всех символов кроме цифр и +
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    
    // Проверяем длину и формат
    if (cleanPhone.length < 11) {
      return 'Телефон должен содержать минимум 11 цифр';
    }

    if (cleanPhone.length > 12) {
      return 'Телефон содержит слишком много цифр';
    }

    // Проверяем что начинается с +7 или 8
    if (!cleanPhone.startsWith('+7') && !cleanPhone.startsWith('8')) {
      return 'Телефон должен начинаться с +7 или 8';
    }

    return null;
  }

  /**
   * Валидация даты
   */
  validateDate(date) {
    if (!date || date.trim() === '') {
      return 'Дата посещения обязательна для заполнения';
    }

    const selectedDate = new Date(date);
    const today = new Date();
    
    // Сбрасываем время для корректного сравнения дат
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return 'Дата посещения не может быть раньше сегодняшнего дня';
    }

    // Проверяем что дата не слишком далеко в будущем (например, не более 3 месяцев)
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    maxDate.setHours(0, 0, 0, 0);

    if (selectedDate > maxDate) {
      return 'Дата посещения не может быть позже чем через 3 месяца';
    }

    return null;
  }

  /**
   * Валидация времени с учетом даты
   */
  validateTime(time, date) {
    if (!time || time.trim() === '') {
      return 'Время посещения обязательно для заполнения';
    }

    // Если выбрана сегодняшняя дата, проверяем что время не прошло
    if (date) {
      const selectedDate = new Date(date);
      const today = new Date();
      
      selectedDate.setHours(0, 0, 0, 0);
      today.setHours(0, 0, 0, 0);

      if (selectedDate.getTime() === today.getTime()) {
        const currentTime = new Date();
        const [hours, minutes] = time.split(':').map(Number);
        const selectedTime = new Date();
        selectedTime.setHours(hours, minutes, 0, 0);

        if (selectedTime <= currentTime) {
          return 'На сегодня можно выбрать только будущее время';
        }
      }
    }

    return null;
  }

  /**
   * Валидация имени
   */
  validateName(name) {
    if (!name || name.trim() === '') {
      return 'Имя обязательно для заполнения';
    }

    if (name.trim().length < 2) {
      return 'Имя должно содержать минимум 2 символа';
    }

    if (name.trim().length > 50) {
      return 'Имя не должно превышать 50 символов';
    }

    // Проверяем что имя содержит только буквы, пробелы и дефисы
    const nameRegex = /^[а-яёА-ЯЁa-zA-Z\s\-]+$/;
    if (!nameRegex.test(name.trim())) {
      return 'Имя может содержать только буквы, пробелы и дефисы';
    }

    return null;
  }

  /**
   * Показать ошибку для поля
   */
  showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;

    // Удаляем предыдущую ошибку
    this.clearFieldError(fieldId);

    // Добавляем класс ошибки к полю
    field.classList.add('error');

    // Создаем элемент с сообщением об ошибке
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.id = `${fieldId}-error`;

    // Вставляем сообщение об ошибке после поля
    field.parentNode.insertBefore(errorElement, field.nextSibling);
  }

  /**
   * Очистить ошибку для поля
   */
  clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    if (field) {
      field.classList.remove('error');
    }
    
    if (errorElement) {
      errorElement.remove();
    }
  }

  /**
   * Очистить все ошибки
   */
  clearAllErrors() {
    const errorElements = document.querySelectorAll('.field-error');
    const errorFields = document.querySelectorAll('.error');
    
    errorElements.forEach(el => el.remove());
    errorFields.forEach(field => field.classList.remove('error'));
    
    this.errors = {};
  }

  /**
   * Валидация всей формы
   */
  validateForm(formData) {
    this.clearAllErrors();
    let isValid = true;

    // Валидация имени
    const nameError = this.validateName(formData.name);
    if (nameError) {
      this.showFieldError('modalName', nameError);
      this.errors.name = nameError;
      isValid = false;
    }

    // Валидация телефона
    const phoneError = this.validatePhone(formData.phone);
    if (phoneError) {
      this.showFieldError('modalPhone', phoneError);
      this.errors.phone = phoneError;
      isValid = false;
    }

    // Валидация даты
    const dateError = this.validateDate(formData.date);
    if (dateError) {
      this.showFieldError('modalDate', dateError);
      this.errors.date = dateError;
      isValid = false;
    }

    // Валидация времени
    const timeError = this.validateTime(formData.time, formData.date);
    if (timeError) {
      this.showFieldError('modalTime', timeError);
      this.errors.time = timeError;
      isValid = false;
    }

    return isValid;
  }

  /**
   * Форматирование телефона
   */
  formatPhone(phone) {
    const cleaned = phone.replace(/\D/g, '');
    
    if (cleaned.startsWith('8')) {
      return '+7' + cleaned.substring(1);
    } else if (cleaned.startsWith('7')) {
      return '+' + cleaned;
    } else if (cleaned.startsWith('+7')) {
      return cleaned;
    }
    
    return '+7' + cleaned;
  }

  /**
   * Инициализация валидации в реальном времени
   */
  initRealTimeValidation() {
    // Валидация телефона при вводе
    const phoneField = document.getElementById('modalPhone');
    if (phoneField) {
      phoneField.addEventListener('input', (e) => {
        this.clearFieldError('modalPhone');
        
        // Форматирование телефона при вводе
        let value = e.target.value.replace(/\D/g, '');
        if (value.startsWith('8')) {
          value = '7' + value.substring(1);
        }
        if (value.length > 0 && !value.startsWith('7')) {
          value = '7' + value;
        }
        
        let formatted = '+7';
        if (value.length > 1) {
          formatted += ' (' + value.substring(1, 4);
        }
        if (value.length >= 5) {
          formatted += ') ' + value.substring(4, 7);
        }
        if (value.length >= 8) {
          formatted += '-' + value.substring(7, 9);
        }
        if (value.length >= 10) {
          formatted += '-' + value.substring(9, 11);
        }
        
        e.target.value = formatted;
      });

      phoneField.addEventListener('blur', (e) => {
        const error = this.validatePhone(e.target.value);
        if (error) {
          this.showFieldError('modalPhone', error);
        }
      });
    }

    // Валидация даты при изменении
    const dateField = document.getElementById('modalDate');
    if (dateField) {
      // Устанавливаем минимальную дату как сегодня
      const today = new Date().toISOString().split('T')[0];
      dateField.setAttribute('min', today);
      
      // Устанавливаем максимальную дату как через 3 месяца
      const maxDate = new Date();
      maxDate.setMonth(maxDate.getMonth() + 3);
      dateField.setAttribute('max', maxDate.toISOString().split('T')[0]);

      dateField.addEventListener('change', (e) => {
        this.clearFieldError('modalDate');
        const error = this.validateDate(e.target.value);
        if (error) {
          this.showFieldError('modalDate', error);
        }
      });
    }

    // Валидация времени при изменении
    const timeField = document.getElementById('modalTime');
    if (timeField) {
      timeField.addEventListener('change', (e) => {
        this.clearFieldError('modalTime');
        const dateValue = dateField ? dateField.value : null;
        const error = this.validateTime(e.target.value, dateValue);
        if (error) {
          this.showFieldError('modalTime', error);
        }
      });
    }

    // Валидация имени при потере фокуса
    const nameField = document.getElementById('modalName');
    if (nameField) {
      nameField.addEventListener('blur', (e) => {
        this.clearFieldError('modalName');
        const error = this.validateName(e.target.value);
        if (error) {
          this.showFieldError('modalName', error);
        }
      });
    }
  }
}

// Создаем глобальный экземпляр валидатора
window.formValidator = new FormValidator();

// Инициализируем валидацию после загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
  // Ждем немного, чтобы форма была создана динамически
  setTimeout(() => {
    if (window.formValidator) {
      window.formValidator.initRealTimeValidation();
      console.log('Form validation initialized');
    }
  }, 1000);
});
