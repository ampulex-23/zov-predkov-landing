// Service Filter Functionality
function initServiceFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const serviceCards = document.querySelectorAll('.service-card');

    // Remove existing event listeners to prevent duplicates
    filterButtons.forEach(button => {
        button.replaceWith(button.cloneNode(true));
    });

    // Get fresh references after cloning
    const newFilterButtons = document.querySelectorAll('.filter-btn');

    // Add click event listeners to filter buttons
    newFilterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Remove active class from all buttons
            newFilterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter service cards
            filterServices(filter);
        });
    });

    function filterServices(category) {
        const currentServiceCards = document.querySelectorAll('.service-card');
        currentServiceCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            
            if (category === 'all' || cardCategory === category) {
                // Show card with animation
                card.classList.remove('hidden');
                setTimeout(() => {
                    card.style.display = 'block';
                }, 10);
            } else {
                // Hide card with animation
                card.classList.add('hidden');
                setTimeout(() => {
                    if (card.classList.contains('hidden')) {
                        card.style.display = 'none';
                    }
                }, 300);
            }
        });
    }

    // Initialize - show all services
    filterServices('all');
}

// Initialize on DOM ready (for static content)
document.addEventListener('DOMContentLoaded', function() {
    // Only initialize if filters exist (static content)
    if (document.querySelectorAll('.filter-btn').length > 0) {
        initServiceFilters();
    }
});

// Export function for use by content loader
window.initServiceFilters = initServiceFilters;
