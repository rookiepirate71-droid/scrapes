// Simple initialization without modules for better WordPress compatibility
document.addEventListener('DOMContentLoaded', () => {
    console.log('Theme JavaScript loaded');
    
    // Basic slider functionality for framework logos
    const initializeSliders = () => {
        const sliders = document.querySelectorAll('.framework-slider .bb-slider-track');
        
        sliders.forEach((track, index) => {
            if (track.classList.contains('initialized')) return;
            
            track.classList.add('initialized');
            console.log(`Initializing slider ${index}`);
            
            // Simple CSS animation approach
            const slides = track.children;
            if (slides.length > 0) {
                // Clone slides for infinite effect
                const slidesToClone = Math.min(slides.length, 6);
                for (let i = 0; i < slidesToClone; i++) {
                    const clone = slides[i].cloneNode(true);
                    track.appendChild(clone);
                }
                
                // Add CSS animation
                track.style.animation = 'slide-infinite 30s linear infinite';
            }
        });
    };
    
    // Add CSS keyframes if not already present
    if (!document.querySelector('#slider-styles')) {
        const style = document.createElement('style');
        style.id = 'slider-styles';
        style.textContent = `
            @keyframes slide-infinite {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
            }
            .bb-slider-track {
                display: flex;
                gap: 2rem;
                align-items: center;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Initialize sliders
    initializeSliders();
    
    // Reinitialize on dynamic content changes
    const observer = new MutationObserver(initializeSliders);
    observer.observe(document.body, { childList: true, subtree: true });
    
    // Initialize banner functionality
    WBBanner.init();
    
    // Check for geoblock query parameter for testing
    WBBanner.checkGeoblockParameter();
    
    // Add keyboard event listener for modal (ESC key)
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && document.getElementById('wb-banner-modal') && document.getElementById('wb-banner-modal').style.display === 'block') {
            WBBanner.closeModal();
        }
    });
});

// Banner functionality
window.WBBanner = {
    banner: null,
    isVisible: false,
    
    init() {
        this.banner = document.getElementById('wb-conditional-banner');
        
        // Add class if close button is present (for mobile padding)
        const closeButton = this.banner?.querySelector('.wb-banner-close');
        if (closeButton && this.banner) {
            this.banner.classList.add('has-close-button');
        }
        
        // Check if banner was previously dismissed (only if dismissible)
        if (closeButton && localStorage.getItem('wb-banner-dismissed') === 'true') {
            return;
        }
        
        // Apply dynamic font sizes and padding if data attributes are present
        this.applyFontSizes();
        this.applyBannerPadding();
        
        // Set initial banner position based on admin bar
        this.updateBannerPosition();
        
        // Add keyboard support for banner button spans
        this.addKeyboardSupport();
        
        // Add resize listener to update banner position and body padding on orientation/window size changes
        window.addEventListener('resize', () => {
            // Debounce the resize handler
            clearTimeout(this.resizeTimeout);
            this.resizeTimeout = setTimeout(() => {
                // Always update banner position (admin bar can change size)
                this.updateBannerPosition();
                
                // Only update body padding if banner is visible
                if (this.isVisible) {
                    this.updateBodyPadding();
                }
            }, 150);
        });
        
        console.log('Banner system initialized');
    },
    
    addKeyboardSupport() {
        // Add keyboard event listeners to banner button spans
        if (this.banner) {
            const bannerButton = this.banner.querySelector('.wb-banner-button[role="button"]');
            if (bannerButton) {
                bannerButton.addEventListener('keydown', (e) => {
                    // Activate on Enter or Space key
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        bannerButton.click();
                    }
                });
            }
        }
    },
    
    applyFontSizes() {
        if (!this.banner) return;
        
        const desktopSize = this.banner.getAttribute('data-font-size-desktop');
        const mobileSize = this.banner.getAttribute('data-font-size-mobile');
        
        if (desktopSize || mobileSize) {
            // Create or update dynamic styles
            let styleElement = document.getElementById('wb-banner-dynamic-styles');
            if (!styleElement) {
                styleElement = document.createElement('style');
                styleElement.id = 'wb-banner-dynamic-styles';
                document.head.appendChild(styleElement);
            }
            
            let css = '';
            if (desktopSize) {
                css += `.wb-banner .wb-banner-text { font-size: ${desktopSize}px !important; }`;
            }
            if (mobileSize) {
                css += `@media (max-width: 768px) { .wb-banner .wb-banner-text { font-size: ${mobileSize}px !important; } }`;
            }
            
            styleElement.textContent = css;
        }
    },
    
    applyBannerPadding() {
        if (!this.banner) return;
        
        const desktopPadding = this.banner.getAttribute('data-padding-desktop');
        const mobilePadding = this.banner.getAttribute('data-padding-mobile');
        
        if (desktopPadding || mobilePadding) {
            // Create or update dynamic padding styles
            let styleElement = document.getElementById('wb-banner-padding-styles');
            if (!styleElement) {
                styleElement = document.createElement('style');
                styleElement.id = 'wb-banner-padding-styles';
                document.head.appendChild(styleElement);
            }
            
            let css = '';
            if (desktopPadding) {
                css += `
                    .wb-banner .wb-banner-content { 
                        padding-top: ${desktopPadding}px !important; 
                        padding-bottom: ${desktopPadding}px !important; 
                    }
                `;
            }
            if (mobilePadding) {
                css += `
                    @media (max-width: 768px) { 
                        .wb-banner .wb-banner-content { 
                            padding-top: ${mobilePadding}px !important; 
                            padding-bottom: ${mobilePadding}px !important; 
                        }
                    }
                `;
            }
            
            styleElement.textContent = css;
        }
    },
    
    updateBannerPosition() {
        // Dynamically position banner based on WordPress admin bar presence and height
        if (!this.banner) return;
        
        const adminBar = document.getElementById('wpadminbar');
        if (adminBar) {
            // Admin bar exists - position banner below it
            const adminBarHeight = adminBar.offsetHeight;
            this.banner.style.top = `${adminBarHeight}px`;
        } else {
            // No admin bar - position at top
            this.banner.style.top = '0px';
        }
    },
    
    updateBodyPadding() {
        // Always calculate actual banner height dynamically for body offset
        if (this.banner && this.isVisible) {
            // Account for admin bar + banner height
            const adminBar = document.getElementById('wpadminbar');
            const adminBarHeight = adminBar ? adminBar.offsetHeight : 0;
            const bannerHeight = this.banner.offsetHeight;
            const totalOffset = adminBarHeight + bannerHeight;
            
            document.body.style.setProperty('padding-top', `${totalOffset}px`, 'important');
        }
    },
    
    show() {
        if (!this.banner || this.isVisible) return;
        
        // Ensure font sizes, padding, and positioning are applied
        this.applyFontSizes();
        this.applyBannerPadding();
        this.updateBannerPosition();

        if ( typeof wbMain !== 'undefined' ) {
            jQuery( '.wb-banner-text' ).html( wbMain.bannerText );
        }
        
        this.banner.style.display = 'block';
        // Add a small delay for smooth animation
        setTimeout(() => {
            this.banner.classList.add('wb-banner-visible');
            document.body.classList.add('banner-visible');
            
            // Update body padding after banner is visible and rendered
            setTimeout(() => {
                this.updateBodyPadding();
            }, 50);
        }, 10);
        
        this.isVisible = true;
        console.log('Banner shown');
    },
    
    hide() {
        if (!this.banner || !this.isVisible) return;
        
        this.banner.classList.remove('wb-banner-visible');
        document.body.classList.remove('banner-visible');
        
        // Clear any inline body padding styles
        document.body.style.removeProperty('padding-top');
        
        // Wait for animation to complete before hiding
        setTimeout(() => {
            this.banner.style.display = 'none';
        }, 300);
        
        this.isVisible = false;
        
        // Only remember dismissal if banner is dismissible (has close button)
        const closeButton = this.banner?.querySelector('.wb-banner-close');
        if (closeButton) {
            localStorage.setItem('wb-banner-dismissed', 'true');
        }
        
        console.log('Banner hidden');
    },
    
    // Function to trigger the banner - you can call this from anywhere
    trigger() {
        this.show();
    },
    
    // Reset banner (clears dismissed state for dismissible banners)
    reset() {
        localStorage.removeItem('wb-banner-dismissed');
        console.log('Banner reset - dismissible banners will show again when triggered');
    },
    
    // Check for geoblock query parameter and show banner if present
    checkGeoblockParameter() {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('geoblock') === '1') {
            this.show();
            console.log('Banner shown via geoblock parameter');
        }
    },
    
    // Open modal
    openModal() {
        const modal = document.getElementById('wb-banner-modal');
        if (modal) {
            modal.style.display = 'block';
            document.body.classList.add('wb-modal-open');
            console.log('Banner modal opened');
        }
    },
    
    // Close modal
    closeModal() {
        const modal = document.getElementById('wb-banner-modal');
        if (modal) {
            modal.style.display = 'none';
            document.body.classList.remove('wb-modal-open');
            console.log('Banner modal closed');
        }
    }
};