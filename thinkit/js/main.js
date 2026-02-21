// Common functions and utilities for all pages

// Navigation functions
function navigateTo(page) {
    window.location.href = page;
}

function goHome() {
    window.location.href = '/index.html';
}

function goToCart() {
    window.location.href = '/pages/cart/cart.html';
}

function goToProfile() {
    window.location.href = '/pages/profile/profile.html';
}

// Toast notification system
function showToast(message, type = 'success', duration = 3000) {
    let existingToast = document.getElementById('toastContainer');
    if (!existingToast) {
        existingToast = document.createElement('div');
        existingToast.id = 'toastContainer';
        existingToast.style.cssText = 'position:fixed;top:20px;right:20px;z-index:10000;';
        document.body.appendChild(existingToast);
    }

    const toast = document.createElement('div');
    toast.style.cssText = `
        background: ${type === 'success' ? '#12b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        margin-bottom: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    toast.textContent = message;
    existingToast.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

function showNotification(message) {
    showToast(message, 'info');
}

function formatPrice(price) {
    return `₹${price}`;
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('en-IN');
}

// Add styles for toast animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Mobile menu toggle (for future implementation)
function toggleMobileMenu() {
    const nav = document.querySelector('.nav-links');
    if (nav) {
        nav.classList.toggle('active');
    }
}

// Location tracking function
function initializeLocation() {
    const locationElements = document.querySelectorAll('.header-top span:last-child');

    locationElements.forEach(locationEl => {
        // Check if we have saved location
        const savedLocation = localStorage.getItem('thinkit_location');
        if (savedLocation) {
            locationEl.textContent = `📍 ${savedLocation}`;
        } else {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const { latitude, longitude } = position.coords;
                        const locStr = `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`;
                        localStorage.setItem('thinkit_location', locStr);
                        locationEl.textContent = `📍 ${locStr}`;
                    },
                    (error) => {
                        console.log('Location access denied:', error);
                        locationEl.textContent = '📍 Add Location';
                    }
                );
            } else {
                locationEl.textContent = '📍 Add Location';
            }
        }

        // Make location clickable to edit
        locationEl.style.cursor = 'pointer';
        locationEl.addEventListener('click', (e) => {
            e.stopPropagation();
            const newLocation = prompt('Enter your location or address:', savedLocation || '');
            if (newLocation && newLocation.trim()) {
                localStorage.setItem('thinkit_location', newLocation.trim());
                locationEl.textContent = `📍 ${newLocation.trim()}`;
                showToast('Location updated successfully!', 'success');
            }
        });
    });
}

// Event delegation for common actions
document.addEventListener('DOMContentLoaded', function () {
    console.log('Thinkit App Loaded Successfully');
    initializeLocation();
});

// Prevent form submission on enter in search
document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.matches('.search-input')) {
        e.preventDefault();
    }
});
