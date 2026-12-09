
const projects = [
    {
        id: 1,
        title: "TenTraq",
        subtitle: "Tenant and Property Management",
        description: "A landlord-focused property management application that brings property records, tenant information, tenancy documents, and rent tracking into one organized dashboard.",
        img: "/images/projects/tentraq.png",
        github: "https://github.com/Dopetwist/TenTraq.git",
        tech: ["React.js", "JavaScript", "Node.js", "Express.js", "PostgreSQL", "REST APIs", "Cloudinary", "Git", "GitHub", "Vercel", "Render"],
        live: "https://tentraq.top",
        featured: true,
        caseStudy: {
            overview: "TenTraq is a full-stack tenant and property management application designed to help landlords and property managers organize rental operations from a centralized dashboard. It brings property records, tenant profiles, tenancy documents, and rent payment information into one workspace.",
            problem: "Managing rental properties through separate spreadsheets, documents, and conversations can make it difficult to maintain accurate tenant records, monitor payment activity, and retrieve important tenancy information. TenTraq addresses this organizational challenge by bringing these related records into a single application.",
            goals: ["Centralize property and tenant information.", "Provide secure, landlord-scoped access to records.", "Organize tenancy documents and rental information.", "Track rent payments and outstanding balances.", "Simplify communication with tenants.", "Provide a responsive management dashboard."],
            role: "I designed and developed the application across the frontend and backend, working on the React interface, Express REST APIs, PostgreSQL data model, authentication workflows, document management, and deployment configuration.",
            solution: "TenTraq uses React.js for its frontend and Node.js with Express.js for its backend. PostgreSQL stores related property, tenant, and payment records, while authenticated API endpoints manage access to application data. Cloudinary provides cloud-based document storage, and the application includes email communication functionality for sending messages to individual tenants or selected groups.",
            features: ["User authentication and landlord-scoped data access.", "Property creation and management.", "Tenant profiles and tenancy information.", "Document uploads and management.", "Rent payment tracking and payment history.", "Paid, unpaid, and overdue payment visibility.", "Tenant email communication.", "Responsive dashboard interface."],
            stack: ["React.js", "JavaScript", "Node.js", "Express.js", "PostgreSQL", "REST APIs", "Cloudinary", "Git", "GitHub", "Vercel", "Render"],
            decisions: "I separated frontend presentation from backend data operations through REST APIs. PostgreSQL provides relational storage for connected property, tenant, and payment records. Authenticated backend operations enforce access restrictions, while Cloudinary handles document storage independently of the application database.",
            challenges: "One important challenge was maintaining appropriate relationships between properties, tenants, documents, and payments while ensuring users could only access records belonging to their authorized accounts. I addressed this through relational database operations, server-side access checks, and structured API workflows. Document handling and payment history also required careful coordination between stored records and the information presented in the dashboard.",
            outcome: "TenTraq brings essential rental management workflows into a centralized application and demonstrates my experience building a multi-feature full-stack system."
        }
    },
    {
        id: 2,
        title: "Kraft Konceptz LTD",
        subtitle: "Corporate Fabrication Website",
        description: "A corporate website for a fabrication and creative production business, showcasing its services, completed projects, and product offerings while providing convenient enquiry and quote-request experiences.",
        img: "/images/projects/kraft-konceptz.png",
        github: "https://github.com/Dopetwist/KKZ-site.git",
        tech: ["React.js", "Express.js", "JavaScript", "CSS", "Node.js", "Context API", "Vite"],
        live: "https://kkz-company.vercel.app",
        featured: true,
        caseStudy: {
            overview: "Kraft Konceptz LTD is a corporate and service website for a fabrication and creative production business.",
            problem: "The business needed an accessible online presence that could explain its services, show project work, and give prospective customers clear ways to make enquiries.",
            goals: ["Present the business and its service categories clearly", "Build a professional project gallery", "Provide quote and contact workflows", "Create a consistent responsive experience"],
            role: "I worked on the React frontend and supporting Express backend, including page structure, responsive layouts, enquiry flows, and content presentation.",
            solution: "The site uses reusable React components and a multi-page layout to organize services, projects, products, quote requests, and contact information. Supporting Express routes handle submitted enquiries and related server operations.",
            features: ["Service and project presentation", "Reusable React layouts", "Quote request experience", "Contact and enquiry forms", "Responsive navigation and pages"],
            stack: ["React.js", "Express.js", "JavaScript", "CSS", "Node.js", "Context API", "Vite"],
            decisions: "I implemented a component-based interface that keeps repeated page elements consistent, while responsive layouts ensure service and project information remains readable across devices.",
            challenges: "A key challenge was organizing a range of business content without making the site difficult to scan. Content was divided into clear service, project, quote, and contact sections.",
            outcome: "The project provides a professional digital showroom for the business and a clear path for customers to explore services and request work."
        }
    },
    {
        id: 3,
        title: "BookHive",
        subtitle: "Book Management and Note Taking",
        description: "A full-stack reading and note-taking application that helps users organize books, write summaries, save personal notes, manage ratings, and maintain their reading profiles.",
        img: "/images/projects/bookhive.png",
        github: "https://github.com/Dopetwist/BookHive.git",
        tech: ["Node.js", "Express.js", "PostgreSQL", "Cloudinary", "EJS", "JavaScript", "Passport.js", "bcrypt", "Open Library API"],
        live: null,
        featured: true,
        caseStudy: {
            overview: "BookHive is a full-stack book management and note-taking application designed to help readers organize their books, document their thoughts, and maintain a personal reading collection.",
            problem: "Book information, reading summaries, ratings, and personal notes can easily become scattered across different platforms and documents. BookHive provides a centralized space for managing these records.",
            goals: ["Provide account-based access", "Organize books and notes", "Support profile and book record management", "Integrate external book information"],
            role: "I developed the application using Node.js, Express.js, EJS, and PostgreSQL. My contributions included backend routes, database operations, user authentication, book management workflows, profile functionality, and external API integration.",
            solution: "BookHive uses server-rendered EJS templates with an Express backend and PostgreSQL database. Passport.js manages authentication, while bcrypt handles password hashing. The Open Library API provides external book information, and the application includes functionality for managing personal book records and reading notes.",
            features: ["User registration and authentication.", "Secure password hashing with bcrypt.", "Book creation, editing, and deletion.", "Reading summaries, ratings, and personal notes.", "Reader profile management.", "Open Library API integration.", "Book cover information caching.", "Profile image uploads."],
            stack: ["Node.js", "Express.js", "PostgreSQL", "Cloudinary", "EJS", "JavaScript", "Passport.js", "bcrypt", "Open Library API"],
            decisions: "I used server-rendered EJS templates to organize the application's data-driven pages and Express routes to handle application workflows. PostgreSQL manages related user, book, and note records. Parameterized database queries support data retrieval and modification, while authentication middleware protects user-specific functionality.",
            challenges: "Managing relationships between users, books, and notes required consistent database operations across different application routes. I addressed this through structured PostgreSQL queries, appropriate record relationships, and authenticated workflows. External book information also required handling variable API responses and organizing the retrieved data for use within the application.",
            outcome: "BookHive provides a centralized reading workspace and demonstrates my experience with server-side application development, authentication, relational database management, and third-party API integration."
        }
    },
    {
        id: 4,
        title: "MyLux Gold Collection",
        subtitle: "Jewelry Brand and Product Showcase",
        description: "A jewelry shopping experience designed around product discovery, collection browsing, filtering, product details, and interactive shopping cart functionality.",
        img: "/images/projects/mylux.png",
        github: "https://github.com/Dopetwist/MGC.git",
        tech: ["React.js", "JavaScript", "CSS", "Local Storage", "Vite"],
        live: "https://mylux-gold-collection.vercel.app",
        featured: true,
        caseStudy: {
            overview: "MyLux Gold Collection is a luxury jewelry product experience that emphasizes elegant visual presentation and practical product discovery.",
            problem: "A jewelry catalog needs to present products clearly while remaining fast and usable across screen sizes.",
            goals: ["Create a polished product catalog", "Make filtering and sorting understandable", "Provide product detail views", "Support cart interactions"],
            role: "I developed the React interface and supporting application structure, including catalog presentation, filtering, product details, and cart state.",
            solution: "The application organizes jewelry by collections and provides category, price, and availability controls. React state manages the shopping cart and client-side wishlist interactions.",
            features: ["Product catalog and filtering", "Product detail presentation", "Shopping cart controls", "Wishlist interactions", "Responsive product layouts"],
            stack: ["React.js", "JavaScript", "CSS", "Local Storage", "Vite"],
            decisions: "I worked on reusable product components to keep catalog cards and detail views visually consistent. Client-side state provides immediate feedback for cart and wishlist actions.",
            challenges: "The main challenge was balancing a premium visual presentation with readable product information. Clear spacing, consistent card structure, and restrained color use helped maintain both.",
            outcome: "The website provides a cohesive product discovery and shopping interface. It does not claim payment or order fulfillment unless those capabilities are added and verified."
        }
    },
    {
        id: 5,
        title: "VIP Beauty Studio",
        subtitle: "Beauty Services and Appointment Booking",
        description: "A responsive beauty studio website featuring service discovery, product browsing, and a guided multi-step appointment booking experience.",
        img: "/images/projects/vip.png",
        github: "https://github.com/Dopetwist/VIP.git",
        tech: ["React.js", "Vite", "Context API", "JavaScript", "CSS", "Local Storage"],
        live: "https://vip-beauty-studio.vercel.app",
        featured: false,
        caseStudy: {
            overview: "VIP Beauty Studio is a responsive booking website for presenting beauty services and guiding customers through appointment selection.",
            problem: "Customers needed a simple way to browse services and provide appointment preferences without a complicated booking process.",
            goals: ["Present salon services clearly", "Guide customers through service and appointment selection", "Collect customer information", "Keep booking steps accessible on mobile"],
            role: "I built the React interface and appointment flow, including service selection, date and time controls, customer fields, and confirmation presentation.",
            solution: "The interface uses a multi-step React workflow so customers can select a service, choose appointment preferences, enter their details, and review the resulting booking confirmation.",
            features: ["Beauty service browsing", "Multi-step appointment selection", "Date and time controls", "Customer information collection", "Booking confirmation", "Hair product cart interactions"],
            stack: ["React.js", "Vite", "Context API", "JavaScript", "CSS", "Local Storage"],
            decisions: "I broke the booking process into clear steps to reduce cognitive load. Context state keeps shared client information available between booking views.",
            challenges: "The booking interface needed to remain clear across narrow screens. The implementation uses stacked controls and step-focused layouts rather than showing the entire process at once.",
            outcome: "The project demonstrates a complete frontend booking journey. It does not claim server-side appointment confirmation or payment processing beyond the implemented experience."
        }
    },
    {
        id: 6,
        title: "Foreign Recipes",
        subtitle: "API-driven Recipe Discovery",
        description: "An API-powered recipe discovery application that allows users to explore international dishes, search for meals, and access preparation information through a responsive server-rendered interface.",
        img: "/images/projects/recipe.png",
        github: "https://github.com/Dopetwist/Foreign-recipes-project.git",
        tech: ["Node.js", "Express.js", "EJS", "JavaScript", "REST API", "HTML", "CSS"],
        live: "https://foreign-recipes.onrender.com",
        featured: false,
        caseStudy: {
            overview: "Foreign Recipes is an API-driven recipe discovery application for browsing dishes and viewing preparation details.",
            problem: "Users need a focused interface for finding international recipes without managing multiple recipe sources.",
            goals: ["Search or browse recipe information", "Display preparation instructions clearly", "Integrate external recipe data", "Provide a responsive server-rendered interface"],
            role: "I implemented the Express routes and EJS views, external API integration, search flow, and responsive presentation.",
            solution: "The server retrieves recipe information from an external API and passes structured data into EJS templates. This keeps external API details away from the page rendering code.",
            features: ["Recipe search and discovery", "Recipe detail views", "Preparation instructions", "External API integration", "Responsive server-rendered pages"],
            stack: ["Node.js", "Express.js", "EJS", "JavaScript", "REST API", "HTML", "CSS"],
            decisions: "I used server-side EJS rendering to provide a straightforward route structure for a content-focused application. API responses are mapped into view-friendly data.",
            challenges: "A key challenge was presenting variable external API fields consistently. The implementation limits views to predictable recipe fields and handles unavailable content without breaking the page.",
            outcome: "The project provides a practical recipe discovery interface powered by external recipe data."
        }
    },
    {
        id: 7,
        title: "KwikScan",
        subtitle: "QR Code Generator",
        description: "A lightweight QR code generator that converts URLs and phone numbers into scannable codes through a simple, responsive browser-based interface.",
        img: "/images/projects/kwikscan.png",
        github: "https://github.com/Dopetwist/KwikScan.git",
        tech: ["React.js", "Vite", "JavaScript", "HTML", "CSS"],
        live: "https://kwik-scan.vercel.app",
        featured: false,
        caseStudy: {
            overview: "KwikScan is a simple QR code generation interface for creating scannable codes from URLs or phone numbers.",
            problem: "Users need a quick way to turn a common text value into a usable QR code without installing separate software.",
            goals: ["Accept a URL or mobile number", "Generate a QR code in the browser", "Present the result clearly", "Keep the interface responsive"],
            role: "I developed the React interface and client-side generation workflow.",
            solution: "The application provides validated input controls and renders the generated code immediately so users can review and use it.",
            features: ["URL QR code generation", "Phone number QR code generation", "Immediate visual output", "Responsive interface"],
            stack: ["React.js", "Vite", "JavaScript", "HTML", "CSS"],
            decisions: "I ensured the small scope remains entirely focused on input, generation, and output. This avoids unnecessary server infrastructure for an otherwise client-side tool.",
            challenges: "The implementation needed clear feedback for invalid or incomplete input. The interface uses labeled fields and a controlled workflow to keep that state understandable.",
            outcome: "KwikScan provides a direct browser-based tool for generating QR codes."
        }
    }
]


