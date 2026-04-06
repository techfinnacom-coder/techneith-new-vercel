export const SITE_CONFIG = {
  name: "Techneith",
  tagline: "Odoo Development Company in Toronto, Canada",
  description:
    "Techneith is the best online platform to get tailor made ERP solutions for your business using Odoo platform. We provide modules with best quality features like PowerBI Direct Connector, Tableau Direct Connector, and custom dashboards.",
  url: "https://techneith.com",
  email: "info@techneith.com",
  location: "Toronto, Canada",
  copyright: "© Copyright 2017-2025, Techneith. All Rights Reserved",
  social: {
    instagram: "https://www.instagram.com/techneith",
    twitter: "https://twitter.com/techneith",
    linkedin: "https://www.linkedin.com/company/techneith/",
    facebook: "https://www.facebook.com/techneith",
  },
  gtag: "G-47QLHS22VC",
};

export const NAV_LINKS = [
  {
    label: "Products",
    href: "/products",
    megamenu: true,
    categories: [
      {
        title: "Connectors",
        icon: "plug",
        highlight: true,
        items: [
          {
            label: "PowerBI Odoo Direct Connector",
            href: "/products/odoo-power-bi-direct-connector",
          },
          {
            label: "Tableau Odoo Direct Connector",
            href: "/products/tableau-direct-connector",
          },
          {
            label: "PowerBI Advanced Odoo Connector",
            href: "/products/odoo-power-bi-advanced-connector",
          },
          { label: "See All Products →", href: "/products", muted: true },
        ],
      },
      {
        title: "Dashboards",
        icon: "dashboard",
        items: [
          { label: "Budget Dashboard", href: "/dashboards/budget-dashboard" },
          { label: "CRM Dashboard", href: "/dashboards/crm-dashboard" },
          {
            label: "Inventory Dashboard",
            href: "/dashboards/inventory-dashboard",
          },
          { label: "See All Dashboards →", href: "/products", muted: true },
        ],
      },
    ],
  },
  { label: "Odoo Services", href: "/odoo-services" },
  { label: "Blogs", href: "/blogs" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
];

export const PRODUCTS = [
  {
    id: "odoo-power-bi-direct-connector",
    name: "Odoo Power BI Direct Connector",
    slug: "odoo-power-bi-direct-connector",
    shortDescription: "Connects Microsoft Power BI Directly to Odoo",
    description:
      "Have readily available data in Highly Dynamic Dashboards. Connect Odoo with Microsoft Power BI in one click with real-time data refresh capabilities.",
    price: 499,
    priceUnit: "/yearly",
    rating: 4.9,
    ratingCount: 362,
    users: 1129,
    image: "/images/power_bi_connector/biconnectorillustration.jpeg",
    video: "/images/power_bi_connector/powerbinew.mp4",
    validity: "Lifetime",
    usersLimit: "Unlimited",
    versions: ["12.0", "13.0", "14.0", "15.0", "16.0", "17.0", "18.0", "19.0"],
    features: [
      "Live Demo - Techneith's connector",
      "Realtime Data Refresh",
      "Odoo Expert help within 24 hrs",
      "Direct Connection with Odoo",
      "Flexible Data Table Selection",
      "Secure Odoo Connection",
      "One Click Setup",
    ],
    lastUpdated: "12/2024",
    isBestSeller: true,
  },
  {
    id: "tableau-direct-connector",
    name: "Tableau Odoo Direct Connector",
    slug: "tableau-direct-connector",
    shortDescription: "Connects Tableau Desktop Directly to Odoo",
    description:
      "Direct connection between Tableau and Odoo ERP for powerful data visualization and business analytics.",
    price: 1440,
    priceUnit: "/yearly",
    rating: 4.8,
    ratingCount: 114,
    users: 312,
    image: "/images/tableau_direct_connector/tableauillustrator.jpeg",
    validity: "Lifetime",
    usersLimit: "Unlimited",
    versions: ["14.0", "15.0", "16.0", "17.0", "18.0"],
    features: [
      "Direct Connection to Odoo",
      "Real-time Data Sync",
      "Secure Connection",
      "Easy Setup",
    ],
    lastUpdated: "11/2024",
    isBestSeller: false,
  },
  {
    id: "odoo-power-bi-advanced-connector",
    name: "PowerBI Advanced Odoo Connector",
    slug: "odoo-power-bi-advanced-connector",
    shortDescription: "Advanced features for Power BI with Odoo integration",
    description:
      "Advanced Power BI connector with additional features for complex Odoo data models and custom reporting.",
    price: 799,
    priceUnit: "/yearly",
    rating: 4.7,
    ratingCount: 89,
    users: 245,
    image: "/images/power_bi_connector/biconnectorillustration.jpeg",
    validity: "Lifetime",
    usersLimit: "Unlimited",
    versions: ["15.0", "16.0", "17.0", "18.0", "19.0"],
    features: [
      "Advanced Data Modeling",
      "Custom Query Support",
      "Multi-Company Support",
      "Priority Support",
    ],
    lastUpdated: "12/2024",
    isBestSeller: false,
  },
];

export const SERVICES = [
  {
    title: "Odoo Implementation",
    description:
      "Implementing Odoo can be tricky for some businesses, especially startups. The solution is correct Odoo installation with proper configuration and setup.",
    icon: "implementation",
    image: "/images/service/innovation.png",
  },
  {
    title: "Odoo Consultancy",
    description:
      "Odoo is used by many companies worldwide. For better outcomes, businesses require technical support. The Techneith team is here for your Free Consultation.",
    icon: "consultancy",
    image: "/images/service/contact1.png",
  },
  {
    title: "Odoo Integration",
    description:
      "We provide seamless Odoo integration. After integration, you get a suite of all business applications in one place to manage sales, CRM, inventory, and more.",
    icon: "integration",
    image: "/images/service/contact3.png",
  },
  {
    title: "Odoo Customization",
    description:
      "To increase Odoo capabilities and make the most out of it, Odoo ERP can be customized as per your business demands with our expert team.",
    icon: "customization",
    image: "/images/service/paint.png",
  },
  {
    title: "Odoo Migration",
    description:
      "Our field mapping, data cleansing, and data extraction are done carefully to avoid any data loss, leading to a smooth Odoo migration.",
    icon: "migration",
    image: "/images/service/migration.png",
  },
  {
    title: "React Implementation",
    description:
      "We specialize in building modern React-based interfaces integrated with Odoo for powerful, dynamic user experiences.",
    icon: "react",
    image: "/images/service/react.png",
  },
];

export const MILESTONES = [
  { value: "5+", label: "Years of Experience", icon:`<svg fill="#2582CE" xmlns="http://www.w3.org/2000/svg" height="48" viewBox="0 96 960 960" width="48">
            <path d="M560 486v-46q33-14.8 67.5-22.4Q662 410 700 410q26 0 51 4t49 10v44q-24-9-48.5-13.5T700 450q-38 0-73 9.5T560 486Zm0 220v-47q33-14.3 67.5-21.65Q662 630 700 630q26 0 51 4t49 10v44q-24-9-48.5-13.5T700 670q-38 0-73 9t-67 27Zm0-110v-46q33-14.8 67.5-22.4Q662 520 700 520q26 0 51 4t49 10v44q-24-9-48.5-13.5T700 560q-38 0-73 9.5T560 596Zm-45 215q50.017-24 97.271-37 47.255-13 101.523-13Q752 761 793 767t71 17V351.898Q830 334 791.178 326q-38.823-8-77.384-8-54.268 0-104.031 16.5Q560 351 515 379.745V811Zm-33 97q-50.564-39.05-111.055-60.025Q310.455 827 246 827q-38.829 0-75.415 10Q134 847 98 861q-22.8 11-44.9-2.5Q31 845 31 818V340.688Q31 326 38 313.5 45 301 59 294q44-22 91.211-31.5t96.009-9.5q62.78 0 123.28 17.5T482 322q52-34 110.515-51.5T714 253q48.901 0 95.45 10 46.55 10 90.74 31.357Q914 301 921.5 313.5 929 326 929 341v477q0 27.894-23.15 42.447Q882.7 875 861 861q-35-15-71.682-24.5-36.683-9.5-75.613-9.5Q651 827 592 848.475T482 908Z"></path>
          </svg>` },
  { value: "30+", label: "Services Provided", icon:`<svg fill="#2582CE" xmlns="http://www.w3.org/2000/svg" height="48" viewBox="0 96 960 960" width="48">
            <path d="M454.33 905q-34.875 0-59.105-23.216-24.23-23.215-24.23-57.803 0-34.587 24.23-59.269 24.23-24.683 59.045-24.683l23.97-22.848q8.049-7.258 18.941-12.758 10.893-5.5 22.304-5.5 24.421 0 41.507 17.73 17.085 17.73 17.085 41.227v18.505q0 21.434 13.513 34.448 13.514 13.013 34.948 13.013 14.62 0 27.116-9.337 12.496-9.338 17.703-23.863l12.446-33.886q8.957-25.057 28.363-41.466 19.405-16.41 47.76-16.41 11.228-29.192 17.728-60.188 6.5-30.997 6.5-64.404 0-91.298-45.077-166.449Q694 332.692 619.538 289.231v37.077q0 33.575-24.313 58.195-24.314 24.621-58.456 24.621h-41.384v83.046q0 18.047-12.279 29.579t-28.952 11.532h-42.231v71.21q0 22.858-15.368 37.914-15.369 15.057-36.909 15.057-14.866 0-27.256-6t-19.621-17.231l-66.272-100.693h-41.42v40.656q0 32.335-20.327 55.853t-50.596 26.415q27.23 108.692 115.376 178.615Q337.675 905 454.33 905Zm82.799-247.538q-18.708 0-30.226-11.567-11.518-11.566-11.518-29.664 0-18.425 11.518-29.944 11.518-11.518 30.226-11.518h40.665q18.708 0 30.226 11.518 11.518 11.519 11.518 29.944 0 18.425-11.518 29.828-11.518 11.403-30.226 11.403h-40.665Zm96.498-123.924q-21.089 0-33.319-16.615-12.231-16.615-6.099-35.824l15.329-44.484q4.231-13 15.121-20.115 10.889-7.115 22.726-7.115 20.384 0 32.615 16.615 12.231 16.615 6.429 34.751L670 506.308q-4.231 13-14.775 20.115-10.545 7.115-21.598 7.115ZM454.554 952q-78.916 0-147.488-29.859-68.572-29.86-119.33-80.947-50.758-51.088-80.17-118.931-29.413-67.843-29.413-145.802 0-78.214 29.445-146.984 29.445-68.769 80.422-119.757 50.976-50.988 119.296-80.354Q375.635 200 454.135 200q77.776 0 145.904 29.339 68.128 29.34 119.255 80.422 51.128 51.082 80.994 119.799 29.866 68.717 29.866 146.582 0 78.634-29.839 146.416-29.84 67.782-80.909 118.483-51.068 50.701-119.303 80.83Q531.869 952 454.554 952Z"></path>
          </svg>` },
  { value: "350+", label: "Products Sold", icon:`<svg fill="#2582CE" xmlns="http://www.w3.org/2000/svg" height="48" viewBox="0 96 960 960" width="48">
            <path d="M581.923 428.692h36.154v-36.154h-36.154v36.154Zm-80 0h36.154v-36.154h-36.154v36.154Zm55.615 537.229-314.847-91.308V579.539h97.847l249.999 93.308q23.154 8.461 39.539 28.461 16.384 20 16.384 58.923h-48.23q-45.538 0-70.923-3-25.385-3-49.615-11l-72.616-24.77-10.384 26.846 78.077 26.385q21.461 7.231 50.154 10.423 28.692 3.192 56.769 3.192h191.923q45.46 0 63.46 20.462 18 20.461 18 51.307v15.23l-295.537 90.615Zm-496.767-37V579.539h135.537v349.382H60.771Zm637.92-235.229q-10.461-28.385-31.115-47.269-20.654-18.884-53.115-32.5L342.692 512.616h-45.384V355.924L560 168.309l262.692 187.615v337.768H698.691Zm-116.768-185h36.154v-36.154h-36.154v36.154Zm-80 0h36.154v-36.154h-36.154v36.154Z"></path>
          </svg>` },
  { value: "450+", label: "Happy Customers", icon:`<svg fill="#2582CE" xmlns="http://www.w3.org/2000/svg" height="48" viewBox="0 96 960 960" width="48">
            <path d="M730 776V646H600v-60h130V456h60v130h130v60H790v130h-60ZM440 936 313 822q-72-65-123.5-116t-85-96q-33.5-45-49-87T40 435q0-94 63-156.5T260 216q52 0 99 21.5t81 61.5q34-40 81-61.5t99-21.5q85 0 142.5 51.5T834 388q-18-7-36-10.5t-35-3.5q-101 0-172 70.5T520 616q0 52 21 98.5t59 79.5q-19 17-49.5 43.5T498 884l-58 52Z"></path>
          </svg>` },
];

export const TESTIMONIALS = [
  {
    quote:
      "I purchased this product 6 months ago. The product works flawlessly. However, I was more impressed with Nikhil and his team. They helped us design PowerBI dashboards that have streamlined our business. They are very talented, knowledgeable, hardworking, and responsive. 10/10 recommend!",
    author: "John",
    company: "Buck Gardner",
    logo: "/images/client-logos/buck_gardner.jpeg",
  },
  {
    quote:
      "Techneith team has been outstanding! Their Odoo Power BI connector saved us countless hours. The integration was seamless and the support team was incredibly responsive.",
    author: "Sarah M.",
    company: "Enterprise Solutions Inc.",
    logo: "/images/client-logos/enterprise.png",
  },
  {
    quote:
      "We have been using the Power BI connector for over a year now and it has transformed our reporting capabilities. Highly recommended for any Odoo user.",
    author: "Michael R.",
    company: "Global Trade Co.",
    logo: "/images/client-logos/global_trade.png",
  },
];

export const BLOGS = [
  {
    slug: "can-we-add-react-in-odoo",
    title: "Can we add React in Odoo?",
    excerpt:
      "Learn how to integrate React components within Odoo modules for a modern, dynamic user interface experience.",
    category: "Development",
    date: "2024-08-15",
    image: "/images/blogs/can-we-add-react.png",
    readTime: "8 min read",
    content: `
      
      <p>
        Frontend frameworks and libraries like React, Angular, Vue, etc. are
        essential for building web applications these days. Odoo ERP being a
        business software that provides solutions like enterprise resource
        planning for all business have a large amount of data to be displayed on
        the frontend side. Data that can be handled and displayed in a
        user-friendly way is a must for any business to be successful.
      </p>
      <p>
        In this article, we'll discuss how to embed React in Odoo, not connecting
        odoo data to any external react website instance.
        <em> (That's too possible but this article is not about that part) </em>
      </p>
      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Why use React? ⚛️</h2>
      <p>
        React is a JavaScript library that allows you to create flexible and fast
        user interfaces. It is Library created by Facebook. It has a large
        community of developers and is used by many companies like Facebook,
        Netflix, Uber, Airbnb, etc.
      </p>
      <p>
        We can say React is a front-end library that can be used to build
        applications with large data that can be refreshed and updated in
        real-time without any page reload.
      </p>
      <p>
        Now you must be asking why we should use React in Odoo? The simple answer
        is that React opens the door to a new way of building your application
        with endless possibilities. Interactive Tables, Charts, Dashboards, Any
        type of data visualization, etc.
      </p>
      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Embedding React in Odoo</h2>
      <p>
        But, how can we integrate React into Odoo? When we say React in Odoo, we
        Talk about creating a React app inside your odoo instance. This is done
        by creating an odoo module without any required apps or any other dependency.
      </p>
      <figure class="paragraph-image">
        <img loading="lazy" src="/images/blogs/docket-in-menu.jpg" alt="Docket in menu" role="presentation" />
        <figcaption>Access from odoo website menu</figcaption>
      </figure>
      <p>
        All the custom React-based modules can be accessed from the website menu.
      </p>
      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Examples</h2>
      <p>
        It will be easy to understand what we can do with React in Odoo with the
        help of some examples:
      </p>
      <h3>Skucast</h3>
      <p>
        Skucast is a great tool to manage your business products using excel like
        UI. Skucast helps to keep an eye on the products to keep them in stock. It
        is a tool used for inventory forecasting in excel like UI within Odoo.
        Interested in buying this app?
        <a href="/products/inventory_planning_forecasting_odoo/" target="_blank">
          Buy Here 🛒</a>. Learn more about Skucast
        <a href="/products/inventory_planning_forecasting_odoo/" target="_blank">
          here 📖</a>.
      </p>
      <figure class="paragraph-image">
        <img loading="lazy" class="support-image" src="/images/blogs/skucast-main.jpg" alt="Skucast main table view" role="presentation" />
        <figcaption>Skucast main table view</figcaption>
      </figure>
      <p>
        In an application like skucast highly complex data has to handle in
        as simple as way possible which requires implementing a lot of features.
        Skucast is a great example to show how a powerful frontend tool can be
        created inside Odoo. Custom React modules are a great way to handle and
        manage your data the way you want.
      </p>
      <h2>Conclusion</h2>
      <p>
        If you're looking to create a React app inside your Odoo instance, then look
        no further. Contact us and we will get back to you with the best solution
        for you.
      </p>
    `,
  },
  {
    slug: "how-to-connect-odoo-with-power-bi",
    title: "How to connect Odoo with PowerBI?",
    excerpt:
      "A comprehensive guide on connecting your Odoo ERP system with Microsoft Power BI for advanced data analytics.",
    category: "Tutorial",
    date: "2024-07-20",
    image: "/images/blogs/how-to-connect-odoo-with-power-bi.png",
    readTime: "12 min read",
    content: `
      <div class="w-full flex pt-6">
        <img class="h-[340px] block w-auto mx-auto" loading="lazy" src="/images/blogs/0_vectorconnector.png" alt="vector connecting" />
      </div>
      <div class="pt-10">
        <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Odoo, Power BI and the Eternal Struggle to Integrate Data</h2>
        <p class="text-lg text-[#2E475D] leading-relaxed">
          The integration of Odoo and Power BI has been a challenge for many
          organizations, as it can be difficult to connect the data between the two.
          The Odoo PowerBI Connector is designed to make the process of
          connecting data between Odoo and Power BI easier and more efficient, but
          many organizations are still struggling to make the connection. In this blog
          post, we will explore the common problems faced when connecting Odoo
          and Power BI, and how the Odoo Power BI Connector can help
          organizations find success.
        </p>
      </div>
      <div class="mt-10">
        <a class="bg-white border border-[#2F7FB8] inline-flex items-center font-medium py-2 px-5 shadow-md rounded-full text-[#2F7FB8] hover:bg-[#2F7FB8] hover:text-white transition-colors" href="#solutions">
          Go Directly To Solution
          <svg xmlns="http://www.w3.org/2000/svg" class="rotate-180 ml-2" height="20" fill="currentColor" viewBox="0 96 960 960" width="20">
            <path d="M441.001 919.999V373.152l-56.386 57.77-54.768-54.768L480 226.001l150.153 150.153-54.768 54.768-56.386-57.77v546.847h-77.998Z"></path>
          </svg>
        </a>
      </div>

      <div class="pt-16 lg:pt-24" id="why">
        <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Why Techneith Odoo Power BI Direct Connector?</h2>
        <div class="flex flex-col gap-2 md:pl-5 text-lg mt-6">
          <p class="my-4 text-[#2E475D] leading-relaxed">
            No Dataset Export Required — Other connectors have limited
            capabilities for exporting datasets and moving them to Power BI,
            whereas the Techneith connector provides a smooth transition of data
            from Odoo to Power BI.
          </p>
          <p class="my-4 text-[#2E475D] leading-relaxed">
            Due to our pagination-based API mechanism, large data in Odoo is no
            longer a problem, whereas it is a persistent problem which exists in
            other connectors. If you work with large datasets in Odoo, the export
            methodology may also fail but the Techneith connector ensures that this
            does not occur.
          </p>
          <p class="my-4 text-[#2E475D] leading-relaxed">
            With the Techneith connector, you can use Power Query to bring in
            filtered results on the fly rather than loading the entire data set, which
            leads to improved performance. Many other connectors on the
            market do not provide Power Query feature, and among those that do,
            Techneith is the most cost efficient.
          </p>
          <p class="my-4 text-[#2E475D] leading-relaxed">
            Techneith Connector is a feature-rich connector with functionalities
            such as direct access to ALL Odoo data, Power Query, Automatic
            Scheduled Refresh, Relationship mapping between tables, and no
            manual intervention.
          </p>
        </div>
      </div>
    `,
  },
  {
    slug: 'business-intelligence-for-odoo-erp',
    title: 'Business Intelligence for Odoo ERP',
    excerpt:
      'Discover how business intelligence tools can transform your Odoo data into actionable insights for decision making.',
    category: 'Business',
    date: '2024-06-10',
    image: '/images/blogs/business-intelligence.png',
    readTime: '10 min read',
    content: `
      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Odoo ERP</h2>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Odoo is the store for Business apps that are solutions for your company's needs:
        CRM, eCommerce, accounting, inventory, point of sale, project management, etc.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Business Analytics can provide an overview and summary of the main characteristics of datasets. Businesses can then use methods such as data visualization to present the insights they've uncovered to wider audiences—including customers and clients—and suggest next steps based on those insights. This lets agencies make the proper decisions quicker.
      </p>

      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Microsoft Power BI</h2>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        That is where Power BI comes into the picture. Power BI is a business analytics solution that lets you visualize your information and share insights throughout your organization, or embed them on your app or website. The answer incorporates numerous products and services, and cost and versatility come from leveraging the individual factors, and taking advantage of ways they work together.
      </p>
      <figure class="paragraph-image my-6 flex flex-col items-center">
        <img loading="lazy" class="support-image rounded-md shadow-md max-w-full" src="https://raw.githubusercontent.com/techneithadmin/assets/main/Articles/Business%20Intelligence%20for%20Odoo%20ERP/powerbi-001.jpg" alt="Power BI" role="presentation" />
        <figcaption class="text-sm text-gray-500 mt-2 italic">Power BI by Microsoft</figcaption>
      </figure>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Together Power BI and Odoo can help remarkably and can give leverage to the future planning or live status of your business model. Getting data from Odoo and presenting it on Power BI in a visual manner while easing up the need of going through all the data, by showing you the adequate information right on the dashboard. Graphs, charts and tables are all right up and accurately portray the live data fetched in a mere interval of time.
      </p>

      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Power BI Direct Connector</h2>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Connecting Odoo and Power BI is a breeze. By using PowerBI Direct Connector, you can integrate your Dashboard with your Odoo. Techneith provides this connector which is pretty popular and streams data with no lag. There are dozens of positive reviews and customer satisfaction emails.
        <a class="text-blue-600 hover:underline" href="/products/odoo-power-bi-direct-connector/" target="_blank"> (Learn More)</a>
      </p>
      <figure class="paragraph-image my-6 flex flex-col items-center">
        <img loading="lazy" class="support-image rounded-md shadow-md max-w-full" src="https://apps.odoocdn.com/apps/assets/15.0/bi_direct_connecter/top3images2.png?0f8fc99" alt="Power BI Direct Connector" role="presentation" />
        <figcaption class="text-sm text-gray-500 mt-2 italic">Power BI Direct Connector by Techneith</figcaption>
      </figure>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        <a class="text-blue-600 hover:underline font-medium" href="/products/odoo-power-bi-direct-connector/">Shop Now 🛒</a> — Learn more about Power BI Direct Connector.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Odoo can serve a tremendous amount of data and it's the beauty which comes with the price of its management. PowerBI not only keeps you updated with the visual data but you can also alter the views. Make your own way for data visualizations, any manner which suits you. Having data is not enough. Analyzing it and making the next move is the primary goal we all have.
      </p>
      <p class="text-lg text-[#2E475D] italic font-medium mt-6">
        Not just keep it, Analyze and Invest it. With Odoo and Power BI.
      </p>
    `,
  },
  {
    slug: 'power-bi-dashboards-for-odoo-data',
    title: 'PowerBI Dashboards for Odoo Data',
    excerpt:
      'Explore ready-to-use Power BI dashboard templates designed specifically for Odoo ERP data visualization.',
    category: 'Dashboards',
    date: '2024-05-22',
    image: '/images/power_bi_connector/top3images2.png',
    readTime: '6 min read',
    content: `
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Odoo is a big company with a lot of data to be visualized. How could
        we make it easy for them? Since Odoo is such a big and complex
        software, we wanted to make sure our solution was able to be very
        visual in summarizing the data. The solution involved creating a new
        dashboard that showed the most important metrics in an easy-to-read
        view, with interactive charts and tables. Users could even filter
        which data they wanted to see!
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        PowerBI is a tool for visualising data. In this article we will see
        how we can use Power BI to visualise Odoo data.
      </p>

      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Why use Power BI?</h2>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        The latest technology in self-service business intelligence, Power
        BI puts your data at your fingertips. With a few clicks, you can
        create interactive reports and dashboards to spot business trends in
        your data. Quickly publish to a variety of audiences including
        individual users, groups in your organization, and the Web.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Power BI makes it easy to ask questions and find answers across your
        company. Collaborate with others in your organization on dashboards
        you create for everyone to see.
      </p>

      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Creating Power BI Dashboards</h2>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Dashboard building is a difficult task that needs to be done carefully.
        Creating good looking Power BI dashboards is a task to be done by
        hand with the help of tools like report builder, slicers and charts.
      </p>
      <figure class="paragraph-image my-6 flex flex-col items-center">
        <img loading="lazy" class="rounded-md shadow-md max-w-full" src="https://raw.githubusercontent.com/techneithadmin/assets/main/Articles/Dashboard/stressed.jpg" alt="Dashboard building" role="presentation" />
      </figure>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Our custom dashboards are designed to best suit your business needs
        and reflect the look, feel and culture of your company. Let us do
        the heavy lifting for you by developing a custom dashboard.
      </p>

      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">We got the solution for you</h2>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        We provide PowerBI custom dashboards with a high level of customization
        with our expert team so you get exactly what you need and we make
        your vision come true.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Want to use our pre-built PowerBI dashboard? Perfect! We've crafted
        the best looking, most functional and affordable Power BI Dashboard
        solution on the market.
      </p>

      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Budget Sale Dashboard Power BI</h2>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        This dashboard helps to understand your company's sales and budget
        figures on the basis of data available on Odoo. It includes various
        key elements like Net Income, EBITDA, etc. to understand the
        budgetary status of the company. Features related to sales and
        products in the company play a crucial role in understanding the
        company's needs and in taking decisions accordingly.
      </p>
      <figure class="paragraph-image my-6 flex flex-col items-center">
        <img loading="lazy" class="rounded-md shadow-md max-w-full" src="https://raw.githubusercontent.com/techneithadmin/assets/main/PowerBIDashboard/main.jpg" alt="Budget Sale Dashboard" role="presentation" />
        <figcaption class="text-sm text-gray-500 mt-2 italic">Make Sales and budget understanding easier.</figcaption>
      </figure>

      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Highlights</h2>
      <ul class="list-none flex flex-col gap-4 my-6 md:pl-4">
        <li>
          <h3 class="text-lg font-semibold text-[#1A3454]">Net Income</h3>
          <p class="text-[#2E475D] leading-relaxed">
            Net income is the amount of accounting profit a company has left
            over after paying off all its expenses.
          </p>
        </li>
        <li>
          <h3 class="text-lg font-semibold text-[#1A3454]">COGS</h3>
          <p class="text-[#2E475D] leading-relaxed">
            Cost of goods sold (COGS) also known as 'Cost of Sales' is the
            cost of acquiring or manufacturing the products that a company
            sells during a period.
          </p>
        </li>
        <li>
          <h3 class="text-lg font-semibold text-[#1A3454]">EBITDA</h3>
          <p class="text-[#2E475D] leading-relaxed">
            EBITDA stands for Earning Before Interest, Tax, Depreciation and
            Amortization. As the name suggests it is a measure of a
            company's overall financial performance and is used as an
            alternative to the net income in some circumstances.
          </p>
        </li>
        <li>
          <h3 class="text-lg font-semibold text-[#1A3454]">Company Slicer</h3>
          <p class="text-[#2E475D] leading-relaxed">
            It will affect the whole dashboard and apply the filter of the
            company as selected. Multiple companies can be selected at a time.
          </p>
        </li>
        <li>
          <h3 class="text-lg font-semibold text-[#1A3454]">Sales Month Slicer</h3>
          <p class="text-[#2E475D] leading-relaxed">
            It will apply a month filter on Total Sales, Top selling
            products, Sales by the Sales representative and Top Selling
            Product Category. Multiple selections are allowed.
          </p>
        </li>
        <li>
          <h3 class="text-lg font-semibold text-[#1A3454]">Budget Month</h3>
          <p class="text-[#2E475D] leading-relaxed">
            It will apply a monthly filter on Net Income, COGS and EBITDA
            and reflect these terms on the basis of the months selected. The
            Budget month is based on the date arrived from the Budget
            module. Multiple selections are allowed.
          </p>
        </li>
        <li>
          <h3 class="text-lg font-semibold text-[#1A3454]">Sales Rep Slicer</h3>
          <p class="text-[#2E475D] leading-relaxed">
            It will affect the Top selling product, Sales by the Sales
            representative and Top Selling Product Category on the basis of
            the representative selected in the slicer. It allows selecting
            multiple representatives at a time.
          </p>
        </li>
      </ul>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Interested in buying one for your Odoo data?
        <a class="text-blue-600 hover:underline font-medium" href="/products/">Shop Here 🛒</a>
      </p>

      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">How to get Odoo data to PowerBI?</h2>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        We provide solutions to connect your Odoo data to Power BI using our
        Power BI Odoo connector which is easy to use. Our Power BI connector
        is the highest selling Power BI connector on the Odoo app store.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Interested? Check our Power BI direct connector on
        <a class="text-blue-600 hover:underline font-medium" href="/products/odoo-power-bi-direct-connector/">our website</a>
      </p>

      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Not what you are looking for?</h2>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Are you looking for a dashboard which is not there in Power BI? Do
        you have a custom need which is not covered by any of the existing
        dashboards? We at
        <a class="text-blue-600 hover:underline font-medium" href="https://techneith.com">Techneith</a> offer custom made
        Power BI dashboards. Our team will take care of your requirement and
        give you what you want.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        You've come to the right place. Our experienced Power BI expert team
        will help you deliver custom business intelligence that has never
        been seen before, contact us at
        <a class="text-blue-600 hover:underline font-medium" href="mailto:info@techneith.com">info@techneith.com</a>
      </p>
    `,
  },
  {
    slug: 'buck-gardner-power-bi-dashboard-case-study',
    title: 'Buck Gardner PowerBI Dashboard Case Study',
    excerpt:
      'See how Buck Gardner transformed their business analytics with custom Power BI dashboards integrated with Odoo.',
    category: 'Case Study',
    date: '2024-04-18',
    image: '/images/blogs/buck-gardner.jpg',
    readTime: '9 min read',
    content: `
      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">The Challenge</h2>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        <em>Buckgardner Inc</em> is having volumes of data sitting in the Odoo ERP and the customer
        is interested in bringing out meaningful insights from the data. They want a Sales
        cum Budget dashboard which can be shared with intended parties across the
        organization with the ability to automatically refresh itself in a periodic manner without
        the need for manual intervention.
      </p>

      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">The Solution</h2>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Our Odoo Power BI direct connector acts as a direct bridge between Odoo and Power BI
        <a class="text-blue-600 hover:underline font-medium" href="/products/odoo-power-bi-direct-connector/">(Link)</a>.
        In our advanced module scheduled refresh has been made possible. To start with, integration of Odoo data and historical data from excel sheets was done using Power BI.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        This dashboard got multiple views, a single-page visualization with multiple charts and graphs and live stats. We used Account.move.line, crossover.budget, crossover.budget.lines, sale.order, sale.order.line &amp; many other major tables that have over 3 million records. This can fetch up to <b>2-3 million</b> records and proceeds with real-time calculations, that also refresh automatically in less than <b>10-15 minutes</b> (Can vary from different to different databases).
      </p>
      <figure class="paragraph-image my-6 flex flex-col items-center">
        <img loading="lazy" class="rounded-md shadow-md max-w-full" src="https://raw.githubusercontent.com/techneithadmin/assets/main/Articles/John_CaseStudy/image5.png" alt="Benchmark Score" role="presentation" />
        <figcaption class="text-sm text-gray-500 mt-2 italic">Performance Benchmark Report</figcaption>
      </figure>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Designed in such a manner that it takes a few seconds to load and milliseconds to respond. Every formula is implemented precisely and efficiently to provide numbers accurately and fast.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        We have implemented a lot of slicers and cards which work universally. Their relationships work flawlessly — for instance, class Income reflects with respect to sale orders and product table.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Multiple views right on the screen like <b>Income, COGS, OPEX, Other I/E, Net Income &amp; EBITDA.</b> The views can be altered according to the months and years. Primarily 4 classes are given to get focused study.
      </p>
      <figure class="paragraph-image my-6 flex flex-col items-center">
        <img loading="lazy" class="rounded-md shadow-md max-w-full" src="https://raw.githubusercontent.com/techneithadmin/assets/main/Articles/John_CaseStudy/image2.png" alt="Classes Slicer" role="presentation" />
        <figcaption class="text-sm text-gray-500 mt-2 italic">Classes Slicer</figcaption>
      </figure>
      <figure class="paragraph-image my-6 flex flex-col items-center">
        <img loading="lazy" class="rounded-md shadow-md max-w-full" src="https://raw.githubusercontent.com/techneithadmin/assets/main/Articles/John_CaseStudy/image1.png" alt="Dashboard Cards" role="presentation" />
        <figcaption class="text-sm text-gray-500 mt-2 italic">Cards</figcaption>
      </figure>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Visual Panel shows both Line or Bar Chart plotted concerning Actual vs Planned and Forecast. You can highlight any node &amp; also reflect it in the data presented below.
      </p>
      <figure class="paragraph-image my-6 flex flex-col items-center">
        <img loading="lazy" class="rounded-md shadow-md max-w-full" src="https://raw.githubusercontent.com/techneithadmin/assets/main/Articles/John_CaseStudy/image3.png" alt="Line Chart" role="presentation" />
        <figcaption class="text-sm text-gray-500 mt-2 italic">Line Chart</figcaption>
      </figure>
      <figure class="paragraph-image my-6 flex flex-col items-center">
        <img loading="lazy" class="rounded-md shadow-md max-w-full" src="https://raw.githubusercontent.com/techneithadmin/assets/main/Articles/John_CaseStudy/image6.png" alt="Bar Chart" role="presentation" />
        <figcaption class="text-sm text-gray-500 mt-2 italic">Bar Chart</figcaption>
      </figure>

      <ul class="list-none flex flex-col gap-4 my-6 md:pl-4">
        <li>
          <h3 class="text-lg font-semibold text-[#1A3454]">COGS:</h3>
          <p class="text-[#2E475D] leading-relaxed">
            Cost of Goods Sold (COGS) also known as "Cost of Sales" is the cost of acquiring or manufacturing the products that a company sells during a period.
          </p>
        </li>
        <li>
          <h3 class="text-lg font-semibold text-[#1A3454]">EBITDA:</h3>
          <p class="text-[#2E475D] leading-relaxed">
            This stands for Earning Before Interest Tax, Depreciation and Amortization. As the name suggests it is a measure of a company's overall financial performance and is used as an alternative to the net income in some circumstances.
          </p>
        </li>
        <li>
          <h3 class="text-lg font-semibold text-[#1A3454]">Net Income:</h3>
          <p class="text-[#2E475D] leading-relaxed">
            Net Income is the amount of Accounting profit a company has left over after paying all its expenses.
          </p>
        </li>
        <li>
          <h3 class="text-lg font-semibold text-[#1A3454]">Opex:</h3>
          <p class="text-[#2E475D] leading-relaxed">
            Any Operating Expenses that are used for running a product or a business are shown in this index. It's a cost of developing or providing non-consumable parts of products or systems.
          </p>
        </li>
        <li>
          <h3 class="text-lg font-semibold text-[#1A3454]">Other I/E:</h3>
          <p class="text-[#2E475D] leading-relaxed">
            It stands for Other Income or Expense, automatically calculated by Odoo for the variable add-ons to the product.
          </p>
        </li>
      </ul>
    `,
  },
  {
    slug: 'odoo-erp-benefits-for-small-business',
    title: 'Odoo ERP Benefits for Small Business',
    excerpt:
      'Why small businesses should consider Odoo as their ERP solution and how it can streamline operations.',
    category: 'Business',
    date: '2024-03-05',
    image: '/images/blogs/odoo-erp-benefits.png',
    readTime: '7 min read',
    content: `
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Odoo, an acronym for On-Demand Open Object is the enterprise resource planning software for
        startups, companies or businesses to manage their complex tasks and to boost their growth. It minimizes the workload
        as business activities like manufacturing, accounting, warehouse management, billing,
        <a class="text-blue-600 hover:underline" href="https://www.investopedia.com/terms/i/inventory-management.asp" target="_blank" rel="noopener noreferrer">inventory management</a>,
        logistics, CRM and e-commerce can be operated in one place.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Odoo ERP system is widely used and it has over 5 million users around the globe. Clearly,
        it is a popular and fastest-growing business management software which has received enormous commendation worldwide.
        Now, here we discuss the advantages and disadvantages of Odoo ERP but before that let's get a closer look into why
        Odoo is so popular!
      </p>

      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Why do businesses choose Odoo ERP?</h2>
      <ul class="list-disc pl-6 flex flex-col gap-2 my-4 text-[#2E475D] leading-relaxed">
        <li>Odoo is a complete package of all business management tools like billing, accounting, inventory management, reporting, manufacturing, CRM, sales management, e-commerce and more.</li>
        <li>User-friendly and range of managing tools help in better business handling.</li>
        <li>Supports integration with other apps and customization for better workflow, thus expanding capabilities.</li>
        <li>Real-time business workflow monitoring and keeping track of recruitment.</li>
        <li>Managing business through Odoo is easy and efficient and can be done from any device whether computer or mobile device.</li>
        <li>All data including personal information are safely stored and managed.</li>
      </ul>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        No doubt, Odoo ERP is the functional, and most effective platform for every kind and size
        of business or industry. Additionally, it highly supports business in terms of productivity and revenue growth.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        However, like any other software, app or platform,
        <a class="text-blue-600 hover:underline" href="https://www.odoo.com/" target="_blank" rel="noopener noreferrer">Odoo</a>
        also comes with various advantages and drawbacks. So, without further delay, let's see what are the
        advantages and disadvantages of Odoo ERP.
      </p>

      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Advantages of Odoo ERP</h2>

      <h3 class="text-xl font-semibold text-[#1A3454] mt-6 mb-1">Easy Integration</h3>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        To make the process less time-consuming and more manageable, all the data from
        manufacturing to delivery and even personal information are stored in a single place. So, this makes data management
        convenient and that's why it is one of the major advantages of Odoo ERP.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Moreover, Odoo's integration with other platforms increases its ability to do more good
        for business. Through integration, all Odoo data can be loaded and analyzed in the chosen platform.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        <strong>Also Read:</strong>
        <a class="text-blue-600 hover:underline" href="/blogs/can-we-add-react-in-odoo">Can we add React in Odoo</a>
      </p>

      <h3 class="text-xl font-semibold text-[#1A3454] mt-6 mb-1">Sales Improvement</h3>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        To improve sales, two things are crucial to remember while running a business — fast and
        better communication between customers and business; and an easy payment process for customers. Luckily, Odoo
        features help in dealing with both and as a result it improves sales and boosts revenue.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Features like Sales, CRM and POS help in generating electronic signatures in documents, upscaling
        revenues and communication. Further,
        <a class="text-blue-600 hover:underline" href="https://en.wikipedia.org/wiki/Customer_relationship_management" target="_blank" rel="noopener noreferrer">Odoo CRM</a>
        manages interactions, analyzes business performance and forecasts sales. POS helps make
        the selling process faster, and the best thing is it can be set up in no time and can be used in person or online.
      </p>

      <h3 class="text-xl font-semibold text-[#1A3454] mt-6 mb-1">Customization</h3>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Flexibility and customization are the unique advantages of Odoo ERP, as compared to other software,
        there are fewer chances of having customizing options. Users can get
        <a class="text-blue-600 hover:underline" href="/odoo-services">Odoo customization</a>
        to keep it according to their business needs and to expand efficiency.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        If you are looking for a company to do your Odoo customization or any other related
        services, then don't hesitate to contact us as we are one of the best Odoo development companies working around the globe.
      </p>

      <h3 class="text-xl font-semibold text-[#1A3454] mt-6 mb-1">Finance Management</h3>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Automation in managing business finances saves time and resources. Odoo's financing tools include a
        <strong>'Smart invoicing and billing solution'</strong> and a <strong>'Smart Reconciliation tool'</strong>.
        These tools help in invoicing, billing, accounting and more to keep track of payments and manage expenses. Also, you can reconcile financial records and look forward
        to growing business productivity.
      </p>

      <h3 class="text-xl font-semibold text-[#1A3454] mt-6 mb-1">Best Cost-Effective Alternative</h3>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        This Python-based open-source ERP solution is not only best for large businesses or companies, but a
        must for small business owners too as it is a cost-effective and
        <a class="text-blue-600 hover:underline" href="https://www.forbes.com/advisor/in/business/software/project-management-software/" target="_blank" rel="noopener noreferrer">best management software</a>.
        After all, it is not affordable to go for expensive software at the start of business.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Odoo software comes with a paid enterprise version with additional features and modules. And, the free
        community edition is the best option for small business owners as it doesn't put a burden on banks.
      </p>

      <h3 class="text-xl font-semibold text-[#1A3454] mt-6 mb-1">Customer Support</h3>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Almost all software or platforms offer customer support but not all respond timely and
        assess the problem. Though Odoo takes care of customers' needs and problems, that is why it comes with various
        online resources to help.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        In case you have a paid version of Odoo, you have more available options to contact for
        support. Services like bug fixing, 24×7 customer support, and personalized chat are some benefits of choosing Odoo.
      </p>

      <h3 class="text-xl font-semibold text-[#1A3454] mt-6 mb-1">Better Analytics and Reporting</h3>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Using Odoo in every area of business makes the reporting task more unified and efficient. It
        produces valuable analytics and maintains reports at any time, therefore providing flexibility. Also, it creates
        custom reports for better analysis for users.
      </p>

      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Disadvantages of Odoo ERP</h2>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        As we decided to discuss both the pros and cons of Odoo, here are some limitations faced
        by users. However, Odoo is still giving competition to other such platforms.
      </p>

      <h3 class="text-xl font-semibold text-[#1A3454] mt-6 mb-1">Complex Implementation</h3>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        The primary disadvantage of Odoo is its complex set-up or implementation, generally for
        first-time users or those who have just started an online business. Many problems are faced like slow installation
        and perplexity during the implementation process.
      </p>

      <h3 class="text-xl font-semibold text-[#1A3454] mt-6 mb-1">Requires Experts to Operate</h3>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Odoo is not as easy to use as it seems, users have complained that it requires experts
        and professionals to maintain it. And, it is obvious that it is not affordable for many and mainly for those who
        have just started a business.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        If users don't handle the Odoo implementation skillfully or give enough time to it, it may lead to
        operation failure. In case you are looking for cost-effective services, Techneith,
        <a class="text-blue-600 hover:underline" href="/">Odoo development company</a>
        is the right choice. We provide services from consultancy to Odoo migration according to the client's requirements.
      </p>

      <h3 class="text-xl font-semibold text-[#1A3454] mt-6 mb-1">Pricing Plans</h3>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Odoo is open source software but when it comes to using more than one module or app of Odoo, it has
        quite a high pricing plan. Many users complain about the cost of the application. However, Odoo provides 15 days of
        free trial.
      </p>

      <h2 class="text-2xl font-bold text-brand-navy mb-2 mt-4">Bottom Line</h2>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        The pros and cons of Odoo software we mentioned above are the reasons that it requires
        some modification but the fact can't be denied that it is among the topmost platforms for every size of
        organization. It is the perfect solution for those who long for easy management and high productivity.
      </p>
      <p class="text-lg text-[#2E475D] leading-relaxed my-4">
        Some advantages and disadvantages of Odoo ERP can vary with time and improvement. Also it is an
        independent view, so keep analyzing what suits you best. For startups, Odoo implementation may be difficult but with
        time it can be their ideal platform. Further, feel free to
        <a class="text-blue-600 hover:underline" href="/contact-us">contact us</a>
        for any consultation regarding Odoo ERP development services.
      </p>
    `,
  },
];

export const TRUSTED_COMPANIES = [
  { name: "Buck Gardner", logo: "/images/client-logos/buck_gardner.jpeg" },
  { name: "Hexabt", logo: "/images/client-logos/hexabt.png" },
  { name: "Brainpack", logo: "/images/client-logos/brainpack.png" },
  { name: "Jesal", logo: "/images/client-logos/jesal.png" },
  { name: "Odoobots", logo: "/images/client-logos/odoobots.png" },
];
