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
"[project]/app/admin/categories/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CategoriesManagement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mock-data.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
function CategoriesManagement() {
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mockCategories"]);
    const [showForm, setShowForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [editingId, setEditingId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [formData, setFormData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        name: "",
        description: ""
    });
    const handleAddCategory = ()=>{
        if (!formData.name) {
            alert("Vui lòng nhập tên thể loại");
            return;
        }
        if (editingId) {
            setCategories(categories.map((c)=>c.id === editingId ? {
                    ...c,
                    name: formData.name,
                    description: formData.description
                } : c));
            setEditingId(null);
        } else {
            const newCategory = {
                id: String(categories.length + 1),
                name: formData.name,
                description: formData.description,
                createdAt: new Date()
            };
            setCategories([
                ...categories,
                newCategory
            ]);
        }
        setFormData({
            name: "",
            description: ""
        });
        setShowForm(false);
    };
    const handleEdit = (category)=>{
        setEditingId(category.id);
        setFormData({
            name: category.name,
            description: category.description || ""
        });
        setShowForm(true);
    };
    const handleDelete = (id)=>{
        if (confirm("Bạn có chắc chắn muốn xóa thể loại này?")) {
            setCategories(categories.filter((c)=>c.id !== id));
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-between items-center mb-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-3xl font-bold text-slate-900",
                        children: "Quản lý thể loại"
                    }, void 0, false, {
                        fileName: "[project]/app/admin/categories/page.tsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>{
                            setShowForm(true);
                            setEditingId(null);
                            setFormData({
                                name: "",
                                description: ""
                            });
                        },
                        className: "btn-primary",
                        children: "+ Thêm thể loại"
                    }, void 0, false, {
                        fileName: "[project]/app/admin/categories/page.tsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/categories/page.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            showForm && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card mb-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-xl font-bold mb-4",
                        children: editingId ? "Sửa thể loại" : "Thêm thể loại mới"
                    }, void 0, false, {
                        fileName: "[project]/app/admin/categories/page.tsx",
                        lineNumber: 70,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                placeholder: "Tên thể loại",
                                value: formData.name,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        name: e.target.value
                                    }),
                                className: "input-base"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/categories/page.tsx",
                                lineNumber: 72,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                placeholder: "Mô tả",
                                value: formData.description,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        description: e.target.value
                                    }),
                                className: "input-base",
                                rows: 3
                            }, void 0, false, {
                                fileName: "[project]/app/admin/categories/page.tsx",
                                lineNumber: 79,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleAddCategory,
                                        className: "btn-primary flex-1",
                                        children: editingId ? "Cập nhật" : "Thêm"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/categories/page.tsx",
                                        lineNumber: 87,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>{
                                            setShowForm(false);
                                            setEditingId(null);
                                        },
                                        className: "btn-secondary flex-1",
                                        children: "Hủy"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/categories/page.tsx",
                                        lineNumber: 90,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/categories/page.tsx",
                                lineNumber: 86,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/categories/page.tsx",
                        lineNumber: 71,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/categories/page.tsx",
                lineNumber: 69,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
                children: categories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-bold text-slate-900 mb-2",
                                children: category.name
                            }, void 0, false, {
                                fileName: "[project]/app/admin/categories/page.tsx",
                                lineNumber: 107,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-slate-600 text-sm mb-4",
                                children: category.description
                            }, void 0, false, {
                                fileName: "[project]/app/admin/categories/page.tsx",
                                lineNumber: 108,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>handleEdit(category),
                                        className: "flex-1 btn-secondary text-sm",
                                        children: "Sửa"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/categories/page.tsx",
                                        lineNumber: 110,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>handleDelete(category.id),
                                        className: "flex-1 px-3 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 font-medium text-sm transition-colors",
                                        children: "Xóa"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/categories/page.tsx",
                                        lineNumber: 113,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/categories/page.tsx",
                                lineNumber: 109,
                                columnNumber: 13
                            }, this)
                        ]
                    }, category.id, true, {
                        fileName: "[project]/app/admin/categories/page.tsx",
                        lineNumber: 106,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/admin/categories/page.tsx",
                lineNumber: 104,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/categories/page.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_8d1e0cb2._.js.map