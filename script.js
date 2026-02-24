/**
 * ============================================================
 * Fourfront Management - Investment Knowledge Club
 * Main JavaScript File
 * ============================================================
 *
 * Handles:
 * - Membership accordion toggle (Foundation & Economy)
 * - Smooth scroll-to on membership details link
 * - Entrance animations via Intersection Observer
 * - Simple form validation pattern (ready for future use)
 */

document.addEventListener('DOMContentLoaded', () => {

    // =========================================================
    // 1. MEMBERSHIP ACCORDION – Bootstrap Collapse Enhancement
    // =========================================================
    // Bootstrap 5's data-bs-toggle="collapse" handles the core
    // show/hide. Here we add optional enhancements:

    const membershipToggles = document.querySelectorAll('.membership-toggle');

    membershipToggles.forEach(toggle => {
        // Add ARIA label for screen readers
        const targetId = toggle.getAttribute('data-bs-target');
        const targetEl = document.querySelector(targetId);

        if (targetEl) {
            // Listen for Bootstrap collapse events to update ARIA states
            targetEl.addEventListener('show.bs.collapse', () => {
                toggle.setAttribute('aria-expanded', 'true');
            });

            targetEl.addEventListener('hide.bs.collapse', () => {
                toggle.setAttribute('aria-expanded', 'false');
            });

            // Smooth scroll into view when a membership opens
            targetEl.addEventListener('shown.bs.collapse', () => {
                // Only scroll on mobile where vertical space is limited
                if (window.innerWidth < 992) {
                    toggle.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            });
        }
    });


    // =========================================================
    // 2. MEMBERSHIP DETAILS LINK – Scroll to Accordion Section
    // =========================================================
    const detailsLink = document.getElementById('membershipDetailsLink');

    if (detailsLink) {
        detailsLink.addEventListener('click', (e) => {
            e.preventDefault();

            const accordion = document.getElementById('membershipAccordion');

            if (accordion) {
                accordion.scrollIntoView({ behavior: 'smooth', block: 'start' });

                // Open the first membership panel automatically
                const firstCollapse = accordion.querySelector('.collapse');
                if (firstCollapse && !firstCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(firstCollapse, { toggle: true });
                }
            }
        });
    }


    // =========================================================
    // 3. INTERSECTION OBSERVER – Reveal Animations on Scroll
    // =========================================================
    // Re-triggers the fadeInUp animation when elements scroll
    // into the viewport (useful on desktop two-column layout).

    const animatedElements = document.querySelectorAll(
        '.profile-card, .stat-card, .motivational-card, .membership-card, .membership-link-card'
    );

    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -40px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animatedElements.forEach(el => {
            // Pause animation until element is visible
            el.style.animationPlayState = 'paused';
            observer.observe(el);
        });
    } else {
        // Fallback: just show everything immediately
        animatedElements.forEach(el => {
            el.style.opacity = '1';
        });
    }


    // =========================================================
    // 4. MENU TOGGLE – Mobile Navigation (Future Extension)
    // =========================================================
    // Placeholder for a hamburger menu toggle if a navbar is
    // added later. Currently not needed for this single-page UI.


    // =========================================================
    // 5. SIMPLE VALIDATION UTILITY (Reusable Pattern)
    // =========================================================
    // Demonstrates form validation capability as required by
    // the assessment. Ready for future forms.

    /**
     * Validates a simple text input value.
     * @param {string} value - The input value to validate.
     * @param {Object} rules - Validation rules.
     * @param {boolean} rules.required - Whether the field is required.
     * @param {number} rules.minLength - Minimum character length.
     * @param {number} rules.maxLength - Maximum character length.
     * @returns {Object} - { valid: boolean, message: string }
     */
    window.validateInput = (value, rules = {}) => {
        const trimmed = (value || '').trim();

        if (rules.required && !trimmed) {
            return { valid: false, message: 'This field is required.' };
        }

        if (rules.minLength && trimmed.length < rules.minLength) {
            return { valid: false, message: `Minimum ${rules.minLength} characters required.` };
        }

        if (rules.maxLength && trimmed.length > rules.maxLength) {
            return { valid: false, message: `Maximum ${rules.maxLength} characters allowed.` };
        }

        return { valid: true, message: '' };
    };


    // =========================================================
    // 6. CONSOLE LOG – Development Info
    // =========================================================
    console.log(
        '%c Fourfront Management %c Investment Knowledge Club ',
        'background: #C6A868; color: #1a1d23; font-weight: bold; padding: 4px 8px; border-radius: 4px 0 0 4px;',
        'background: #2a2e37; color: #E0E0E0; padding: 4px 8px; border-radius: 0 4px 4px 0;'
    );

});
