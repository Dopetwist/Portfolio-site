
const projects = [
    {
        id: 1,
        title: "TenTraq",
        subtitle: "Tenant and Property Management",
        description: "A full-stack application for organizing rental properties, tenant records, payments, and tenancy information in one dashboard.",
        img: "/images/projects/tentraq.png",
        github: "https://github.com/Dopetwist/TenTraq.git",
        tech: ["React", "Node.js", "Express.js", "PostgreSQL"],
        live: "https://tentraq.top",
        featured: true,
        caseStudy: {
            overview: "TenTraq is a tenant and property management application designed to bring rental records, tenant details, properties, and payment tracking into a single workspace.",
            problem: "Managing tenant information across separate files or messages makes it difficult for landlords and property managers to keep occupancy, contact, and payment information organized.",
            goals: ["Centralize property and tenant records", "Make rent and payment status easier to review", "Provide a responsive dashboard", "Use a structured database for related records"],
            role: "I developed the application across the React frontend and Node.js backend, including the interface, REST API integration, PostgreSQL data model, and deployment setup.",
            solution: "TenTraq uses a React interface with a dashboard-oriented layout and an Express REST API backed by PostgreSQL. The application groups property, tenant, and payment information around repeatable workflows.",
            features: ["Property creation and record management", "Tenant profiles and occupancy details", "Rent and payment history tracking", "Responsive dashboard views", "PostgreSQL-backed API data"],
            stack: ["React.js", "JavaScript", "HTML5", "CSS3", "Node.js", "Express.js", "REST APIs", "PostgreSQL"],
            decisions: "A REST API keeps frontend data access separate from database logic. PostgreSQL provides structured storage for linked properties, tenants, and payments, while the dashboard layout keeps common tasks easy to find.",
            challenges: "The main implementation challenge was keeping related records consistent as property and tenant information changed. The application addresses this with server-side API validation and relational database identifiers.",
            outcome: "TenTraq delivers a usable foundation for a landlord or property manager to organize and review rental information. [ADD VERIFIED PROJECT OUTCOME]"
        }
    },
    {
        id: 2,
        title: "Kraft Konceptz LTD",
        subtitle: "Corporate Fabrication Website",
        description: "A responsive corporate website that presents fabrication services, project work, quote requests, and business contact information.",
        img: "/images/projects/kraft-konceptz.png",
        github: "https://github.com/Dopetwist/KKZ-site.git",
        tech: ["React", "Node.js", "Express.js", "PostgreSQL"],
        live: "https://kkz-company.vercel.app",
        featured: true,
        caseStudy: {
            overview: "Kraft Konceptz LTD is a corporate and service website for a fabrication and creative production business.",
            problem: "The business needed an accessible online presence that could explain its services, show project work, and give prospective customers clear ways to make enquiries.",
            goals: ["Present the business and its service categories clearly", "Build a professional project gallery", "Provide quote and contact workflows", "Create a consistent responsive experience"],
            role: "I worked on the React frontend and supporting Express backend, including page structure, responsive layouts, enquiry flows, and content presentation.",
            solution: "The site uses reusable React components and a multi-page layout to organize services, projects, products, quote requests, and contact information. Supporting Express routes handle submitted enquiries and related server operations.",
            features: ["Service and project presentation", "Reusable React layouts", "Quote request experience", "Contact and enquiry forms", "Responsive navigation and pages"],
            stack: ["React.js", "React Router", "JavaScript", "CSS", "Node.js", "Express.js", "PostgreSQL"],
            decisions: "A component-based interface keeps repeated page elements consistent, while responsive layouts ensure service and project information remains readable across devices.",
            challenges: "A key challenge was organizing a range of business content without making the site difficult to scan. Content was divided into clear service, project, quote, and contact sections.",
            outcome: "The project provides a professional digital showroom for the business and a clear path for customers to explore services and request work."
        }
    },
    {
        id: 3,
        title: "MyLux Gold Collection",
        subtitle: "Jewelry Brand and Product Showcase",
        description: "A product-focused jewelry website for browsing collections, viewing product details, and managing a shopping cart.",
        img: "/images/projects/mylux.png",
        github: "https://github.com/Dopetwist/MGC.git",
        tech: ["React", "JavaScript", "CSS", "Node.js"],
        live: "https://mylux-gold-collection.vercel.app",
        featured: true,
        caseStudy: {
            overview: "MyLux Gold Collection is a luxury jewelry product experience that emphasizes elegant visual presentation and practical product discovery.",
            problem: "A jewelry catalog needs to present products clearly while remaining fast and usable across screen sizes.",
            goals: ["Create a polished product catalog", "Make filtering and sorting understandable", "Provide product detail views", "Support cart interactions"],
            role: "I developed the React interface and supporting application structure, including catalog presentation, filtering, product details, and cart state.",
            solution: "The application organizes jewelry by collections and provides category, price, and availability controls. React state manages the shopping cart and client-side wishlist interactions.",
            features: ["Product catalog and filtering", "Product detail presentation", "Shopping cart controls", "Wishlist interactions", "Responsive product layouts"],
            stack: ["React.js", "React Router", "JavaScript", "CSS", "Node.js", "Express.js", "PostgreSQL"],
            decisions: "Reusable product components keep catalog cards and detail views visually consistent. Client-side state provides immediate feedback for cart and wishlist actions.",
            challenges: "The main challenge was balancing a premium visual presentation with readable product information. Clear spacing, consistent card structure, and restrained color use helped maintain both.",
            outcome: "The website provides a cohesive product discovery and shopping interface. It does not claim payment or order fulfillment unless those capabilities are added and verified."
        }
    },
    {
        id: 4,
        title: "VIP Beauty Studio",
        subtitle: "Beauty Services and Appointment Booking",
        description: "A responsive beauty studio website with service discovery, product cart interactions, and a multi-step appointment booking experience.",
        img: "/images/projects/vip.png",
        github: "https://github.com/Dopetwist/VIP.git",
        tech: ["React", "Context API", "JavaScript", "CSS"],
        live: "https://vip-beauty-studio.vercel.app",
        featured: true,
        caseStudy: {
            overview: "VIP Beauty Studio is a responsive booking website for presenting beauty services and guiding customers through appointment selection.",
            problem: "Customers needed a simple way to browse services and provide appointment preferences without a complicated booking process.",
            goals: ["Present salon services clearly", "Guide customers through service and appointment selection", "Collect customer information", "Keep booking steps accessible on mobile"],
            role: "I built the React interface and appointment flow, including service selection, date and time controls, customer fields, and confirmation presentation.",
            solution: "The interface uses a multi-step React workflow so customers can select a service, choose appointment preferences, enter their details, and review the resulting booking confirmation.",
            features: ["Beauty service browsing", "Multi-step appointment selection", "Date and time controls", "Customer information collection", "Booking confirmation", "Hair product cart interactions"],
            stack: ["React.js", "React Context API", "JavaScript", "CSS"],
            decisions: "Breaking the booking process into clear steps reduces cognitive load. Context state keeps shared client information available between booking views.",
            challenges: "The booking interface needed to remain clear across narrow screens. The implementation uses stacked controls and step-focused layouts rather than showing the entire process at once.",
            outcome: "The project demonstrates a complete frontend booking journey. It does not claim server-side appointment confirmation or payment processing beyond the implemented experience."
        }
    },
    {
        id: 5,
        title: "Foreign Recipes",
        subtitle: "API-driven Recipe Discovery",
        description: "A recipe discovery application that uses an external API to help users search dishes and review preparation information.",
        img: "/images/projects/recipe.png",
        github: "https://github.com/Dopetwist/Foreign-recipes-project.git",
        tech: ["Express.js", "EJS", "REST API", "JavaScript"],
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
            decisions: "Server-side EJS rendering provides a straightforward route structure for a content-focused application. API responses are mapped into view-friendly data.",
            challenges: "A key challenge was presenting variable external API fields consistently. The implementation limits views to predictable recipe fields and handles unavailable content without breaking the page.",
            outcome: "The project provides a practical recipe discovery interface powered by external recipe data."
        }
    },
    {
        id: 6,
        title: "KwikScan",
        subtitle: "QR Code Generator",
        description: "A web application for converting URLs and phone numbers into downloadable QR codes.",
        img: "/images/projects/kwikscan.png",
        github: "https://github.com/Dopetwist/KwikScan.git",
        tech: ["React", "JavaScript", "CSS"],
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
            decisions: "The small scope remains entirely focused on input, generation, and output. This avoids unnecessary server infrastructure for an otherwise client-side tool.",
            challenges: "The implementation needed clear feedback for invalid or incomplete input. The interface uses labeled fields and a controlled workflow to keep that state understandable.",
            outcome: "KwikScan provides a direct browser-based tool for generating QR codes."
        }
    },
    {
        id: 7,
        title: "BookHive",
        subtitle: "Book Management and Note Taking",
        description: "A full-stack reading application for managing books, summaries, ratings, notes, and reader profiles.",
        img: "/images/projects/bookhive.png",
        github: "https://github.com/Dopetwist/BookHive.git",
        tech: ["Node.js", "Express.js", "PostgreSQL", "EJS", "Passport.js"],
        live: null,
        featured: true,
        caseStudy: {
            overview: "BookHive is a full-stack book management and note-taking application where users can record books, add summaries and ratings, and revisit their reading notes.",
            problem: "Readers often keep book details and notes across unrelated apps or documents. BookHive centralizes those records around a reader profile.",
            goals: ["Provide account-based access", "Organize books and notes", "Support profile and book record management", "Integrate external book information"],
            role: "I developed the Express application, PostgreSQL queries, authentication, profile behavior, book forms, note views, and supporting feedback workflow.",
            solution: "BookHive uses server-rendered EJS views with Express routes and a PostgreSQL database. Passport.js and bcrypt handle authentication, while session middleware maintains the signed-in state.",
            features: ["Passport.js authentication", "bcrypt password handling", "Book creation and organization", "Reading summaries and ratings", "Reader profile pages", "Open Library integration", "Profile image uploads"],
            stack: ["Node.js", "Express.js", "EJS", "PostgreSQL", "Passport.js", "bcrypt", "Open Library API", "Cloudinary"],
            decisions: "Server-rendered EJS views match the application's focused, data-rich workflows. Parameterized PostgreSQL queries support profile and book lookups while keeping data access explicit.",
            challenges: "The application needed to keep books, notes, and users connected across multiple views. PostgreSQL joins and source identifiers help present the correct summary and profile data for each book record.",
            outcome: "BookHive delivers a centralized reading workspace for book records and personal notes. [ADD VERIFIED PROJECT OUTCOME]"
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