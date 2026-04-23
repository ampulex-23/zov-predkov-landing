var lastScrollPosition = 0;
document.addEventListener('scroll', e => {
  const el = document.getElementsByTagName('header')[0];
  if (lastScrollPosition > window.scrollY && el) {
    el.classList.remove('collapsed');
  } else {
    el.classList.add('collapsed');
  }
  lastScrollPosition = window.scrollY;
});


// Burger Menu Toggle Functionality - ОТКЛЮЧЕНО (заменено на динамическую инициализацию в content-loader.js)
document.addEventListener('DOMContentLoaded', function() {
  console.log('Old burger menu functionality disabled - using dynamic initialization instead');
  return; // Выходим из функции, чтобы не конфликтовать с новой системой
  
  const menuToggle = document.getElementById('menuToggle');
  const navbarNav = document.getElementById('navbarNav');
  
  if (menuToggle && navbarNav) {
    menuToggle.addEventListener('click', function() {
      // Toggle active class on burger button for animation
      menuToggle.classList.toggle('active');
      
      // Toggle active class on navigation menu
      navbarNav.classList.toggle('active');
    });
    
    // Close menu when clicking on nav links (for better UX)
    const navLinks = navbarNav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navbarNav.classList.remove('active');
      });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      const isClickInsideNav = navbarNav.contains(event.target);
      const isClickOnToggle = menuToggle.contains(event.target);
      
      if (!isClickInsideNav && !isClickOnToggle && navbarNav.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navbarNav.classList.remove('active');
      }
    });
  }
});

