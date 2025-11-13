// tailwind.config.ts

import type { Config } from 'tailwindcss';

const config: Config = {
    // BẮT BUỘC: Tailwind sẽ quét các file này để tạo ra CSS
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './hooks/**/*.{js,ts,jsx,tsx,mdx}',
        './lib/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        // Phần này cho phép bạn mở rộng theme mặc định của Tailwind
        extend: {
            // Giả định bạn đã có các định nghĩa màu sắc tùy chỉnh trong file globals.css,
            // nên bạn có thể khai báo chúng ở đây nếu cần, nhưng tạm thời để trống cũng được.
        },
    },
    // Thêm các plugins (nếu có, ví dụ: tailwindcss-animate)
    plugins: [
        // Nếu bạn sử dụng shadcn/ui hoặc animation, bạn sẽ cần các plugin ở đây
        require('tailwindcss-animate'),
    ],
};

export default config;