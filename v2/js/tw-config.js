// Tailwind CDN theme shared by every page.
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                display: ['Oswald', 'sans-serif'],
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                asphalt: {
                    950: '#040b16',
                    900: '#09182e',
                    800: '#0e223d',
                    700: '#183459',
                },
                headlight: {
                    400: '#f5d484',
                    500: '#d4a64a',
                    600: '#b38327',
                },
                ignition: {
                    500: '#ef4444',
                    600: '#dc2626',
                    700: '#991b1b',
                }
            }
        }
    }
};
