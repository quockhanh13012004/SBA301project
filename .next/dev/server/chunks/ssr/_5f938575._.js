module.exports = [
"[project]/lib/mock-data.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mockBooks",
    ()=>mockBooks,
    "mockCategories",
    ()=>mockCategories,
    "mockLoanRecords",
    ()=>mockLoanRecords,
    "mockReaderCards",
    ()=>mockReaderCards,
    "mockUsers",
    ()=>mockUsers
]);
const mockCategories = [
    {
        id: "1",
        name: "Công nghệ",
        description: "Sách về công nghệ thông tin",
        createdAt: new Date()
    },
    {
        id: "2",
        name: "Văn học",
        description: "Sách văn học tiểu thuyết",
        createdAt: new Date()
    },
    {
        id: "3",
        name: "Kinh tế",
        description: "Sách về kinh doanh và tài chính",
        createdAt: new Date()
    },
    {
        id: "4",
        name: "Khoa học",
        description: "Sách khoa học và tự nhiên",
        createdAt: new Date()
    }
];
const mockBooks = [
    {
        id: "1",
        title: "Clean Code",
        author: "Robert C. Martin",
        isbn: "978-0132350884",
        categoryId: "1",
        publisher: "Prentice Hall",
        publicationYear: 2008,
        totalCopies: 5,
        availableCopies: 3,
        description: "A Handbook of Agile Software Craftsmanship",
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        id: "2",
        title: "Thinking in Python",
        author: "Bruce Eckel",
        isbn: "978-0131872486",
        categoryId: "1",
        publisher: "Prentice Hall",
        publicationYear: 2006,
        totalCopies: 3,
        availableCopies: 2,
        description: "An Introduction to Python Programming",
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        id: "3",
        title: "Tôi Thích Hú Ra Những Điều Gì",
        author: "Sally Hogshead",
        isbn: "978-0007456765",
        categoryId: "2",
        totalCopies: 4,
        availableCopies: 2,
        description: "Tìm hiểu về bản thân và mục đích sống",
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        id: "4",
        title: "Sapiens",
        author: "Yuval Noah Harari",
        isbn: "978-0062316097",
        categoryId: "4",
        totalCopies: 3,
        availableCopies: 1,
        description: "A Brief History of Humankind",
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        id: "5",
        title: "Nhà Giả Kim",
        author: "Paulo Coelho",
        isbn: "978-8532502797",
        categoryId: "2",
        totalCopies: 6,
        availableCopies: 4,
        description: "Câu chuyện về tuổi trẻ và những giấc mơ",
        createdAt: new Date(),
        updatedAt: new Date()
    }
];
const mockUsers = [
    {
        id: "1",
        email: "admin@library.com",
        password: "admin123",
        fullName: "Admin User",
        role: "admin",
        phone: "0123456789",
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        id: "2",
        email: "librarian@library.com",
        password: "lib123",
        fullName: "Librarian User",
        role: "librarian",
        phone: "0123456790",
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        id: "3",
        email: "reader@library.com",
        password: "reader123",
        fullName: "Nguyễn Văn A",
        role: "reader",
        phone: "0123456791",
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        id: "4",
        email: "librarian2@library.com",
        password: "lib123",
        fullName: "Trần Thị B",
        role: "librarian",
        phone: "0123456792",
        createdAt: new Date(),
        updatedAt: new Date()
    }
];
const mockReaderCards = [
    {
        id: "1",
        userId: "3",
        cardNumber: "RC-001",
        issueDate: new Date(2024, 0, 1),
        expiryDate: new Date(2026, 0, 1),
        status: "active",
        createdAt: new Date()
    }
];
const mockLoanRecords = [
    {
        id: "1",
        cardId: "1",
        loanDate: new Date(2024, 10, 1),
        dueDate: new Date(2024, 10, 15),
        status: "active",
        items: [
            {
                id: "1",
                loanId: "1",
                bookId: "1",
                quantity: 1,
                returnedQuantity: 0,
                status: "active"
            },
            {
                id: "2",
                loanId: "1",
                bookId: "2",
                quantity: 1,
                returnedQuantity: 0,
                status: "active"
            }
        ],
        createdBy: "2",
        createdAt: new Date()
    }
];
}),
"[project]/app/librarian/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LibrarianDashboard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mock-data.ts [app-ssr] (ecmascript)");
"use client";
;
;
function LibrarianDashboard() {
    const activeLoans = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockLoanRecords"].filter((l)=>l.status === "active");
    const overdueLoans = activeLoans.filter((l)=>new Date(l.dueDate) < new Date());
    const stats = [
        {
            label: "Phiếu mượn hoạt động",
            value: activeLoans.length,
            color: "bg-blue-500"
        },
        {
            label: "Quá hạn",
            value: overdueLoans.length,
            color: "bg-red-500"
        },
        {
            label: "Thẻ độc giả",
            value: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockReaderCards"].length,
            color: "bg-green-500"
        },
        {
            label: "Tổng sách",
            value: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockBooks"].length,
            color: "bg-purple-500"
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-3xl font-bold text-slate-900 mb-8",
                children: "Bảng điều khiển nhân viên"
            }, void 0, false, {
                fileName: "[project]/app/librarian/page.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-4 gap-6 mb-8",
                children: stats.map((stat, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `inline-block ${stat.color} text-white p-3 rounded-lg mb-4`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-2xl font-bold",
                                    children: stat.value
                                }, void 0, false, {
                                    fileName: "[project]/app/librarian/page.tsx",
                                    lineNumber: 25,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/librarian/page.tsx",
                                lineNumber: 24,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-slate-600 text-sm",
                                children: stat.label
                            }, void 0, false, {
                                fileName: "[project]/app/librarian/page.tsx",
                                lineNumber: 27,
                                columnNumber: 13
                            }, this)
                        ]
                    }, idx, true, {
                        fileName: "[project]/app/librarian/page.tsx",
                        lineNumber: 23,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/librarian/page.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            overdueLoans.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card bg-red-50 border-2 border-red-200 mb-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-lg font-bold text-red-900 mb-4",
                        children: [
                            "⚠️ ",
                            overdueLoans.length,
                            " Phiếu mượn quá hạn"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/librarian/page.tsx",
                        lineNumber: 35,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: overdueLoans.slice(0, 3).map((loan)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-3 bg-red-100 rounded text-red-900 text-sm",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: [
                                        "Phiếu #",
                                        loan.id,
                                        " - Quá hạn từ ",
                                        new Date(loan.dueDate).toLocaleDateString("vi-VN")
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/librarian/page.tsx",
                                    lineNumber: 39,
                                    columnNumber: 17
                                }, this)
                            }, loan.id, false, {
                                fileName: "[project]/app/librarian/page.tsx",
                                lineNumber: 38,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/librarian/page.tsx",
                        lineNumber: 36,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/librarian/page.tsx",
                lineNumber: 34,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 lg:grid-cols-2 gap-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-xl font-bold text-slate-900 mb-4",
                                children: "Phiếu mượn gần đây"
                            }, void 0, false, {
                                fileName: "[project]/app/librarian/page.tsx",
                                lineNumber: 51,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3",
                                children: activeLoans.slice(0, 5).map((loan)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-3 bg-slate-50 rounded",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-medium text-slate-900",
                                                children: [
                                                    "Phiếu #",
                                                    loan.id
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/librarian/page.tsx",
                                                lineNumber: 55,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-slate-600",
                                                children: [
                                                    loan.items.length,
                                                    " sách - Hạn ",
                                                    new Date(loan.dueDate).toLocaleDateString("vi-VN")
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/librarian/page.tsx",
                                                lineNumber: 56,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, loan.id, true, {
                                        fileName: "[project]/app/librarian/page.tsx",
                                        lineNumber: 54,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/librarian/page.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/librarian/page.tsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-xl font-bold text-slate-900 mb-4",
                                children: "Thẻ độc giả hoạt động"
                            }, void 0, false, {
                                fileName: "[project]/app/librarian/page.tsx",
                                lineNumber: 65,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockReaderCards"].filter((c)=>c.status === "active").map((card)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-3 bg-slate-50 rounded",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-medium text-slate-900",
                                                children: card.cardNumber
                                            }, void 0, false, {
                                                fileName: "[project]/app/librarian/page.tsx",
                                                lineNumber: 71,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-slate-600",
                                                children: [
                                                    "Hết hạn: ",
                                                    new Date(card.expiryDate).toLocaleDateString("vi-VN")
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/librarian/page.tsx",
                                                lineNumber: 72,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, card.id, true, {
                                        fileName: "[project]/app/librarian/page.tsx",
                                        lineNumber: 70,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/librarian/page.tsx",
                                lineNumber: 66,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/librarian/page.tsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/librarian/page.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/librarian/page.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_5f938575._.js.map