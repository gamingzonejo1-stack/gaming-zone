/**
 * Gaming Zone Analytics & User Memory
 */

const Analytics = {
    trackEvent: async function (eventType, eventData = {}) {
        try {
            await fetch('/api/analytics/track', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    event_type: eventType,
                    event_data: eventData
                })
            });
        } catch (err) {
            console.error('Analytics tracking failed', err);
        }
    },

    trackProductView: function (product) {
        if (!product || !product.id) return;

        // Track event
        this.trackEvent('product_view', { product_id: product.id, product_name: product.name_en || product.name });

        // Save to local storage for "Recently Viewed"
        let recent = this.getRecentProducts();
        // Remove if already exists to push to top
        recent = recent.filter(p => p.id !== product.id);

        // Add to beginning
        recent.unshift({
            id: product.id,
            name_en: product.name_en || product.name,
            name_ar: product.name_ar,
            price: product.price,
            image_url: product.image_url,
            viewed_at: new Date().toISOString()
        });

        // Keep only last 10
        if (recent.length > 10) {
            recent = recent.slice(0, 10);
        }

        localStorage.setItem('gz_recent_products', JSON.stringify(recent));
    },

    getRecentProducts: function () {
        try {
            const stored = localStorage.getItem('gz_recent_products');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            return [];
        }
    },

    saveFilterPreference: function (filterData) {
        localStorage.setItem('gz_filter_pref', JSON.stringify(filterData));
        this.trackEvent('filter_use', filterData);
    },

    getFilterPreference: function () {
        try {
            const stored = localStorage.getItem('gz_filter_pref');
            return stored ? JSON.parse(stored) : null;
        } catch (e) {
            return null;
        }
    }
};

window.GZAnalytics = Analytics;

// Auto-track search requests from query params
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');
    if (query && window.location.pathname.includes('/products')) {
        GZAnalytics.trackEvent('search', { query: query });
    }
});
