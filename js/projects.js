/* ==========================================================================
   Project data. Edit text here; the work index (and later the case-study pages) read it.
   group: client | product | research     visual: deck (browser frames, optional video and quote) | compare (client photo vs AI render) | reels (vertical social videos) | stack | phones | badge
   Only client-safe facts. Fill the TODO fields when details are confirmed.
   ========================================================================== */
window.GROUPS=[
  {id:'client',name:'Client work',hue:'coral',note:'Shipped work for real brands at Kaushalam Digital. Details limited by client agreements.'},
  {id:'product',name:'Product case studies',hue:'teal',note:'Products taken end to end: research, user flows, information architecture, UI and a design system.'},
  {id:'research',name:'Research and recognition',hue:'blue',note:'Where design thinking went beyond the screen.'}
];
window.PROJECTS=[
  {slug:'orbitmode-media',group:'client',feature:true,year:'2026',title:'Orbitmode Media',
   line:'Researched, designed and vibe-coded an interactive agency website, live in 3 to 4 days.',
   role:'AI-assisted UI/UX design · end to end',tags:['Research','Brand guidelines','Interactive web','Claude + Cursor'],visual:'orbitfx',site:'https://orbitmodemedia.com',quote:{text:'The final result has exceeded our expectations and reflects our brand exactly as we envisioned it.',by:'Orbitmode Media, client feedback'}},
  {slug:'50grams',group:'client',year:'2026',title:'50GRAMS Greek Yogurt',
   line:'Designed the brand website and AI product imagery true to the real packaging, for a protein Greek yogurt launch.',
   role:'UI/UX · Visual design · Design team',tags:['Shopify UX','AI imagery','Vibe coding'],visual:'compare',site:'https://get50grams.com',
   imgs:['50g-ref.webp','50g-vanilla.webp']},
  {slug:'maximum',group:'client',year:'2026',title:'Maximum Weather Instruments',
   line:'Created photoreal dial images for an instrument brand\'s blog with AI, replacing a photoshoot.',
   role:'Visual design · AI image prompting',tags:['Gemini','ChatGPT','Photoshop'],visual:'full',site:'https://maximum-inc.com',
   imgs:['max-hero.webp']},
  {slug:'swaghq',group:'client',year:'2026',title:'SwagHQ',
   line:'Produced AI reels, social posts, newsletters and a seasonal content calendar for a B2B merch store, with no shoot.',
   role:'Visual design · Content calendar · Campaigns',tags:['AI reels','Newsletters','Content calendar'],visual:'reels',site:'https://swaghq.com',
   imgs:['swag-cap.webp','swag-energy.webp'],reels:[{poster:'swag-reel-1.webp',video:'swag-reel-1.mp4'},{poster:'swag-reel-2.webp',video:'swag-reel-2.mp4'}]},
  {slug:'corporate-gear',group:'product',year:'2026',title:'Corporate Gear',hue:'#006BB0',tint:'#E6F3FB',
   line:'Redesigned the shopping flow of a custom apparel store, built on a scalable design system.',
   role:'UI/UX designer',tags:['E-commerce','Design system','Figma','Walkthrough video'],visual:'deck',
   url:'corporategear.com',imgs:['cg-plp.webp','cg-pdp.webp'],poster:'cg-poster.webp',video:'cg-preview.mp4'},
  {slug:'zimro',group:'product',year:'2026',title:'Zimro',hue:'#8F8A10',tint:'#F6F5DC',
   line:'A fashion shopping app for men, women and kids, built around quick discovery.',
   role:'Mobile app concept',tags:['Mobile','Fashion','Discovery'],visual:'mock',imgs:['zimro-hero.webp']},
  {slug:'shoes-hub',group:'product',year:'2026',title:'Shoes Hub',hue:'#4A6A9C',tint:'#EAF0F8',
   line:'A shoe shopping app: browse trusted brands, compare and check out with confidence.',
   role:'Mobile app concept',tags:['Mobile','E-commerce','User flows'],visual:'phones',imgs:['shoes-mock.webp']},
  {slug:'gym-management',group:'product',year:'2026',title:'Gym Management',hue:'#015CBB',tint:'#E5EFFA',
   line:'One app for gym owners to run members, trainers, plans and payments.',
   role:'Mobile app concept',tags:['Mobile','SaaS','Dashboards'],visual:'mock',imgs:['gym-mock-1.webp']},
  {slug:'patent',group:'research',year:'',title:'Secured Shopping Assistive Device for Stores',line:'Patent published by the Indian Patent Office.',meta:'Application No. 202521116966 A',visual:'badge',icon:'patent',img:'patent-trolley.webp',fit:'contain'},
  {slug:'research-paper',group:'research',year:'2025',title:'An Intelligent RFID Integrated Shopping Trolley with IoT Synchronization and Autonomous Navigation',line:'Research paper presented at the 23rd OITS International Conference on Information Technology (OCIT 2025), IEEE, KIIT Bhubaneswar.',meta:'Paper ID 338 · December 2025',visual:'badge',icon:'paper',img:'paper-cert.webp'},
  {slug:'award',group:'research',year:'',title:'3rd place, Best UI/UX Design',line:'State Level Build and Brand Challenge at Marwadi University, for the most visually appealing and user-friendly design.',meta:'State-level award',visual:'badge',icon:'award',img:'award-trophy.webp',pos:'top'}
];
