// Simple and reliable carousel implementation
function initCarousel() {
    const carousel = document.getElementById('modernCarousel');
    if (!carousel) {
        console.error('Carousel not found');
        return;
    }

    // Clear any existing carousel structure
    const existingContainer = carousel.querySelector('.carousel-container');
    if (existingContainer) {
        console.log('Removing existing carousel structure');
        existingContainer.remove();
    }

    const images = carousel.querySelectorAll('img');
    if (images.length === 0) {
        console.error('No images found in carousel');
        return;
    }

    console.log('Found', images.length, 'images');

    // Create carousel structure
    const container = document.createElement('div');
    container.className = 'carousel-container';

    const slidesWrapper = document.createElement('div');
    slidesWrapper.className = 'carousel-slides';

    // Move images to slides wrapper and set dynamic width
    images.forEach((img, index) => {
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        
        const clonedImg = img.cloneNode(true);
        
        // Add error handling for images
        clonedImg.addEventListener('error', function() {
            console.error('Failed to load image:', clonedImg.src);
            clonedImg.style.display = 'none';
        });
        
        clonedImg.addEventListener('load', function() {
            console.log('Image loaded successfully:', clonedImg.src);
        });
        
        slide.appendChild(clonedImg);
        slidesWrapper.appendChild(slide);
    });

    // Set dynamic width based on number of images
    const totalWidth = images.length * 100;
    slidesWrapper.style.width = `${totalWidth}%`;
    
    // Set width for each slide
    const slides = slidesWrapper.querySelectorAll('.carousel-slide');
    const slideWidth = 100 / images.length;
    slides.forEach((slide, index) => {
        slide.style.width = `${slideWidth}%`;
        slide.setAttribute('data-slide-index', index);
        console.log(`Slide ${index} width set to ${slideWidth}%`);
    });

    container.appendChild(slidesWrapper);

    // Clear carousel and add new structure
    carousel.innerHTML = '';
    carousel.appendChild(container);
    
    // Ensure container is properly attached before continuing
    if (!carousel.contains(container)) {
        console.error('Failed to attach carousel container');
        return;
    }

    // Add navigation
    const prevBtn = document.createElement('button');
    prevBtn.className = 'carousel-nav prev';
    prevBtn.innerHTML = '&#8249;';
    prevBtn.setAttribute('aria-label', 'Previous');

    const nextBtn = document.createElement('button');
    nextBtn.className = 'carousel-nav next';
    nextBtn.innerHTML = '&#8250;';
    nextBtn.setAttribute('aria-label', 'Next');

    carousel.appendChild(prevBtn);
    carousel.appendChild(nextBtn);

    // Add dots
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'carousel-dots';

    for (let i = 0; i < images.length; i++) {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot';
        if (i === 0) dot.classList.add('active');
        dotsContainer.appendChild(dot);
    }

    carousel.appendChild(dotsContainer);

    // Carousel state
    let currentSlide = 0;
    const totalSlides = images.length;
    let autoplayTimer = null;

    // Update carousel position
    function updateCarousel() {
        if (!slidesWrapper) {
            console.error('Slides wrapper not found during update');
            return;
        }
        
        const slideWidth = 100 / totalSlides;
        const translateX = -currentSlide * slideWidth;
        slidesWrapper.style.transform = `translateX(${translateX}%)`;

        // Update dots
        const dots = dotsContainer.querySelectorAll('.carousel-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });

        console.log(`Updated to slide ${currentSlide}, translateX: ${translateX}%`);
    }

    // Next slide
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }

    // Previous slide
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }

    // Go to specific slide
    function goToSlide(index) {
        currentSlide = index;
        updateCarousel();
    }

    // Event listeners
    nextBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Next button clicked');
        nextSlide();
        restartAutoplay();
    });

    prevBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Previous button clicked');
        prevSlide();
        restartAutoplay();
    });

    // Dots event listeners
    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Dot', index, 'clicked');
            goToSlide(index);
            restartAutoplay();
        });
    });

    // Autoplay functions
    function startAutoplay() {
        autoplayTimer = setInterval(nextSlide, 14000);
        console.log('Autoplay started');
    }

    function stopAutoplay() {
        if (autoplayTimer) {
            clearInterval(autoplayTimer);
            autoplayTimer = null;
            console.log('Autoplay stopped');
        }
    }

    function restartAutoplay() {
        stopAutoplay();
        startAutoplay();
    }

    // Touch support
    let startX = 0;
    let endX = 0;

    carousel.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
    });

    carousel.addEventListener('touchend', function(e) {
        endX = e.changedTouches[0].clientX;
        const diff = startX - endX;

        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
            restartAutoplay();
        }
    });

    // Pause on hover
    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);

    // Initialize
    updateCarousel();
    startAutoplay();

    console.log('Carousel initialized successfully');
}

// Функция будет вызвана из content-loader.js после загрузки контента
// Не инициализируем автоматически, чтобы избежать конфликтов с динамической загрузкой

// Экспортируем функцию для глобального использования
window.initCarousel = initCarousel;
