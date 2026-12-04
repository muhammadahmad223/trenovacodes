/* TRENOVA CODES - services and blog content used by the detail pages */

const SERVICES = [
  {
    "slug": "restaurant-erp-pos",
    "title": "Restaurant ERP / POS",
    "tag": "POS · ERP",
    "short": "Sales, orders, tables, kitchen and inventory managed from one fast restaurant system.",
    "intro": "A complete restaurant management system that connects the counter, tables and kitchen. Staff take orders faster, the kitchen stays in sync and owners see every sale, expense and stock movement.",
    "features": [
      "Sales & Billing",
      "Order Management",
      "Table Management",
      "Kitchen Display",
      "Inventory Control",
      "Purchase Management",
      "Customer Management",
      "Expense Tracking",
      "Reports & Analytics"
    ],
    "imgs": [
      "restaurant-pos-screen.jpg"
    ],
    "alts": [
      "Restaurant POS screen with menu categories, cart summary and checkout"
    ],
    "mock": ""
  },
  {
    "slug": "shop-retail-pos",
    "title": "Shop / Retail POS",
    "tag": "POS",
    "short": "Products, stock, purchases, sales and invoices for shops, from billing to reports.",
    "intro": "A fast point of sale for shops and retail stores. Manage products, stock, suppliers and payments while printing clean invoices and tracking profit every day.",
    "features": [
      "Product Management",
      "Stock Management",
      "Purchase Management",
      "Sales & Billing",
      "Customer Management",
      "Supplier Management",
      "Payments",
      "Invoice Management",
      "Reports"
    ],
    "imgs": [
      "retail-pos-dashboard.jpg"
    ],
    "alts": [
      "Retail POS dashboard with sales versus purchases chart and navigation menu"
    ],
    "mock": ""
  },
  {
    "slug": "school-erp",
    "title": "School ERP",
    "tag": "ERP",
    "short": "Students, teachers, attendance, fees, exams and results in one school management system.",
    "intro": "A School ERP that brings admissions, attendance, fees, exams and parent communication into one secure system, so administrators spend less time on paperwork.",
    "features": [
      "Student Management",
      "Teacher Management",
      "Attendance",
      "Classes & Subjects",
      "Fee Management",
      "Exams",
      "Results",
      "Parent Portal",
      "Reports"
    ],
    "imgs": [],
    "alts": [],
    "mock": "<div class=\"mock\"><div class=\"mk-side\"><i class=\"on\"></i><i></i><i></i><i></i><i></i></div><div class=\"mk-main\"><div class=\"mk-top\"><b>School ERP</b><span class=\"mk-btn\">+ Admission</span></div><div class=\"mk-kpis\"><div><small>Students</small><b>1,240</b></div><div><small>Attendance</small><b>94%</b></div><div><small>Fees Due</small><b>18</b></div></div><div class=\"mk-list\"><div class=\"mk-r\"><span>Class 10-A</span><em><u style=\"width:96%\"></u></em><s>96%</s></div><div class=\"mk-r\"><span>Class 9-B</span><em><u style=\"width:91%\"></u></em><s>91%</s></div><div class=\"mk-r\"><span>Class 8-C</span><em><u style=\"width:88%\"></u></em><s>88%</s></div><div class=\"mk-r\"><span>Class 7-A</span><em><u style=\"width:97%\"></u></em><s>97%</s></div></div></div></div>"
  },
  {
    "slug": "custom-business-software",
    "title": "Custom Business Software",
    "tag": "Custom",
    "short": "ERP, CRM, inventory, accounting and automation built around your own process.",
    "intro": "When ready-made software does not fit, we build it around your workflow. From ERP and CRM to accounting and automation, every module is designed for your business.",
    "features": [
      "ERP Systems",
      "CRM",
      "Inventory Systems",
      "Accounting",
      "Management Systems",
      "Business Automation",
      "Role-based Access",
      "Dashboards",
      "Integrations"
    ],
    "imgs": [
      "business-erp-dashboard.jpg",
      "retail-pos-dashboard.jpg"
    ],
    "alts": [
      "Business ERP dashboard with sales, purchases and store overview",
      "POS and ERP dashboard with sales versus purchases report"
    ],
    "mock": ""
  },
  {
    "slug": "mobile-app-development",
    "title": "Mobile App Development",
    "tag": "Mobile",
    "short": "Android and iOS apps for your business, customers and staff, connected through APIs.",
    "intro": "Business, customer and staff apps for Android and iOS that connect to your existing systems through secure APIs, keeping your team and customers one tap away.",
    "features": [
      "Android Apps",
      "iOS Apps",
      "Business Apps",
      "Customer Apps",
      "Staff Apps",
      "API Integration",
      "Push Notifications",
      "Secure Login",
      "Offline Support"
    ],
    "imgs": [],
    "alts": [],
    "mock": "<div class=\"mock mk-phone\"><div class=\"ph\"><b>Orders</b><div class=\"ph-card\"><small>Today</small><strong>Rs 48,500</strong></div><div class=\"ph-line\"></div><div class=\"ph-line s\"></div><div class=\"ph-line\"></div></div><div class=\"ph back\"><b>Stock</b><div class=\"ph-line\"></div><div class=\"ph-card\"><small>Low items</small><strong>12</strong></div><div class=\"ph-line s\"></div></div></div>"
  }
];

const BENEFITS = [
  [
    "Save Time",
    "Faster billing, entry and reporting."
  ],
  [
    "Reduce Manual Work",
    "Less paperwork and repeated data entry."
  ],
  [
    "Improve Accuracy",
    "Fewer mistakes in stock, sales and accounts."
  ],
  [
    "Better Business Control",
    "A clear view of every user and transaction."
  ],
  [
    "Easy Reporting",
    "Instant reports instead of manual calculations."
  ]
];