// Modal Dialog Functionality - ОТКЛЮЧЕНО (заменено на динамическую инициализацию в content-loader.js)
document.addEventListener('DOMContentLoaded', function() {
  console.log('Old modal functionality disabled - using dynamic initialization instead');
  return; // Выходим из функции, чтобы не конфликтовать с новой системой

  // Modal functionality
  const modal = document.getElementById('callbackModal');
  const modalOverlay = modal?.querySelector('.modal-overlay');
  const modalClose = modal?.querySelector('.modal-close');
  const bookingForm = document.getElementById('bookingForm');
  
  // Success and Error modals
  const successModal = document.getElementById('successModal');
  const errorModal = document.getElementById('errorModal');
  
  // Check if modals exist
  if (!successModal || !errorModal) {
    console.error('Success or Error modal not found in DOM');
    return;
  }
  
  // Test function for debugging (remove in production)
  window.testSuccessModal = () => {
    console.log('Testing success modal...');
    console.log('Success modal element:', successModal);
    console.log('Success modal classes:', successModal?.className);
    
    // Force show modal directly
    const testModal = document.getElementById('successModal');
    console.log('Direct modal element:', testModal);
    if (testModal) {
      // Close all other modals first
      document.querySelectorAll('.modal.active').forEach(m => m.classList.remove('active'));
      
      testModal.style.display = 'flex !important';
      testModal.style.opacity = '1 !important';
      testModal.style.visibility = 'visible !important';
      testModal.style.zIndex = '1100';
      testModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      console.log('Forced modal display');
    }
  };
  window.testErrorModal = () => {
    console.log('Testing error modal...');
    console.log('Error modal element:', errorModal);
    console.log('Error modal classes:', errorModal?.className);
    
    // Force show modal directly
    const testModal = document.getElementById('errorModal');
    console.log('Direct modal element:', testModal);
    if (testModal) {
      // Close all other modals first
      document.querySelectorAll('.modal.active').forEach(m => m.classList.remove('active'));
      
      testModal.style.display = 'flex !important';
      testModal.style.opacity = '1 !important';
      testModal.style.visibility = 'visible !important';
      testModal.style.zIndex = '1100';
      testModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      console.log('Forced modal display');
    }
  };
  
  // Test close function
  window.closeTestModals = () => {
    document.querySelectorAll('#successModal, #errorModal').forEach(modal => {
      modal.style.display = '';
      modal.style.opacity = '';
      modal.style.visibility = '';
      modal.style.zIndex = '';
      modal.classList.remove('active');
    });
    document.body.style.overflow = '';
    console.log('Test modals closed');
  };
  
  // Diagnostic function
  window.diagnoseModals = () => {
    console.log('=== Modal Diagnosis ===');
    
    const successModal = document.getElementById('successModal');
    const errorModal = document.getElementById('errorModal');
    const callbackModal = document.getElementById('callbackModal');
    
    console.log('Success Modal:', successModal);
    console.log('Success Modal parent:', successModal?.parentElement?.tagName);
    console.log('Success Modal computed display:', successModal ? window.getComputedStyle(successModal).display : 'not found');
    console.log('Success Modal computed z-index:', successModal ? window.getComputedStyle(successModal).zIndex : 'not found');
    
    console.log('Error Modal:', errorModal);
    console.log('Error Modal parent:', errorModal?.parentElement?.tagName);
    console.log('Error Modal computed display:', errorModal ? window.getComputedStyle(errorModal).display : 'not found');
    console.log('Error Modal computed z-index:', errorModal ? window.getComputedStyle(errorModal).zIndex : 'not found');
    
    console.log('Callback Modal:', callbackModal);
    console.log('Callback Modal computed display:', callbackModal ? window.getComputedStyle(callbackModal).display : 'not found');
    
    // Check if success/error modals are inside callback modal
    if (successModal && callbackModal) {
      console.log('Success modal inside callback modal:', callbackModal.contains(successModal));
    }
    if (errorModal && callbackModal) {
      console.log('Error modal inside callback modal:', callbackModal.contains(errorModal));
    }
  };
  
  // Variable to track booking source
  let bookingSource = 'banner';

  // Function to open modal with source tracking
  function openModal(source = 'banner') {
    bookingSource = source;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Function to close modal
  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  // Export functions to window for access from content-loader.js
  window.bookingModalFunctions = {
    openModal: openModal,
    closeModal: closeModal
  };
  
  // Function to show success modal
  function showSuccessModal() {
    console.log('Showing success modal');
    
    // Close ALL modals first
    document.querySelectorAll('.modal.active').forEach(modal => {
      modal.classList.remove('active');
    });
    
    if (successModal) {
      // Force display with both class and inline styles
      successModal.classList.add('active');
      successModal.style.display = 'flex !important';
      successModal.style.opacity = '1 !important';
      successModal.style.visibility = 'visible !important';
      successModal.style.zIndex = '1100';
      console.log('Success modal activated with forced styles');
    } else {
      console.error('Success modal not found');
    }
    document.body.style.overflow = 'hidden';
  }
  
  // Function to show error modal  
  function showErrorModal() {
    console.log('Showing error modal');
    
    // Close only the booking modal, keep rental modals open
    if (modal) {
      modal.classList.remove('active');
    }
    
    if (errorModal) {
      // Force display with both class and inline styles
      errorModal.classList.add('active');
      errorModal.style.display = 'flex !important';
      errorModal.style.opacity = '1 !important';
      errorModal.style.visibility = 'visible !important';
      errorModal.style.zIndex = '1100';
      console.log('Error modal activated with forced styles');
    } else {
      console.error('Error modal not found');
    }
    document.body.style.overflow = 'hidden';
  }
  
  // Function to close success/error modals
  function closeResponseModal(responseModal) {
    responseModal.classList.remove('active');
    // Clear ALL inline styles
    responseModal.style.display = '';
    responseModal.style.opacity = '';
    responseModal.style.visibility = '';
    responseModal.style.zIndex = '';
    
    // Check if any other modals are still open
    const openModals = document.querySelectorAll('.modal.active');
    if (openModals.length === 0) {
      document.body.style.overflow = '';
    }
  }

  // Event listeners for opening modal
  document.addEventListener('click', function(e) {
    // Check for booking buttons and links
    if (e.target.matches('[data-modal-open="callbackModal"]') || 
        e.target.matches('a[href="#booking"]') ||
        e.target.closest('a[href="#booking"]') ||
        e.target.closest('[data-modal-open="callbackModal"]')) {
      e.preventDefault();
      
      // Determine source based on context
      let source = 'banner';
      const rentalModalContext = e.target.closest('.rental-modal-content');
      if (rentalModalContext) {
        source = 'аренда';
        // Don't close rental modal when opening booking form from it
      } else if (e.target.closest('footer')) {
        source = 'футер';
      }
      
      openModal(source);
    }
    
    // Service card clicks
    if (e.target.closest('.service-card')) {
      e.preventDefault();
      const serviceCard = e.target.closest('.service-card');
      const serviceName = serviceCard.querySelector('.service-content h3')?.textContent || 'Неизвестная услуга';
      
      // Set service type in hidden field
      const serviceTypeField = document.getElementById('serviceType');
      if (serviceTypeField) {
        serviceTypeField.value = serviceName;
      }
      
      openModal('услуга');
    }
  });

  // Event listeners for closing modal
  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', closeModal);

  // Close modal on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
    if (e.key === 'Escape' && successModal.classList.contains('active')) {
      closeResponseModal(successModal);
    }
    if (e.key === 'Escape' && errorModal.classList.contains('active')) {
      closeResponseModal(errorModal);
    }
  });
  
  // Success and Error modal close handlers
  successModal.addEventListener('click', function(e) {
    if (e.target.matches('.modal-close') || e.target.matches('.modal-overlay') || e.target.closest('.modal-close')) {
      closeResponseModal(successModal);
    }
  });
  
  errorModal.addEventListener('click', function(e) {
    if (e.target.matches('.modal-close') || e.target.matches('.modal-overlay') || e.target.closest('.modal-close')) {
      closeResponseModal(errorModal);
    }
  });
  
  // Initialize success/error modal handlers after DOM is ready
  setTimeout(() => {
    // Additional close handlers for buttons inside success/error modals
    document.querySelectorAll('#successModal .btn, #errorModal .btn').forEach(btn => {
      btn.addEventListener('click', function(e) {
        if (this.classList.contains('modal-close') || this.textContent.includes('Понятно') || this.textContent.includes('Попробовать снова')) {
          const modal = this.closest('.modal');
          if (modal) {
            closeResponseModal(modal);
          }
        }
      });
    });
  }, 100);

  // Handle form submission
  bookingForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Get form data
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
    
    // Add source information
    data.source = bookingSource;
    data.timestamp = new Date().toISOString();
    
    // Show loading state
    const submitButton = bookingForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Отправка...';
    submitButton.disabled = true;
    
    try {
      // Send data to webhook
      const response = await fetch('https://n8n.metodoxia25.net/webhook/zov-predkov/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      });
      
      if (response.ok) {
        // Success
        showSuccessModal();
        bookingForm.reset();
      } else {
        // Server error
        throw new Error('Server error');
      }
    } catch (error) {
      // Network or other error
      console.error('Form submission error:', error);
      showErrorModal();
    } finally {
      // Reset button state
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    }
  });
});

