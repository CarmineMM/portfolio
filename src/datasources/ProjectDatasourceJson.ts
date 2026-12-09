import ProjectContract from '@/contracts/datasources/ProjectContract'
import type { ProjectRecord } from '@/contracts/datasources/ProjectContract'
import technologies from '@/datasources/TechnologiesDatasource'

export default class ProjectDatasourceJson extends ProjectContract {
    async findAll(): Promise<ProjectRecord[]> {
        return Promise.resolve(
            [
                {
                    id: '6',
                    slug: 'captive-portal',
                    group: 'client',
                    name: {
                        es: 'Portal Cautivo WiFi',
                        en: 'WiFi Captive Portal',
                    },
                    description: {
                        es: 'Portal de acceso WiFi construido en <b>CodeIgniter 4</b> con un diferenciador técnico clave: se desarrollaron <b>drivers propios en PHP</b> para la integración con equipos <b>TP-Link Omada</b> y <b>Ubiquiti UniFi</b>, permitiendo autenticar y autorizar clientes directamente en los controladores de red desde la aplicación. Los usuarios acceden al WiFi completando un formulario de registro cuyos datos quedan almacenados, facilitando la gestión de acceso y la captación de información de usuarios en entornos como hoteles, restaurantes o eventos.',
                        en: 'WiFi access portal built on <b>CodeIgniter 4</b> with a key technical differentiator: <b>custom PHP drivers</b> were developed to integrate with <b>TP-Link Omada</b> and <b>Ubiquiti UniFi</b> controllers, enabling the application to directly authenticate and authorize clients on the network hardware. Users gain WiFi access by completing a registration form, capturing their data for access management — ideal for hotels, restaurants, or events.',
                    },
                    url: 'https://github.com/desarrollosDaka/portalcautivo_c4',
                    images: ['/assets/projects/captive-portal/captive-portal-1.png'],
                    technologies: [
                        technologies.php,
                        technologies.codeigniter,
                        technologies.javascript,
                        technologies.alpinejs,
                        technologies.tailwindcss,
                        technologies.sqlServer,
                    ],
                    details: {
                        tagline: {
                            es: 'Acceso WiFi con registro, hablando directo con el hardware de red.',
                            en: 'WiFi access behind a sign-up form, talking straight to the network hardware.',
                        },
                        context: {
                            es: 'Tiendas Daka',
                            en: 'Tiendas Daka',
                        },
                        overview: [
                            {
                                es: 'Un portal cautivo es la pantalla que aparece al conectarte a un WiFi público. Este pide un formulario de registro antes de dar acceso, guarda los datos del visitante y luego <b>autoriza al dispositivo directamente en el controlador de red</b>.',
                                en: 'A captive portal is the page you see when you join a public WiFi network. This one asks for a short sign-up form before granting access, stores the visitor data and then <b>authorizes the device directly on the network controller</b>.',
                            },
                            {
                                es: 'Pensado para hoteles, restaurantes, tiendas o eventos que quieren ofrecer WiFi y, a la vez, captar información de sus visitantes.',
                                en: 'Built for hotels, restaurants, stores or events that want to offer WiFi and capture visitor information at the same time.',
                            },
                        ],
                        features: [
                            {
                                es: 'Formulario de registro antes de conceder el acceso a internet.',
                                en: 'Sign-up form before internet access is granted.',
                            },
                            {
                                es: 'Autorización del cliente en <b>TP-Link Omada</b> y <b>Ubiquiti UniFi</b> desde la propia aplicación.',
                                en: 'Client authorization on <b>TP-Link Omada</b> and <b>Ubiquiti UniFi</b> from the application itself.',
                            },
                            {
                                es: 'Registro de los datos de cada visitante para gestionar el acceso y para marketing.',
                                en: 'Visitor data is stored for access management and marketing.',
                            },
                        ],
                        build: [
                            {
                                es: '<b>CodeIgniter 4</b> en el servidor, con <b>SQL Server</b> como base de datos.',
                                en: '<b>CodeIgniter 4</b> on the server, with <b>SQL Server</b> as the database.',
                            },
                            {
                                es: '<b>Drivers propios en PHP</b>, uno por fabricante, detrás de una misma interfaz: la aplicación no sabe qué controlador hay detrás.',
                                en: '<b>Custom PHP drivers</b>, one per vendor, behind a single interface: the application does not care which controller is behind it.',
                            },
                            {
                                es: 'Interfaz ligera con <b>Alpine.js</b> y <b>Tailwind CSS</b>, pensada para cargar rápido en el móvil.',
                                en: 'Lightweight UI with <b>Alpine.js</b> and <b>Tailwind CSS</b>, made to load fast on phones.',
                            },
                        ],
                        highlights: [
                            {
                                value: '2',
                                label: { es: 'fabricantes de red', en: 'network vendors' },
                            },
                            {
                                value: 'PHP',
                                label: { es: 'drivers propios', en: 'custom drivers' },
                            },
                        ],
                        captions: [
                            {
                                es: 'Formulario de registro del portal cautivo',
                                en: 'Captive portal sign-up form',
                            },
                        ],
                    },
                },
                {
                    id: '5',
                    slug: 'smartquote',
                    group: 'client',
                    name: {
                        es: 'SmartQuote — Sistema de Cotizaciones',
                        en: 'SmartQuote — Quotation System',
                    },
                    description: {
                        es: 'Sistema de gestión de cotizaciones y pedidos construido con <b>FilamentPHP</b>, con sincronización bidireccional con <b>SAP</b> y <b>Mele</b> mediante jobs de <b>Laravel</b>. Los productos, listas de precios y disponibilidad se sincronizan automáticamente desde SAP al sistema. Los vendedores crean cotizaciones desde tablet, las envían por correo al cliente y gestionan el estado (Borrador → Enviado → Procesado). Al procesar, la cotización se convierte en pedido, se sincroniza de vuelta a SAP y descuenta el inventario en Mele. Incluye descarga de cotizaciones y pedidos en <b>PDF</b> y dashboard con métricas de productos más solicitados e historial de cotizaciones.',
                        en: 'Quotation and order management system built with <b>FilamentPHP</b>, with two-way synchronization with <b>SAP</b> and <b>Mele</b> via <b>Laravel</b> jobs. Products, price lists and availability are automatically synced from SAP into the system. Sales reps create quotes from a tablet, send them by email to the client, and manage the status flow (Draft → Sent → Processed). On processing, the quote becomes an order, syncs back to SAP, and decrements inventory in Mele. Includes <b>PDF</b> export for quotes and orders, plus a dashboard with top product metrics and quote history.',
                    },
                    url: 'https://github.com/CarmineMM',
                    images: [
                        '/assets/projects/smart-quote/smartquote-1.png',
                        '/assets/projects/smart-quote/smartquote-2.png',
                        '/assets/projects/smart-quote/smartquote-3.png',
                        '/assets/projects/smart-quote/smartquote-4.png',
                    ],
                    technologies: [
                        technologies.laravel,
                        technologies.livewire,
                        technologies.filamentphp,
                        technologies.alpinejs,
                        technologies.javascript,
                        technologies.sqlServer,
                        technologies.postgreSQL,
                        technologies.sap,
                    ],
                    details: {
                        tagline: {
                            es: 'Cotizaciones desde la tablet, sincronizadas en los dos sentidos con SAP.',
                            en: 'Quotes from a tablet, synced both ways with SAP.',
                        },
                        context: {
                            es: 'Sistema interno de ventas',
                            en: 'Internal sales system',
                        },
                        overview: [
                            {
                                es: 'Los vendedores necesitaban cotizar en la calle con precios y existencias reales. SmartQuote trae el catálogo, las listas de precio y la disponibilidad desde <b>SAP</b>, y devuelve a SAP los pedidos cerrados.',
                                en: 'Sales reps needed to quote on the road with real prices and stock. SmartQuote pulls the catalog, price lists and availability from <b>SAP</b>, and pushes closed orders back to SAP.',
                            },
                            {
                                es: 'Cada cotización sigue un flujo simple (<b>Borrador → Enviado → Procesado</b>). Al procesarla se convierte en pedido y descuenta el inventario en <b>Mele</b>.',
                                en: 'Every quote follows a simple flow (<b>Draft → Sent → Processed</b>). When processed it becomes an order and decrements inventory in <b>Mele</b>.',
                            },
                        ],
                        features: [
                            {
                                es: 'Creación de cotizaciones desde tablet y envío por correo al cliente.',
                                en: 'Quotes created on a tablet and emailed to the client.',
                            },
                            {
                                es: 'Conversión de cotización a pedido con un clic.',
                                en: 'One-click conversion from quote to order.',
                            },
                            {
                                es: 'Descarga de cotizaciones y pedidos en <b>PDF</b>.',
                                en: '<b>PDF</b> export for quotes and orders.',
                            },
                            {
                                es: 'Dashboard con los productos más pedidos y el historial de cotizaciones.',
                                en: 'Dashboard with top requested products and quote history.',
                            },
                        ],
                        build: [
                            {
                                es: 'Panel construido con <b>FilamentPHP</b> sobre <b>Laravel</b> y <b>Livewire</b>.',
                                en: 'Panel built with <b>FilamentPHP</b> on top of <b>Laravel</b> and <b>Livewire</b>.',
                            },
                            {
                                es: 'Sincronización con <b>SAP</b> y <b>Mele</b> mediante <b>jobs en cola</b> de Laravel, para que la interfaz nunca espere a un sistema externo.',
                                en: 'Sync with <b>SAP</b> and <b>Mele</b> through Laravel <b>queued jobs</b>, so the UI never waits on an external system.',
                            },
                            {
                                es: 'Datos en <b>SQL Server</b> (origen) y <b>PostgreSQL</b> (aplicación).',
                                en: 'Data in <b>SQL Server</b> (source) and <b>PostgreSQL</b> (application).',
                            },
                        ],
                        highlights: [
                            {
                                value: '2',
                                label: { es: 'sistemas integrados', en: 'systems integrated' },
                            },
                            {
                                value: '3',
                                label: { es: 'estados por cotización', en: 'quote states' },
                            },
                        ],
                        captions: [
                            { es: 'Dashboard de cotizaciones', en: 'Quotes dashboard' },
                            { es: 'Listado de cotizaciones', en: 'Quote list' },
                            { es: 'Detalle de una cotización', en: 'Quote detail' },
                            { es: 'Pedido generado', en: 'Generated order' },
                        ],
                    },
                },
                {
                    id: '4',
                    slug: 'actualiza-y-gana',
                    group: 'client',
                    name: {
                        es: 'Actualiza y Gana — Tiendas Daka',
                        en: 'Actualiza y Gana — Tiendas Daka',
                    },
                    description: {
                        es: 'Campaña interactiva de <b>Tiendas Daka</b> para actualización de datos de clientes con premio de <b>5.000 USD</b>. El formulario alcanzó más de <b>300.000 registros</b> con picos de tráfico de <b>2.000 envíos por minuto</b> durante las horas de mayor publicidad. Desarrollado con <b>Laravel</b> y <b>Livewire</b> para manejar la carga en tiempo real sin degradación del servicio, con panel de administración en <b>FilamentPHP</b> para gestión de participantes y validaciones, y <b>Alpine.js</b> para la experiencia interactiva del formulario.',
                        en: 'Interactive campaign by <b>Tiendas Daka</b> for customer data updates with a <b>$5,000 USD</b> prize. The form reached over <b>300,000 registrations</b> with traffic peaks of <b>2,000 submissions per minute</b> during peak advertising hours. Built with <b>Laravel</b> and <b>Livewire</b> to handle real-time load without service degradation, with a <b>FilamentPHP</b> admin panel for participant management and validations, and <b>Alpine.js</b> for the interactive form experience.',
                    },
                    url: 'https://tiendasdaka.com',
                    images: ['/assets/projects/daka/actualiza-gana.mp4'],
                    technologies: [
                        technologies.laravel,
                        technologies.livewire,
                        technologies.filamentphp,
                        technologies.alpinejs,
                        technologies.javascript,
                        technologies.postgreSQL,
                    ],
                    details: {
                        tagline: {
                            es: 'Una campaña que aguantó 2.000 registros por minuto sin caerse.',
                            en: 'A campaign that took 2,000 sign-ups per minute without going down.',
                        },
                        context: {
                            es: 'Tiendas Daka',
                            en: 'Tiendas Daka',
                        },
                        period: '2024 — 2025',
                        overview: [
                            {
                                es: 'Tiendas Daka lanzó una campaña para que sus clientes actualizaran sus datos a cambio de participar por un premio de <b>5.000 USD</b>. La campaña se anunciaba en medios, así que el tráfico llegaba en picos muy bruscos.',
                                en: 'Tiendas Daka ran a campaign asking customers to update their data for a chance to win <b>$5,000 USD</b>. It was advertised on mass media, so traffic arrived in very sharp spikes.',
                            },
                            {
                                es: 'El formulario superó los <b>300.000 registros</b>, con picos de <b>2.000 envíos por minuto</b> en las horas de más publicidad, sin degradar el servicio.',
                                en: 'The form passed <b>300,000 registrations</b>, with peaks of <b>2,000 submissions per minute</b> during prime advertising hours, without service degradation.',
                            },
                        ],
                        features: [
                            {
                                es: 'Formulario interactivo por pasos, con validaciones en tiempo real.',
                                en: 'Interactive step-by-step form with real-time validation.',
                            },
                            {
                                es: 'Panel de administración para gestionar participantes y validar registros.',
                                en: 'Admin panel to manage participants and validate entries.',
                            },
                        ],
                        build: [
                            {
                                es: '<b>Laravel</b> y <b>Livewire</b> para el formulario, con <b>Alpine.js</b> para la interacción del lado del cliente.',
                                en: '<b>Laravel</b> and <b>Livewire</b> for the form, with <b>Alpine.js</b> for client-side interaction.',
                            },
                            {
                                es: 'Panel de administración en <b>FilamentPHP</b> sobre <b>PostgreSQL</b>.',
                                en: '<b>FilamentPHP</b> admin panel on <b>PostgreSQL</b>.',
                            },
                        ],
                        highlights: [
                            { value: '300k+', label: { es: 'registros', en: 'sign-ups' } },
                            {
                                value: '2.000/min',
                                label: { es: 'envíos en pico', en: 'peak submissions' },
                            },
                            { value: '$5.000', label: { es: 'en premios', en: 'prize' } },
                        ],
                        captions: [
                            {
                                es: 'Recorrido por el formulario de la campaña',
                                en: 'Walkthrough of the campaign form',
                            },
                        ],
                    },
                },
                {
                    id: '3',
                    slug: 'posmit',
                    group: 'client',
                    name: {
                        es: 'Posmit — ERP & Punto de Venta Offline-First',
                        en: 'Posmit — Offline-First ERP & Point of Sale',
                    },
                    description: {
                        es: '<b>Posmit</b> es un sistema <b>ERP con punto de venta</b> diseñado para PYMES, con una característica diferenciadora clave: funciona <b>sin internet</b>. La app sincroniza datos con el servidor cuando hay conexión disponible, pero continúa operando completamente con datos locales si la red falla — ideal para comercios en zonas con conectividad inestable. El sistema evolucionó de un simple POS a un ERP completo con integración a <b>Odoo</b>. Desarrollado como aplicación móvil en <b>React Native</b> y plataforma web en <b>React</b>, con backend en <b>Node.js</b>.',
                        en: '<b>Posmit</b> is an <b>ERP with point of sale</b> designed for SMEs, with one key differentiator: it works <b>offline</b>. The app syncs data with the server when a connection is available, but continues operating entirely on local data if the network fails — ideal for businesses in areas with unstable connectivity. The system evolved from a simple POS into a full ERP with <b>Odoo</b> integration. Built as a mobile app in <b>React Native</b> and a web platform in <b>React</b>, with a <b>Node.js</b> backend.',
                    },
                    url: 'https://posmit.app/',
                    images: ['/assets/projects/posmit/1.png', '/assets/projects/posmit/2.png'],
                    technologies: [
                        technologies.javascript,
                        technologies.typescript,
                        technologies.react,
                        technologies.reactNative,
                        technologies.nodejs,
                        technologies.express,
                        technologies.sqlite,
                        technologies.postgreSQL,
                        technologies.odoo,
                    ],
                    details: {
                        tagline: {
                            es: 'Un punto de venta que sigue vendiendo cuando se cae internet.',
                            en: 'A point of sale that keeps selling when the internet goes down.',
                        },
                        context: {
                            es: '3MIT.dev',
                            en: '3MIT.dev',
                        },
                        period: '2022 — 2024',
                        overview: [
                            {
                                es: 'Posmit nació como un punto de venta para PYMES y creció hasta convertirse en un <b>ERP</b> completo con integración a <b>Odoo</b>.',
                                en: 'Posmit started as a point of sale for SMEs and grew into a full <b>ERP</b> with <b>Odoo</b> integration.',
                            },
                            {
                                es: 'Su diferencia es ser <b>offline-first</b>: la app trabaja con datos locales y sincroniza con el servidor cuando hay conexión, algo clave para comercios en zonas con conectividad inestable.',
                                en: 'What sets it apart is being <b>offline-first</b>: the app works on local data and syncs with the server when a connection is available, which is key for shops in areas with unstable connectivity.',
                            },
                        ],
                        features: [
                            {
                                es: 'Ventas, inventario y caja que funcionan sin conexión.',
                                en: 'Sales, inventory and cash register that work offline.',
                            },
                            {
                                es: 'Sincronización con el servidor en cuanto vuelve la red.',
                                en: 'Sync with the server as soon as the network is back.',
                            },
                            {
                                es: 'Integración con <b>Odoo</b> para los procesos de ERP.',
                                en: '<b>Odoo</b> integration for ERP processes.',
                            },
                        ],
                        build: [
                            {
                                es: 'App móvil en <b>React Native</b> con <b>SQLite</b> como base de datos local.',
                                en: 'Mobile app in <b>React Native</b> with <b>SQLite</b> as the local database.',
                            },
                            {
                                es: 'Plataforma web en <b>React</b> y backend en <b>Node.js</b> + <b>Express</b> sobre <b>PostgreSQL</b>.',
                                en: 'Web platform in <b>React</b> and a <b>Node.js</b> + <b>Express</b> backend on <b>PostgreSQL</b>.',
                            },
                            {
                                es: 'Trabajé en el frontend, la app móvil y el backend.',
                                en: 'I worked across the frontend, the mobile app and the backend.',
                            },
                        ],
                        highlights: [
                            {
                                value: 'Offline-first',
                                label: { es: 'vende sin internet', en: 'sells without internet' },
                            },
                            {
                                value: '3',
                                label: {
                                    es: 'plataformas: móvil, web y API',
                                    en: 'platforms: mobile, web, API',
                                },
                            },
                        ],
                        captions: [
                            { es: 'Punto de venta de Posmit', en: 'Posmit point of sale' },
                            { es: 'Panel web de Posmit', en: 'Posmit web dashboard' },
                        ],
                    },
                },
                {
                    id: '2',
                    slug: 'daka-ecommerce',
                    group: 'client',
                    name: {
                        es: 'Tiendas Daka E-Commerce',
                        en: 'Tiendas Daka E-Commerce',
                    },
                    description: {
                        es: 'E-commerce de <b>Tiendas Daka</b>, una de las cadenas de retail más grandes de Venezuela con más de <b>2 millones de clientes</b>. El sistema fue construido sobre <b>MedusaJS</b> con módulos personalizados para las necesidades específicas del negocio, microservicios en <b>NestJS</b> y sincronizadores estilo <b>ETL</b> para mantener catálogo, precios e inventario sincronizados en tiempo real desde los sistemas legacy. El frontend fue desarrollado con <b>React</b> y <b>Next.js</b> con SSR y optimización SEO.',
                        en: "E-commerce platform for <b>Tiendas Daka</b>, one of Venezuela's largest retail chains with over <b>2 million customers</b>. The system was built on top of <b>MedusaJS</b> with custom modules for specific business needs, microservices in <b>NestJS</b>, and <b>ETL-style synchronizers</b> to keep catalog, pricing and inventory in sync from legacy systems in real time. The frontend was built with <b>React</b> and <b>Next.js</b> with SSR and SEO optimization.",
                    },
                    url: 'https://tiendasdaka.com',
                    images: [
                        '/assets/projects/daka/daka-1.png',
                        '/assets/projects/daka/daka-2.png',
                        '/assets/projects/daka/daka-3.png',
                    ],
                    technologies: [
                        technologies.typescript,
                        technologies.react,
                        technologies.nextjs,
                        technologies.nestjs,
                        technologies.medusaJS,
                        technologies.postgreSQL,
                    ],
                    details: {
                        tagline: {
                            es: 'La tienda online de una cadena con más de 2 millones de clientes.',
                            en: 'The online store of a retail chain with over 2 million customers.',
                        },
                        context: {
                            es: 'Tiendas Daka · Líder de desarrollo',
                            en: 'Tiendas Daka · Development lead',
                        },
                        period: '2024 — 2025',
                        overview: [
                            {
                                es: '<b>Lideré el desarrollo</b> del e-commerce de Tiendas Daka, una de las cadenas de retail más grandes de Venezuela.',
                                en: '<b>I led the development</b> of the e-commerce platform for Tiendas Daka, one of the largest retail chains in Venezuela.',
                            },
                            {
                                es: 'El reto principal era que catálogo, precios e inventario vivían en sistemas legacy y debían verse <b>en tiempo real</b> en la tienda online.',
                                en: 'The main challenge was that catalog, pricing and inventory lived in legacy systems and had to show up <b>in real time</b> in the online store.',
                            },
                        ],
                        features: [
                            {
                                es: 'Catálogo, precios e inventario sincronizados con los sistemas de la empresa.',
                                en: 'Catalog, prices and inventory synced with the company systems.',
                            },
                            {
                                es: 'Frontend con <b>SSR</b> y optimización <b>SEO</b>.',
                                en: 'Frontend with <b>SSR</b> and <b>SEO</b> optimization.',
                            },
                            {
                                es: 'Módulos de comercio personalizados para las reglas del negocio.',
                                en: 'Custom commerce modules for the business rules.',
                            },
                        ],
                        build: [
                            {
                                es: 'Motor de comercio <b>MedusaJS</b> extendido con módulos propios.',
                                en: '<b>MedusaJS</b> commerce engine extended with custom modules.',
                            },
                            {
                                es: 'Microservicios en <b>NestJS</b> y sincronizadores estilo <b>ETL</b> desde los sistemas legacy.',
                                en: '<b>NestJS</b> microservices and <b>ETL-style</b> synchronizers from the legacy systems.',
                            },
                            {
                                es: 'Tienda en <b>React</b> + <b>Next.js</b> sobre <b>PostgreSQL</b>.',
                                en: 'Storefront in <b>React</b> + <b>Next.js</b> on <b>PostgreSQL</b>.',
                            },
                        ],
                        highlights: [
                            { value: '2M+', label: { es: 'clientes', en: 'customers' } },
                            {
                                value: 'ETL',
                                label: {
                                    es: 'sincronización en tiempo real',
                                    en: 'real-time sync',
                                },
                            },
                        ],
                        captions: [
                            { es: 'Página de inicio de la tienda', en: 'Store home page' },
                            { es: 'Listado de productos', en: 'Product listing' },
                            { es: 'Detalle de producto', en: 'Product detail' },
                        ],
                    },
                },
                {
                    id: '1',
                    slug: 'rigels',
                    group: 'own',
                    name: {
                        es: 'Rigels.io',
                        en: 'Rigels.io',
                    },
                    description: {
                        es: '<b>Rigels.io</b> es un servicio de hosting web de precio fijo sin sorpresas, construido sobre infraestructura <b>Hetzner</b> con almacenamiento <b>NVMe</b>, SSL automático, correo corporativo, backups diarios y soporte PHP 5.6–8.5. Toda la plataforma — panel de clientes, administración y facturación — fue desarrollada de cero con <b>Laravel</b>, <b>Livewire</b> y <b>FilamentPHP</b>, con pagos integrados vía <b>Stripe</b>. Diseñado para creadores y pequeñas empresas que necesitan hosting confiable con atención directa.',
                        en: '<b>Rigels.io</b> is a fixed-price web hosting service with no hidden fees, built on <b>Hetzner</b> infrastructure with <b>NVMe</b> storage, automatic SSL, corporate email, daily backups and PHP 5.6–8.5 support. The entire platform — client dashboard, administration and billing — was built from scratch using <b>Laravel</b>, <b>Livewire</b> and <b>FilamentPHP</b>, with <b>Stripe</b> payments integrated. Designed for creators and small businesses that need reliable hosting with direct, personal support.',
                    },
                    url: 'https://rigels.io',
                    images: [
                        '/assets/projects/rigels/rigels-1.webp',
                        '/assets/projects/rigels/rigels-2.webp',
                        '/assets/projects/rigels/rigels-3.webp',
                        '/assets/projects/rigels/rigels-4.webp',
                        '/assets/projects/rigels/rigels-5.webp',
                    ],
                    technologies: [
                        technologies.php,
                        technologies.laravel,
                        technologies.livewire,
                        technologies.filamentphp,
                        technologies.alpinejs,
                        technologies.tailwindcss,
                        technologies.postgreSQL,
                        technologies.redis,
                        technologies.stripe,
                        technologies.hetzner,
                        technologies.hestiacp,
                        technologies.pest,
                        technologies.docker,
                    ],
                    details: {
                        tagline: {
                            es: 'Una plataforma que vende, crea y opera hosting y VPS sin intervención manual.',
                            en: 'A platform that sells, provisions and runs hosting and VPS with no manual work.',
                        },
                        context: {
                            es: 'Producto propio · Hosting',
                            en: 'Own product · Hosting',
                        },
                        period: '2026',
                        status: { es: 'En producción', en: 'In production' },
                        overview: [
                            {
                                es: 'Rigels es mi negocio de hosting. La versión 2 automatiza todo el ciclo: el cliente compra, paga y en minutos tiene su servicio funcionando, sin que yo toque un servidor.',
                                en: 'Rigels is my hosting business. Version 2 automates the whole lifecycle: the customer buys, pays and gets a working service within minutes, without me touching a server.',
                            },
                            {
                                es: 'Vende tres productos con dos modelos de cobro distintos: <b>Hosting web</b> y <b>correo corporativo</b> por periodos fijos (1, 3 o 12 meses), y <b>VPS por horas</b> contra un saldo prepago.',
                                en: 'It sells three products with two different billing models: <b>web hosting</b> and <b>corporate email</b> for fixed periods (1, 3 or 12 months), and <b>hourly VPS</b> billed against a prepaid balance.',
                            },
                        ],
                        features: [
                            {
                                es: 'Área de cliente: compra, renovación, upgrade, facturas en PDF, saldo prepago y tickets de soporte.',
                                en: 'Client area: purchase, renewal, upgrades, PDF invoices, prepaid balance and support tickets.',
                            },
                            {
                                es: 'VPS en <b>Hetzner Cloud</b> por horas: creación, encendido, reconstrucción y escalado desde el panel.',
                                en: 'Hourly VPS on <b>Hetzner Cloud</b>: create, power, rebuild and scale from the dashboard.',
                            },
                            {
                                es: '<b>Panel de hosting propio</b> (dominios, bases de datos, backups y cron) que reemplaza la interfaz de HestiaCP.',
                                en: '<b>Own hosting panel</b> (domains, databases, backups and cron) that replaces the HestiaCP interface.',
                            },
                            {
                                es: 'Soporte con <b>IA</b>: sugiere respuestas a partir de la base de conocimiento y una persona las revisa.',
                                en: '<b>AI</b>-assisted support: it drafts replies from the knowledge base and a human reviews them.',
                            },
                            {
                                es: 'Centro de ayuda público con capturas generadas automáticamente por los tests.',
                                en: 'Public help center with screenshots generated automatically by the test suite.',
                            },
                            {
                                es: 'Administración en <b>Filament</b>: pedidos, suscripciones, servidores, planes, cupones y reportes de fallos.',
                                en: '<b>Filament</b> admin: orders, subscriptions, servers, plans, coupons and failure reports.',
                            },
                        ],
                        build: [
                            {
                                es: '<b>Laravel 13</b>, <b>Livewire 4</b> y <b>Filament 5</b> sobre <b>PostgreSQL 18</b> y <b>Redis</b>.',
                                en: '<b>Laravel 13</b>, <b>Livewire 4</b> and <b>Filament 5</b> on <b>PostgreSQL 18</b> and <b>Redis</b>.',
                            },
                            {
                                es: '<b>Cobro y aprovisionamiento desacoplados</b>: Stripe y PayPal nunca llaman a Hetzner ni a HestiaCP; se comunican por pedidos, suscripciones y jobs.',
                                en: '<b>Billing and provisioning are decoupled</b>: Stripe and PayPal never call Hetzner or HestiaCP; they talk through orders, subscriptions and jobs.',
                            },
                            {
                                es: 'Más de <b>120 jobs idempotentes</b> en cadenas y lotes, con reportes de fallos y logs sin secretos.',
                                en: 'More than <b>120 idempotent jobs</b> in chains and batches, with failure reports and secret-free logs.',
                            },
                            {
                                es: 'Un servicio por proveedor: HestiaCP solo por su API HTTP (nunca SSH) y Hetzner valida la arquitectura antes de crear un servidor.',
                                en: 'One service per provider: HestiaCP only through its HTTP API (never SSH), and Hetzner validates the CPU architecture before creating a server.',
                            },
                            {
                                es: 'Despliegue con <b>Docker</b>: una imagen y un rol por contenedor (web en FrankenPHP, workers y scheduler) más un paso de release.',
                                en: '<b>Docker</b> deploy: one image and one role per container (web on FrankenPHP, workers and scheduler) plus a release step.',
                            },
                            {
                                es: '28 <b>ADRs</b>, unas 50 specs y patrones documentados; tests con <b>Pest</b>, incluidos tests de navegador.',
                                en: '28 <b>ADRs</b>, around 50 specs and documented patterns; tests with <b>Pest</b>, including browser tests.',
                            },
                        ],
                        highlights: [
                            { value: '2.400+', label: { es: 'tests', en: 'tests' } },
                            { value: '120+', label: { es: 'jobs en cola', en: 'queued jobs' } },
                            { value: '28', label: { es: 'ADRs', en: 'ADRs' } },
                            { value: '390+', label: { es: 'commits', en: 'commits' } },
                        ],
                        captions: [
                            { es: 'Landing de Rigels', en: 'Rigels landing page' },
                            { es: 'Landing de los VPS', en: 'VPS landing page' },
                            {
                                es: 'Área de cliente: planes de hosting',
                                en: 'Client area: hosting plans',
                            },
                            { es: 'Creación de un VPS por horas', en: 'Creating an hourly VPS' },
                            {
                                es: 'Checkout con saldo prepago y cupones',
                                en: 'Checkout with prepaid balance and coupons',
                            },
                        ],
                    },
                },
                {
                    id: '7',
                    slug: 'ace-circulars',
                    group: 'client',
                    name: {
                        es: 'ACE Circulars — Sitio Web Corporativo',
                        en: 'ACE Circulars — Corporate Website',
                    },
                    description: {
                        es: 'Sitio web corporativo para <b>AdCarriers Enterprises</b>, empresa de distribución de marketing directo puerta a puerta en NYC, NJ y CT. Desarrollado con arquitectura <b>Headless CMS</b> usando <b>WordPress</b> como backend de contenido y <b>Next.js</b> con <b>React</b> en el frontend, con animaciones GSAP para una experiencia visual de alto impacto. El proyecto incluyó migración de datos desde el sitio anterior y un sistema de gestión de contenido completamente personalizado para el equipo editorial del cliente.',
                        en: "Corporate website for <b>AdCarriers Enterprises</b>, a door-to-door direct marketing distribution company operating across NYC, NJ and CT. Built with a <b>Headless CMS</b> architecture using <b>WordPress</b> as the content backend and <b>Next.js</b> with <b>React</b> on the frontend, with GSAP animations for a high-impact visual experience. The project included data migration from the previous site and a fully customized content management system for the client's editorial team.",
                    },
                    url: 'https://acecirculars.com',
                    images: [
                        '/assets/projects/ace/ace-1.png',
                        '/assets/projects/ace/ace-2.png',
                        '/assets/projects/ace/ace-3.png',
                    ],
                    technologies: [
                        technologies.nextjs,
                        technologies.react,
                        technologies.typescript,
                        technologies.wordpress,
                        technologies.tailwindcss,
                    ],
                    details: {
                        tagline: {
                            es: 'Un sitio corporativo headless con WordPress detrás y Next.js delante.',
                            en: 'A headless corporate site with WordPress behind and Next.js in front.',
                        },
                        context: {
                            es: 'Proyecto para cliente · EE. UU.',
                            en: 'Client project · USA',
                        },
                        overview: [
                            {
                                es: '<b>AdCarriers Enterprises</b> distribuye marketing directo puerta a puerta en Nueva York, Nueva Jersey y Connecticut, y necesitaba un sitio a la altura de su marca.',
                                en: '<b>AdCarriers Enterprises</b> distributes door-to-door direct marketing across New York, New Jersey and Connecticut, and needed a website that matched its brand.',
                            },
                            {
                                es: 'El equipo editorial sigue usando <b>WordPress</b>, pero el sitio público es una aplicación <b>Next.js</b> rápida y con animaciones de alto impacto.',
                                en: 'The editorial team keeps using <b>WordPress</b>, while the public site is a fast <b>Next.js</b> app with high-impact animations.',
                            },
                        ],
                        features: [
                            {
                                es: 'CMS personalizado para el equipo editorial del cliente.',
                                en: 'Custom CMS for the client editorial team.',
                            },
                            {
                                es: 'Animaciones con <b>GSAP</b>.',
                                en: '<b>GSAP</b> animations.',
                            },
                            {
                                es: 'Migración de contenidos desde el sitio anterior.',
                                en: 'Content migration from the previous site.',
                            },
                        ],
                        build: [
                            {
                                es: 'Arquitectura <b>headless</b>: WordPress como backend de contenido.',
                                en: '<b>Headless</b> architecture: WordPress as the content backend.',
                            },
                            {
                                es: 'Frontend en <b>Next.js</b>, <b>React</b>, <b>TypeScript</b> y <b>Tailwind CSS</b>.',
                                en: 'Frontend in <b>Next.js</b>, <b>React</b>, <b>TypeScript</b> and <b>Tailwind CSS</b>.',
                            },
                        ],
                        highlights: [
                            { value: '3', label: { es: 'estados de EE. UU.', en: 'US states' } },
                            { value: 'Headless', label: { es: 'CMS', en: 'CMS' } },
                        ],
                        captions: [
                            { es: 'Portada del sitio', en: 'Home page' },
                            { es: 'Sección de servicios', en: 'Services section' },
                            { es: 'Página interna', en: 'Inner page' },
                        ],
                    },
                },
                {
                    id: '9',
                    slug: 'rebrote',
                    group: 'own',
                    showOnHome: false,
                    name: {
                        es: 'Rebrote',
                        en: 'Rebrote',
                    },
                    description: {
                        es: 'Juego de defensa por carriles para el navegador: plantas contra virus informáticos históricos. Hecho con <b>Phaser 4</b>, <b>React 19</b> y <b>TypeScript</b>, con todo el arte dibujado por código.',
                        en: 'Lane-defense browser game: plants against historic computer viruses. Built with <b>Phaser 4</b>, <b>React 19</b> and <b>TypeScript</b>, with all the art drawn in code.',
                    },
                    url: '',
                    images: [
                        '/assets/projects/rebrote/rebrote-1.webp',
                        '/assets/projects/rebrote/rebrote-2.webp',
                        '/assets/projects/rebrote/rebrote-3.webp',
                        '/assets/projects/rebrote/rebrote-4.webp',
                    ],
                    technologies: [
                        technologies.typescript,
                        technologies.phaser,
                        technologies.react,
                        technologies.vite,
                        technologies.vitest,
                    ],
                    details: {
                        tagline: {
                            es: 'Plantas contra virus informáticos históricos, sin una sola imagen: todo el arte se dibuja con código.',
                            en: 'Plants against historic computer viruses, without a single image file: all the art is drawn in code.',
                        },
                        context: {
                            es: 'Producto propio · Videojuego',
                            en: 'Own product · Video game',
                        },
                        period: '2026',
                        status: { es: 'Beta', en: 'Beta' },
                        overview: [
                            {
                                es: 'Una IA descontrolada ha sacado al mundo real a los virus informáticos más famosos de la historia, y solo la naturaleza puede detenerlos. <b>Rebrote</b> es un juego de defensa por carriles para el navegador: los gusanos avanzan por cinco carriles y tú siembras plantas para frenarlos.',
                                en: 'A rogue AI has brought history’s most famous computer viruses into the real world, and only nature can stop them. <b>Rebrote</b> is a lane-defense browser game: worms crawl down five lanes and you plant to stop them.',
                            },
                            {
                                es: 'Cada brote termina con un jefe inspirado en un virus real (<b>Creeper</b>, <b>Elk Cloner</b>, <b>Brain</b> y <b>Morris</b>), con su propia historia en viñetas.',
                                en: 'Each outbreak ends with a boss inspired by a real virus (<b>Creeper</b>, <b>Elk Cloner</b>, <b>Brain</b> and <b>Morris</b>), with its own comic-style story.',
                            },
                        ],
                        features: [
                            {
                                es: 'Siembra, elementos de <b>fuego</b> y <b>hielo</b> (minas o infusiones), muros y fusión de plantas hasta tres cañones.',
                                en: 'Planting, <b>fire</b> and <b>ice</b> elements (mines or infusions), walls, and merging plants up to three barrels.',
                            },
                            {
                                es: '4 brotes con jefes y enemigos con reglas propias (copiones, ocultos, saltarines).',
                                en: '4 outbreaks with bosses and enemies with their own rules (copycats, hidden, jumpers).',
                            },
                            {
                                es: 'Progreso permanente: invernadero, laboratorio, poderes y hasta tres perfiles de jugador.',
                                en: 'Permanent progress: greenhouse, lab, power-ups and up to three player profiles.',
                            },
                            {
                                es: 'Guardado automático, español e inglés, y <b>PWA</b> instalable que funciona sin conexión.',
                                en: 'Autosave, Spanish and English, and an installable <b>PWA</b> that works offline.',
                            },
                            {
                                es: 'Ajustes de calidad gráfica con modo automático que baja el nivel si caen los FPS.',
                                en: 'Graphics quality settings with an auto mode that steps down when FPS drop.',
                            },
                        ],
                        build: [
                            {
                                es: '<b>Reglas en TypeScript puro</b>, sin Phaser y con tests: el combate es una simulación que devuelve estado y eventos, y la escena solo pinta.',
                                en: '<b>Rules in plain TypeScript</b>, without Phaser and fully tested: combat is a simulation that returns state and events, and the scene only draws.',
                            },
                            {
                                es: '<b>Phaser 4</b> (WebGL) para el tablero y <b>React 19</b> para menús y HUD; hablan solo por un bus de eventos.',
                                en: '<b>Phaser 4</b> (WebGL) for the board and <b>React 19</b> for menus and HUD; they only talk through an event bus.',
                            },
                            {
                                es: '<b>Arte pintado por código</b> con Canvas 2D convertido en texturas: no hay sprites.',
                                en: '<b>Art painted in code</b> with Canvas 2D turned into textures: there are no sprites.',
                            },
                            {
                                es: '<b>Cámara inclinada</b> con una homografía: la lógica trabaja en coordenadas de tablero y la vista las proyecta a un trapecio.',
                                en: '<b>Tilted camera</b> through a homography: the logic works in board coordinates and the view projects them onto a trapezoid.',
                            },
                            {
                                es: 'Bots de simulación que juegan cada brote para equilibrar la dificultad, y un pipeline de audio reproducible con ffmpeg.',
                                en: 'Simulation bots that play every outbreak to balance difficulty, and a reproducible audio pipeline with ffmpeg.',
                            },
                            {
                                es: 'Desarrollado con <b>Agentic Engineering</b>: 27 ADRs, specs y tasks con criterios de aceptación como contexto para los agentes.',
                                en: 'Built with <b>Agentic Engineering</b>: 27 ADRs, specs and tasks with acceptance criteria as context for the agents.',
                            },
                        ],
                        highlights: [
                            { value: '1.100+', label: { es: 'tests', en: 'tests' } },
                            { value: '0', label: { es: 'sprites', en: 'sprites' } },
                            { value: '27', label: { es: 'ADRs', en: 'ADRs' } },
                            { value: '4', label: { es: 'jefes', en: 'bosses' } },
                        ],
                        captions: [
                            {
                                es: 'Menú de inicio con portada animada',
                                en: 'Start menu with animated cover',
                            },
                            {
                                es: 'Prueba de rendimiento: 20 plantas contra 60 gusanos',
                                en: 'Stress test: 20 plants against 60 worms',
                            },
                            {
                                es: 'Partida con fuego, hielo, escudos y sobrecarga',
                                en: 'Match with fire, ice, shields and overload',
                            },
                            {
                                es: 'Catálogo interno de jefes y sus acciones',
                                en: 'Internal catalog of bosses and their actions',
                            },
                        ],
                    },
                },
                {
                    id: '8',
                    slug: 'cordelia',
                    group: 'own',
                    showOnHome: false,
                    name: {
                        es: 'Cordelia',
                        en: 'Cordelia',
                    },
                    description: {
                        es: 'Plataforma modular de gestión (CRM, ERP y punto de venta) para pymes, con multimoneda USD/VES. Hecha con <b>Laravel 13</b>, <b>Inertia</b> y <b>React 19</b>.',
                        en: 'Modular management platform (CRM, ERP and point of sale) for small businesses, with USD/VES multi-currency. Built with <b>Laravel 13</b>, <b>Inertia</b> and <b>React 19</b>.',
                    },
                    url: '',
                    images: [
                        '/assets/projects/cordelia/cordelia-1.webp',
                        '/assets/projects/cordelia/cordelia-2.webp',
                        '/assets/projects/cordelia/cordelia-3.webp',
                        '/assets/projects/cordelia/cordelia-4.webp',
                        '/assets/projects/cordelia/cordelia-5.webp',
                    ],
                    technologies: [
                        technologies.php,
                        technologies.laravel,
                        technologies.inertia,
                        technologies.react,
                        technologies.typescript,
                        technologies.tailwindcss,
                        technologies.daisyui,
                        technologies.postgreSQL,
                        technologies.redis,
                        technologies.frankenphp,
                        technologies.pest,
                        technologies.docker,
                    ],
                    details: {
                        tagline: {
                            es: 'Un ERP modular para pymes que se instala por piezas, cobra en dólares y bolívares, y va tan rápido como una caja registradora.',
                            en: 'A modular ERP for small businesses that installs piece by piece, takes payments in dollars and bolívars, and moves as fast as a cash register.',
                        },
                        context: {
                            es: 'Producto propio · SaaS',
                            en: 'Own product · SaaS',
                        },
                        period: '2026',
                        status: { es: 'v1.0', en: 'v1.0' },
                        overview: [
                            {
                                es: '<b>Cordelia</b> es una plataforma de gestión para autónomos y pymes, empezando por el comercio venezolano: <b>multimoneda USD/VES</b>, tasa del día, pagos mixtos y una caja pensada para vender rápido.',
                                en: '<b>Cordelia</b> is a management platform for freelancers and small businesses, starting with Venezuelan retail: <b>USD/VES multi-currency</b>, daily exchange rate, split payments and a register built to sell fast.',
                            },
                            {
                                es: 'Es la segunda versión de un producto anterior hecho con Filament y multi-tenant, que se sentía lento y monolítico. Esta vez cada cliente tiene <b>su propia instalación</b> y elige qué módulos activar.',
                                en: 'It is the second version of an earlier product built with Filament and multi-tenancy, which felt slow and monolithic. This time each customer gets <b>their own installation</b> and picks which modules to enable.',
                            },
                        ],
                        features: [
                            {
                                es: '<b>17 módulos</b> versionados: contactos, clientes, productos, listas de precio, inventario con kardex, ventas, cobros, caja, monedas, tasas de cambio, campos personalizados y más.',
                                en: '<b>17 versioned modules</b>: contacts, customers, products, price lists, inventory with stock ledger, sales, payments, POS, currencies, exchange rates, custom fields and more.',
                            },
                            {
                                es: '<b>Punto de venta</b> con catálogo guardado en el navegador, lector de códigos de barras, atajos de teclado y cobro mixto en varias monedas con vuelto.',
                                en: '<b>Point of sale</b> with a browser-cached catalog, barcode scanner, keyboard shortcuts and split payments in several currencies with change.',
                            },
                            {
                                es: 'Turnos de caja con arqueo por método y moneda, y tickets de 80 mm o A4.',
                                en: 'Register shifts with cash count per method and currency, and 80 mm or A4 receipts.',
                            },
                            {
                                es: 'Multiempresa: varias empresas o sucursales por instalación, que pueden compartir registros.',
                                en: 'Multi-company: several companies or branches per installation, which can share records.',
                            },
                            {
                                es: 'Acceso con <b>passkeys</b> y 2FA, roles y permisos por empresa, y altas solo por invitación.',
                                en: 'Sign-in with <b>passkeys</b> and 2FA, per-company roles and permissions, and invite-only accounts.',
                            },
                        ],
                        build: [
                            {
                                es: '<b>Laravel 13</b> con <b>Inertia</b>, <b>React 19</b> y <b>TypeScript</b>; interfaz con Tailwind 4, daisyUI y componentes Radix.',
                                en: '<b>Laravel 13</b> with <b>Inertia</b>, <b>React 19</b> and <b>TypeScript</b>; UI with Tailwind 4, daisyUI and Radix components.',
                            },
                            {
                                es: '<b>Arquitectura modular</b>: un módulo nunca importa modelos de otro; se hablan por contratos, eventos y puntos de extensión, y un test lo comprueba.',
                                en: '<b>Modular architecture</b>: a module never imports another one’s models; they talk through contracts, events and extension points, and a test enforces it.',
                            },
                            {
                                es: 'Ciclo de vida de módulos con instalación, actualización y purga, <b>copia de seguridad automática</b> antes de cada cambio y comprobación de salud al terminar.',
                                en: 'Module lifecycle with install, update and purge, an <b>automatic backup</b> before every change and a health check afterwards.',
                            },
                            {
                                es: 'Una instancia por cliente en <b>un solo contenedor</b>: Octane sobre FrankenPHP, cola y scheduler supervisados, con <b>PostgreSQL 18</b> y <b>Redis</b>.',
                                en: 'One instance per customer in <b>a single container</b>: Octane on FrankenPHP, queue and scheduler under supervision, with <b>PostgreSQL 18</b> and <b>Redis</b>.',
                            },
                            {
                                es: 'Desarrollado con <b>Agentic Engineering</b>: reglas para agentes generadas desde una sola fuente, 44 ADRs, specs y 79 tasks con criterios de aceptación.',
                                en: 'Built with <b>Agentic Engineering</b>: agent rules generated from a single source, 44 ADRs, specs and 79 tasks with acceptance criteria.',
                            },
                        ],
                        highlights: [
                            { value: '17', label: { es: 'módulos', en: 'modules' } },
                            { value: '1.900+', label: { es: 'tests', en: 'tests' } },
                            { value: '44', label: { es: 'ADRs', en: 'ADRs' } },
                            { value: '5', label: { es: 'semanas a la v1.0', en: 'weeks to v1.0' } },
                        ],
                        captions: [
                            {
                                es: 'Punto de venta: cobro mixto en dólares y bolívares',
                                en: 'Point of sale: split payment in dollars and bolívars',
                            },
                            {
                                es: 'Catálogo de módulos con su ciclo de vida',
                                en: 'Module catalog with its lifecycle',
                            },
                            {
                                es: 'Ventas registradas desde la caja',
                                en: 'Sales registered from the POS',
                            },
                            {
                                es: 'Cobros con totales por método y moneda',
                                en: 'Payments with totals per method and currency',
                            },
                            {
                                es: 'Kardex: entradas, salidas y saldo de un producto',
                                en: 'Stock ledger: receipts, issues and balance of a product',
                            },
                        ],
                    },
                },
            ].reverse() as ProjectRecord[]
        )
    }
}
