export const SITE_CONFIG = {
  name: 'Techneith',
  tagline: 'Odoo Development Company in Toronto, Canada',
  description:
    'Techneith is the best online platform to get tailor made ERP solutions for your business using Odoo platform. We provide modules with best quality features like PowerBI Direct Connector, Tableau Direct Connector, and custom dashboards.',
  url: 'https://techneith.com',
  email: 'info@techneith.com',
  location: 'Toronto, Canada',
  copyright: '© Copyright 2017-2025, Techneith. All Rights Reserved',
  social: {
    instagram: 'https://www.instagram.com/techneith',
    twitter: 'https://twitter.com/techneith',
    linkedin: 'https://www.linkedin.com/company/techneith/',
    facebook: 'https://www.facebook.com/techneith',
  },
  gtag: 'G-47QLHS22VC',
};

export const NAV_LINKS = [
  {
    label: 'Products',
    href: '/products',
    megamenu: true,
    categories: [
      {
        title: 'Connectors',
        icon: 'plug',
        highlight: true,
        items: [
          { label: 'PowerBI Odoo Direct Connector', href: '/products/odoo-power-bi-direct-connector' },
          { label: 'Tableau Odoo Direct Connector', href: '/products/tableau-direct-connector' },
          { label: 'PowerBI Advanced Odoo Connector', href: '/products/odoo-power-bi-advanced-connector' },
          { label: 'See All Products →', href: '/products', muted: true },
        ],
      },
      {
        title: 'Dashboards',
        icon: 'dashboard',
        items: [
          { label: 'Budget Dashboard', href: '/dashboards/budget-dashboard' },
          { label: 'CRM Dashboard', href: '/dashboards/crm-dashboard' },
          { label: 'Inventory Dashboard', href: '/dashboards/inventory-dashboard' },
          { label: 'See All Dashboards →', href: '/products', muted: true },
        ],
      },
    ],
  },
  { label: 'Odoo Services', href: '/odoo-services' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Contact Us', href: '/contact-us' },
];

export const PRODUCTS = [
  {
    id: 'odoo-power-bi-direct-connector',
    name: 'Odoo Power BI Direct Connector',
    slug: 'odoo-power-bi-direct-connector',
    shortDescription: 'Connects Microsoft Power BI Directly to Odoo',
    description:
      'Have readily available data in Highly Dynamic Dashboards. Connect Odoo with Microsoft Power BI in one click with real-time data refresh capabilities.',
    price: 499,
    priceUnit: '/yearly',
    rating: 4.9,
    ratingCount: 362,
    users: 1129,
    image: '/images/power_bi_connector/biconnectorillustration.jpeg',
    video:'/images/power_bi_connector/powerbinew.mp4',
    validity: 'Lifetime',
    usersLimit: 'Unlimited',
    versions: ['12.0', '13.0', '14.0', '15.0', '16.0', '17.0', '18.0', '19.0'],
    features: [
      'Live Demo - Techneith\'s connector',
      'Realtime Data Refresh',
      'Odoo Expert help within 24 hrs',
      'Direct Connection with Odoo',
      'Flexible Data Table Selection',
      'Secure Odoo Connection',
      'One Click Setup',
    ],
    lastUpdated: '12/2024',
    isBestSeller: true,
  },
  {
    id: 'tableau-direct-connector',
    name: 'Tableau Odoo Direct Connector',
    slug: 'tableau-direct-connector',
    shortDescription: 'Connects Tableau Desktop Directly to Odoo',
    description:
      'Direct connection between Tableau and Odoo ERP for powerful data visualization and business analytics.',
    price: 1440,
    priceUnit: '/yearly',
    rating: 4.8,
    ratingCount: 114,
    users: 312,
    image: '/images/tableauillustrator.jpeg',
    validity: 'Lifetime',
    usersLimit: 'Unlimited',
    versions: ['14.0', '15.0', '16.0', '17.0', '18.0'],
    features: [
      'Direct Connection to Odoo',
      'Real-time Data Sync',
      'Secure Connection',
      'Easy Setup',
    ],
    lastUpdated: '11/2024',
    isBestSeller: false,
  },
  {
    id: 'odoo-power-bi-advanced-connector',
    name: 'PowerBI Advanced Odoo Connector',
    slug: 'odoo-power-bi-advanced-connector',
    shortDescription: 'Advanced features for Power BI with Odoo integration',
    description: 'Advanced Power BI connector with additional features for complex Odoo data models and custom reporting.',
    price: 799,
    priceUnit: '/yearly',
    rating: 4.7,
    ratingCount: 89,
    users: 245,
    image: '/images/advancedconnector.jpeg',
    validity: 'Lifetime',
    usersLimit: 'Unlimited',
    versions: ['15.0', '16.0', '17.0', '18.0', '19.0'],
    features: [
      'Advanced Data Modeling',
      'Custom Query Support',
      'Multi-Company Support',
      'Priority Support',
    ],
    lastUpdated: '12/2024',
    isBestSeller: false,
  },
];

export const SERVICES = [
  {
    title: 'Odoo Implementation',
    description:
      'Implementing Odoo can be tricky for some businesses, especially startups. The solution is correct Odoo installation with proper configuration and setup.',
    icon: 'implementation',
    image: '/images/service/innovation.png',
  },
  {
    title: 'Odoo Consultancy',
    description:
      'Odoo is used by many companies worldwide. For better outcomes, businesses require technical support. The Techneith team is here for your Free Consultation.',
    icon: 'consultancy',
    image: '/images/service/contact1.png',
  },
  {
    title: 'Odoo Integration',
    description:
      'We provide seamless Odoo integration. After integration, you get a suite of all business applications in one place to manage sales, CRM, inventory, and more.',
    icon: 'integration',
    image: '/images/service/contact3.png',
  },
  {
    title: 'Odoo Customization',
    description:
      'To increase Odoo capabilities and make the most out of it, Odoo ERP can be customized as per your business demands with our expert team.',
    icon: 'customization',
    image: '/images/service/paint.png',
  },
  {
    title: 'Odoo Migration',
    description:
      'Our field mapping, data cleansing, and data extraction are done carefully to avoid any data loss, leading to a smooth Odoo migration.',
    icon: 'migration',
    image: '/images/service/migration.png',
  },
  {
    title: 'React Implementation',
    description:
      'We specialize in building modern React-based interfaces integrated with Odoo for powerful, dynamic user experiences.',
    icon: 'react',
    image: '/images/service/react.png',
  },
];

export const MILESTONES = [
  { value: '5+', label: 'Years of Experience' },
  { value: '30+', label: 'Services Provided' },
  { value: '350+', label: 'Products Sold' },
  { value: '450+', label: 'Happy Customers' },
];

export const TESTIMONIALS = [
  {
    quote:
      'I purchased this product 6 months ago. The product works flawlessly. However, I was more impressed with Nikhil and his team. They helped us design PowerBI dashboards that have streamlined our business. They are very talented, knowledgeable, hardworking, and responsive. 10/10 recommend!',
    author: 'John',
    company: 'Buck Gardner',
    logo: '/images/client-logos/buck_gardner.jpeg',
  },
  {
    quote:
      'Techneith team has been outstanding! Their Odoo Power BI connector saved us countless hours. The integration was seamless and the support team was incredibly responsive.',
    author: 'Sarah M.',
    company: 'Enterprise Solutions Inc.',
    logo: '/images/client-logos/enterprise.png',
  },
  {
    quote:
      'We have been using the Power BI connector for over a year now and it has transformed our reporting capabilities. Highly recommended for any Odoo user.',
    author: 'Michael R.',
    company: 'Global Trade Co.',
    logo: '/images/client-logos/global_trade.png',
  },
];

export const BLOGS = [
  {
    slug: 'can-we-add-react-in-odoo',
    title: 'Can we add React in Odoo?',
    excerpt:
      'Learn how to integrate React components within Odoo modules for a modern, dynamic user interface experience.',
    category: 'Development',
    date: '2024-08-15',
    image: '/images/blogs/react-odoo.jpg',
    readTime: '8 min read',
  },
  {
    slug: 'how-to-connect-odoo-with-power-bi',
    title: 'How to connect Odoo with PowerBI?',
    excerpt:
      'A comprehensive guide on connecting your Odoo ERP system with Microsoft Power BI for advanced data analytics.',
    category: 'Tutorial',
    date: '2024-07-20',
    image: '/images/blogs/powerbi-odoo.jpg',
    readTime: '12 min read',
  },
  {
    slug: 'business-intelligence-for-odoo-erp',
    title: 'Business Intelligence for Odoo ERP',
    excerpt:
      'Discover how business intelligence tools can transform your Odoo data into actionable insights for decision making.',
    category: 'Business',
    date: '2024-06-10',
    image: '/images/blogs/bi-odoo.jpg',
    readTime: '10 min read',
  },
  {
    slug: 'power-bi-dashboards-for-odoo-data',
    title: 'PowerBI Dashboards for Odoo Data',
    excerpt:
      'Explore ready-to-use Power BI dashboard templates designed specifically for Odoo ERP data visualization.',
    category: 'Dashboards',
    date: '2024-05-22',
    image: '/images/blogs/dashboards.jpg',
    readTime: '6 min read',
  },
  {
    slug: 'buck-gardner-power-bi-dashboard-case-study',
    title: 'Buck Gardner PowerBI Dashboard Case Study',
    excerpt:
      'See how Buck Gardner transformed their business analytics with custom Power BI dashboards integrated with Odoo.',
    category: 'Case Study',
    date: '2024-04-18',
    image: '/images/blogs/case-study.jpg',
    readTime: '9 min read',
  },
  {
    slug: 'odoo-erp-benefits-for-small-business',
    title: 'Odoo ERP Benefits for Small Business',
    excerpt:
      'Why small businesses should consider Odoo as their ERP solution and how it can streamline operations.',
    category: 'Business',
    date: '2024-03-05',
    image: '/images/blogs/small-business.jpg',
    readTime: '7 min read',
  },
];

export const TRUSTED_COMPANIES = [
  { name: 'Buck Gardner', logo: '/images/client-logos/buck_gardner.jpeg' },
  { name: 'Hexabt', logo: '/images/client-logos/hexabt.png' },
  { name: 'Brainpack', logo: '/images/client-logos/brainpack.png' },
  { name: 'Jesal', logo: '/images/client-logos/jesal.png' },
  { name: 'Odoobots', logo: '/images/client-logos/odoobots.png' },
];