// Rental Details Modal Functionality - ОТКЛЮЧЕНО (заменено на динамическую инициализацию в content-loader.js)
document.addEventListener('DOMContentLoaded', function() {
  console.log('Old rental modal functionality disabled - using dynamic initialization instead');
  return; // Выходим из функции, чтобы не конфликтовать с новой системой
  
  const rentalDetailsButtons = document.querySelectorAll('.rental-details-btn');
  
  // Function to open rental modal
  function openRentalModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  // Function to close rental modal
  function closeRentalModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Add click handlers for rental detail buttons
  rentalDetailsButtons.forEach(button => {
    button.addEventListener('click', function() {
      const rentalType = this.getAttribute('data-rental');
      const modalId = rentalType + 'RentalModal';
      openRentalModal(modalId);
    });
  });

  // Add close handlers for rental modals
  const rentalModals = document.querySelectorAll('#individualRentalModal, #publicRentalModal');
  rentalModals.forEach(modal => {
    const modalOverlay = modal.querySelector('.modal-overlay');
    const modalClose = modal.querySelector('.modal-close');
    
    // Close on overlay click
    if (modalOverlay) {
      modalOverlay.addEventListener('click', () => closeRentalModal(modal));
    }
    
    // Close on close button click
    if (modalClose) {
      modalClose.addEventListener('click', () => closeRentalModal(modal));
    }
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeRentalModal(modal);
      }
    });
  });
});