const frontend = [
    {
        id: 1,
        name: "HTML",
        img: "/images/tech/HTML.png"
    },
    {
        id: 2,
        name: "CSS",
        img: "/images/tech/CSS.png"
    },
    {
        id: 3,
        name: "JavaScript",
        img: "/images/tech/javascript.png"
    },
    {
        id: 4,
        name: "React.js",
        img: "/images/tech/react.png"
    },
    {
        id: 5,
        name: "Bootstrap",
        img: "/images/tech/bootstrap.png"
    },
    {
        id: 6,
        name: "EJS",
        img: "/images/svgs/ejs.svg"
    }
]

const backend = [
    {
        id: 1,
        name: "Node.js",
        img: "/images/svgs/node-js.svg"
    },
    {
        id: 2,
        name: "PostgreSQL",
        img: "/images/tech/postgresql.png"
    },
    {
        id: 3,
        name: "Express.js",
        img: "/images/tech/express.png"
    },
    {
        id: 4,
        name: "Dfinity (Motoko)",
        img: "/images/svgs/dfinity_logo.svg"
    }
]

const tools = [
    {
        id: 1,
        name: "Git",
        img: "/images/svgs/Git.svg"
    },
    {
        id: 2,
        name: "VS Code",
        img: "/images/svgs/vs-code.svg"
    },
    {
        id: 3,
        name: "Postman",
        img: "/images/svgs/postman.svg"
    },
    {
        id: 4,
        name: "GitHub",
        img: "/images/svgs/github-icon.svg"
    }
]
    

export { projects, frontend, backend, tools } ;