const POSTS = [
  {
    "slug": "restaurant-pos-benefits",
    "title": "5 Benefits of a Restaurant POS System",
    "cat": "Restaurant POS",
    "date": "September 24, 2026",
    "desc": "See how a restaurant POS speeds up billing, reduces errors and gives owners clear daily reports.",
    "body": [
      [
        "p",
        "Running a restaurant on paper slips and calculators slows service and hides losses. A modern POS connects orders, billing and stock in one place."
      ],
      [
        "h2",
        "Key benefits"
      ],
      [
        "ul",
        [
          "Faster order taking and billing at counter and tables",
          "Orders reach the kitchen instantly with fewer mistakes",
          "Live inventory so ingredients never run out unexpectedly",
          "Daily sales, expense and profit reports in seconds",
          "Customer records for repeat orders and offers"
        ]
      ],
      [
        "h2",
        "How to get started"
      ],
      [
        "p",
        "List your menu, tables and staff roles, then choose a system that can grow with your branches. A custom POS lets you add delivery or online orders later."
      ]
    ],
    "img": "blog-restaurant-pos.png",
    "alt": "Photo for the article 5 Benefits of a Restaurant POS System"
  },
  {
    "slug": "inventory-management-small-business",
    "title": "Inventory Management for Small Businesses",
    "cat": "Inventory",
    "date": "September 17, 2026",
    "desc": "Simple stock-control habits and software features that keep small shops profitable.",
    "body": [
      [
        "p",
        "Stock tied up in the wrong products costs small businesses money every month. Good inventory control fixes this without complicated processes."
      ],
      [
        "h2",
        "What good inventory control looks like"
      ],
      [
        "ul",
        [
          "Every product has a code, price and minimum stock level",
          "Purchases and sales update stock automatically",
          "Low-stock alerts appear before items run out",
          "Supplier history helps you negotiate better rates"
        ]
      ],
      [
        "h2",
        "Why software beats spreadsheets"
      ],
      [
        "p",
        "Spreadsheets break when two people edit them and cannot raise alerts. Inventory software gives one reliable record and reports that show fast and slow moving items."
      ]
    ],
    "img": "blog-inventory-management.jpg",
    "alt": "Photo for the article Inventory Management for Small Businesses"
  },
  {
    "slug": "school-erp-benefits",
    "title": "How School ERP Simplifies Daily Administration",
    "cat": "School ERP",
    "date": "September 10, 2026",
    "desc": "How a School ERP brings attendance, fees, exams and parent updates into one system.",
    "body": [
      [
        "p",
        "Schools handle admissions, attendance, fees and exams every day. A School ERP brings these tasks into one secure system."
      ],
      [
        "h2",
        "What a School ERP covers"
      ],
      [
        "ul",
        [
          "Student and teacher records with class and subject setup",
          "Daily attendance and instant absence reports",
          "Fee vouchers, payments and defaulter lists",
          "Exam schedules, marks entry and printable results",
          "Parent access to progress and fee status"
        ]
      ],
      [
        "h2",
        "The result"
      ],
      [
        "p",
        "Administrators spend less time on paperwork, teachers focus on teaching and parents stay informed."
      ]
    ],
    "img": "blog-school-erp.png",
    "alt": "Photo for the article How School ERP Simplifies Daily Administration"
  },
  {
    "slug": "erp-vs-traditional-management",
    "title": "ERP vs Traditional Management: What Changes?",
    "cat": "ERP",
    "date": "September 3, 2026",
    "desc": "A clear comparison of register-based management and a connected ERP system.",
    "body": [
      [
        "p",
        "Many businesses still run on registers and separate spreadsheets. An ERP replaces them with one connected system."
      ],
      [
        "h2",
        "Traditional approach"
      ],
      [
        "ul",
        [
          "Data stored in many files and notebooks",
          "Reports prepared manually at month end",
          "Errors found late and hard to trace"
        ]
      ],
      [
        "h2",
        "ERP approach"
      ],
      [
        "ul",
        [
          "One database shared by sales, purchase, stock and accounts",
          "Real-time dashboards and reports",
          "User roles and an activity trail for control"
        ]
      ],
      [
        "p",
        "The switch takes planning, but most businesses recover the effort through saved time and fewer mistakes."
      ]
    ],
    "img": "blog-erp-vs-traditional.png",
    "alt": "Photo for the article ERP vs Traditional Management: What Changes?"
  },
  {
    "slug": "custom-software-automation",
    "title": "Custom Software Automation: Do More With Less",
    "cat": "Automation",
    "date": "August 27, 2026",
    "desc": "Which repetitive business tasks to automate and why custom software fits best.",
    "body": [
      [
        "p",
        "Repetitive tasks such as invoicing, stock updates and report sending can run automatically with custom software."
      ],
      [
        "h2",
        "Tasks worth automating"
      ],
      [
        "ul",
        [
          "Invoice and receipt generation",
          "Low-stock and payment reminders",
          "Daily and monthly report delivery",
          "Data sync between your POS, website and mobile app"
        ]
      ],
      [
        "h2",
        "Why custom?"
      ],
      [
        "p",
        "Ready-made tools force you to adapt your process. Custom software is built around the way your business already works, so adoption is smooth and results are quick."
      ]
    ],
    "img": "blog-custom-automation.png",
    "alt": "Photo for the article Custom Software Automation: Do More With Less"
  }
];
