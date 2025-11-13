// postcss.config.js
module.exports = {
    plugins: {
        // THAY THẾ: 'tailwindcss': {},
        // BẰNG: package mới được tách ra
        '@tailwindcss/postcss': {},
        'autoprefixer': {},
    },
};