// Chargé juste après le CDN Tailwind, sur chaque page
tailwind.config = {
    theme: {
        extend: {
            fontFamily: { sans: ['Plus Jakarta Sans', 'sans-serif'] },
            colors: {
                brand: { blue: '#2563eb', linkedin: '#0077b5', indigo: '#6366f1', violet: '#a855f7', dark: '#0f172a', soft: '#f8faff' }
            },
            borderRadius: { '4xl': '2rem', '5xl': '3rem' }
        }
    }
};
