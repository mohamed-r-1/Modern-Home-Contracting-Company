(function () {
  const INFO = {
    domain: 'https://mohamed-r-1.github.io/Modern-Home-Contracting-Company/',
    domainDisplay: 'mohamed-r-1.github.io/Modern-Home-Contracting-Company',
    waNumber: '966506443726',
    email: 'modernhome437@gmail.com',
    cr: '1131341841',
    unn: '7041225546',
    vat: '312438863300003',
    certNo: '2026004457',
    certUrl: './ﺷﻬﺎﺩﺓ ﺗﺼﻨﻴﻒ ﺍﻟﻤﻨﺸﺄﺕ.pdf',
    etsUrl: './شهادة سابقة اعمال.pdf',
    profileUrl: '/assets/aistudio/________________________________________d7948d54.pdf',
    name: { ar: 'شركة بيت الوطن الحديث للمقاولات', en: 'Modern Home Contracting Company' },
    address: {
      ar: '3579 طريق الملك خالد، حي الفايزية، بريدة 52391 – 7302، القصيم، المملكة العربية السعودية',
      en: '3579 King Khalid Road, Al Fayziyah District, Buraydah 52391–7302, Qassim, Saudi Arabia'
    },
    hours: {
      ar: 'السبت – الخميس: 8:00 صباحاً – 5:00 مساءً',
      en: 'Saturday – Thursday: 8:00 AM – 5:00 PM'
    }
  };

  const PRIMARY_NAV = [
    { id: 'home', ar: 'الرئيسية', en: 'Home' },
    { id: 'about', ar: 'عن الشركة', en: 'About' },
    { id: 'services', ar: 'خدماتنا', en: 'Services' },
    { id: 'products', ar: 'منتجاتنا', en: 'Products' },
    { id: 'projects', ar: 'مشاريعنا', en: 'Projects' }
  ];

  const DIRECTORY_NAV = [
    { id: 'home', ar: 'الرئيسية', en: 'Home' },
    { id: 'about', ar: 'عن الشركة', en: 'About Us' },
    { id: 'services', ar: 'خدماتنا', en: 'Our Services' },
    { id: 'products', ar: 'المنتجات الخرسانية', en: 'Precast Products' },
    { id: 'projects', ar: 'مشاريعنا', en: 'Projects' },
    { id: 'clients', ar: 'عملاؤنا وشركاؤنا', en: 'Clients & Partners' },
    { id: 'quality', ar: 'الجودة والاعتمادات', en: 'Quality & Credentials' },
    { id: 'team', ar: 'فريق العمل', en: 'Our Team' },
    { id: 'careers', ar: 'الوظائف', en: 'Careers' },
    { id: 'news', ar: 'الأخبار والتحديثات', en: 'News & Updates' },
    { id: 'suppliers', ar: 'الموردون والتسجيل', en: 'Suppliers' },
    { id: 'quote', ar: 'اطلب عرض سعر', en: 'Request Quote' },
    { id: 'faq', ar: 'الأسئلة الشائعة', en: 'FAQ' },
    { id: 'contact', ar: 'تواصل معنا', en: 'Contact Us' }
  ];

  const TRUST = [
    { v: { ar: 'الدرجة 5', en: 'Grade 5' }, l: { ar: 'تصنيف مقاول معتمد', en: 'Contractor Classification' } },
    { v: { ar: '50+', en: '50+' }, l: { ar: 'مشاريع وأعمال منفذة', en: 'Completed Projects' } },
    { v: { ar: '14+', en: '14+' }, l: { ar: 'شركاء نجاح وعملاء', en: 'Clients & Partners' } },
    { v: { ar: 'كل المملكة', en: 'Nationwide' }, l: { ar: 'نطاق التنفيذ والتوريد', en: 'Saudi Arabia Coverage' } }
  ];

  const VALUES = [
    { ar: 'الجودة', en: 'Quality' },
    { ar: 'الالتزام', en: 'Commitment' },
    { ar: 'الاحترافية', en: 'Professionalism' },
    { ar: 'السلامة', en: 'Safety' },
    { ar: 'رضا العملاء', en: 'Customer Satisfaction' }
  ];

  const SERVICES = [
    {
      num: '01',
      title: { ar: 'أعمال البنية التحتية وتصريف السيول وخطوط المياه', en: 'Infrastructure, Stormwater & Water Pipelines' },
      summary: {
        ar: 'تنفيذ أعمال البنية التحتية وشبكات تصريف مياه الأمطار والسيول وعبارات التصريف وخطوط المياه الناقلة والأودية والبحيرات وأعمال التسوير وفق المخططات والمواصفات المعتمدة كمقاول رئيسي أو مقاول باطن.',
        en: 'Execution of stormwater drainage networks, flood culverts, closed channels, lakes, water transmission pipelines, and pipe protection according to approved specifications as a main contractor or subcontractor.'
      },
      bullets: [
        { ar: 'تنفيذ عبارات السيول والقنوات المغلقة', en: 'Stormwater culverts and closed drainage channels' },
        { ar: 'أعمال خطوط المياه الناقلة والربط', en: 'Main water transmission pipelines and tie-ins' },
        { ar: 'تغليف وحماية المواسير وأعمال البحيرات', en: 'Pipe encasement, protection, and retention lakes' }
      ]
    },
    {
      num: '02',
      title: { ar: 'شبكات الصرف الصحي والتوصيلات المنزلية', en: 'Sewer Networks & House Connections' },
      summary: {
        ar: 'تنفيذ شبكات الصرف الصحي والتوصيلات المنزلية وغرف التفتيش والمناهل المرتبطة بها بدقة هندسية وتنسيق ميداني متكامل مع متطلبات المشروع.',
        en: 'Construction of sewer networks, inspection chambers, manholes, and household connections executed to project drawings and technical requirements.'
      },
      bullets: [
        { ar: 'تمديد خطوط وشبكات الصرف الصحي', en: 'Sewer main and branch line installation' },
        { ar: 'تنفيذ التوصيلات المنزلية والربط', en: 'Household connections and network tie-ins' },
        { ar: 'تركيب المناهل والمطابق وغرف التفتيش', en: 'Manhole and inspection chamber installation' }
      ]
    },
    {
      num: '03',
      title: { ar: 'نظم المعلومات الجغرافية (GIS)', en: 'Geographic Information Systems (GIS)' },
      summary: {
        ar: 'خدمات نظم المعلومات الجغرافية بمختلف مراحلها لدعم توثيق وتخطيط وتشغيل شبكات المرافق ومشاريع البنية التحتية — ومن بين الجهات التي نفّذنا معها أعمال GIS: شركة الخريف لتقنية المياه والطاقة، وشركة الأعمال المدنية المحدودة.',
        en: 'End-to-end GIS services supporting the documentation, mapping, spatial analysis, and asset management of utility and infrastructure networks — including GIS scopes delivered for Alkhorayef Water & Power Technologies and Civil Works Company Limited.'
      },
      bullets: [
        { ar: 'جمع ورفع البيانات المكانية ميدانياً', en: 'Field spatial data collection and surveying' },
        { ar: 'معالجة البيانات وإعداد الخرائط الفنية', en: 'Data processing and technical map production' },
        { ar: 'إنشاء وتحديث قواعد البيانات الجغرافية', en: 'Geodatabase design and continuous updates' },
        { ar: 'التحليل المكاني وتوثيق شبكات المرافق', en: 'Spatial analysis and utility network documentation' }
      ]
    },
    {
      num: '04',
      title: { ar: 'الأعمال الإنشائية والمباني السكنية والتجارية', en: 'Structural Works, Residential & Commercial Buildings' },
      summary: {
        ar: 'تنفيذ الأعمال الإنشائية (عظم وبالمواد) للمباني السكنية والمجمعات والصالات التجارية والفنادق والمنشآت العامة وفق أعلى معايير الجودة والمواصفات الهندسية.',
        en: 'Execution of structural concrete and building works for residential developments, commercial complexes, showrooms, hotels, and public facilities.'
      },
      bullets: [
        { ar: 'تنفيذ أعمال العظم والخرسانات المسلحة بالمواد', en: 'Turnkey structural reinforced concrete works' },
        { ar: 'إنشاء المباني السكنية والصالات التجارية', en: 'Residential buildings and commercial showrooms' },
        { ar: 'أعمال النجارة والحدادة المسلحة والصب بالموقع', en: 'Formwork, rebar, and cast-in-situ execution' }
      ]
    }
  ];

  const DIAGRAMS = {
    'catch-basin': '<svg viewBox="0 0 64 64" width="48" height="48" fill="none" aria-hidden="true"><rect x="10" y="16" width="44" height="36" rx="1" fill="#e4f5fb" stroke="#087eaa" stroke-width="2"/><line x1="16" y1="16" x2="16" y2="26" stroke="#087eaa" stroke-width="2"/><line x1="24" y1="16" x2="24" y2="26" stroke="#087eaa" stroke-width="2"/><line x1="32" y1="16" x2="32" y2="26" stroke="#087eaa" stroke-width="2"/><line x1="40" y1="16" x2="40" y2="26" stroke="#087eaa" stroke-width="2"/><line x1="48" y1="16" x2="48" y2="26" stroke="#087eaa" stroke-width="2"/><line x1="10" y1="26" x2="54" y2="26" stroke="#087eaa" stroke-width="2"/><rect x="16" y="34" width="32" height="12" fill="#b8e3f2" stroke="#087eaa" stroke-width="1.5"/></svg>',
    'manhole': '<svg viewBox="0 0 64 64" width="48" height="48" fill="none" aria-hidden="true"><rect x="16" y="10" width="32" height="8" fill="#b8e3f2" stroke="#087eaa" stroke-width="2"/><rect x="12" y="18" width="40" height="34" fill="#e4f5fb" stroke="#087eaa" stroke-width="2"/><line x1="20" y1="18" x2="20" y2="52" stroke="#087eaa" stroke-width="1.5" stroke-dasharray="3 3"/><line x1="44" y1="18" x2="44" y2="52" stroke="#087eaa" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M26 28H38M26 36H38M26 44H38" stroke="#087eaa" stroke-width="2" stroke-linecap="round"/></svg>',
    'ring': '<svg viewBox="0 0 64 64" width="48" height="48" fill="none" aria-hidden="true"><ellipse cx="32" cy="22" rx="22" ry="9" fill="#e4f5fb" stroke="#087eaa" stroke-width="2"/><ellipse cx="32" cy="22" rx="12" ry="4.5" fill="#fff" stroke="#087eaa" stroke-width="1.8"/><path d="M10 22V42C10 47 19.85 51 32 51C44.15 51 54 47 54 42V22" fill="#b8e3f2" fill-opacity="0.45" stroke="#087eaa" stroke-width="2"/><path d="M10 32C10 37 19.85 41 32 41C44.15 41 54 37 54 32" stroke="#087eaa" stroke-width="1.5" stroke-dasharray="3 3"/></svg>',
    'cover-slab': '<svg viewBox="0 0 64 64" width="48" height="48" fill="none" aria-hidden="true"><path d="M8 28L32 18L56 28L32 38L8 28Z" fill="#e4f5fb" stroke="#087eaa" stroke-width="2" stroke-linejoin="round"/><path d="M8 28V36L32 46L56 36V28" fill="#b8e3f2" fill-opacity="0.55" stroke="#087eaa" stroke-width="2" stroke-linejoin="round"/><ellipse cx="32" cy="28" rx="9" ry="4" fill="#fff" stroke="#087eaa" stroke-width="1.8"/></svg>',
    'slab': '<svg viewBox="0 0 64 64" width="48" height="48" fill="none" aria-hidden="true"><path d="M8 30L32 19L56 30L32 41L8 30Z" fill="#e4f5fb" stroke="#087eaa" stroke-width="2" stroke-linejoin="round"/><path d="M8 30V39L32 50L56 39V30" fill="#b8e3f2" fill-opacity="0.6" stroke="#087eaa" stroke-width="2" stroke-linejoin="round"/><line x1="32" y1="41" x2="32" y2="50" stroke="#087eaa" stroke-width="2"/></svg>',
    'pole-base': '<svg viewBox="0 0 64 64" width="48" height="48" fill="none" aria-hidden="true"><rect x="28" y="8" width="8" height="14" fill="#b8e3f2" stroke="#087eaa" stroke-width="2"/><path d="M22 22H42L48 52H16L22 22Z" fill="#e4f5fb" stroke="#087eaa" stroke-width="2" stroke-linejoin="round"/><circle cx="27" cy="29" r="1.8" fill="#087eaa"/><circle cx="37" cy="29" r="1.8" fill="#087eaa"/><line x1="12" y1="52" x2="52" y2="52" stroke="#087eaa" stroke-width="2"/></svg>',
    'u-box': '<svg viewBox="0 0 64 64" width="48" height="48" fill="none" aria-hidden="true"><rect x="10" y="16" width="44" height="36" rx="1" fill="#e4f5fb" stroke="#087eaa" stroke-width="2"/><rect x="16" y="22" width="32" height="24" fill="#fff" stroke="#087eaa" stroke-width="1.5"/><line x1="20" y1="22" x2="20" y2="46" stroke="#087eaa" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="44" y1="22" x2="44" y2="46" stroke="#087eaa" stroke-width="1.2" stroke-dasharray="3 3"/><rect x="26" y="12" width="12" height="6" fill="#b8e3f2" stroke="#087eaa" stroke-width="1.8"/></svg>',
    'bench': '<svg viewBox="0 0 64 64" width="48" height="48" fill="none" aria-hidden="true"><rect x="10" y="20" width="44" height="30" fill="#e4f5fb" stroke="#087eaa" stroke-width="2"/><path d="M10 34H24C24 41 40 41 40 34H54V50H10V34Z" fill="#b8e3f2" stroke="#087eaa" stroke-width="2" stroke-linejoin="round"/><line x1="10" y1="20" x2="54" y2="20" stroke="#087eaa" stroke-width="2"/></svg>'
  };

  const PRODUCTS = [
    { key: 'catch-basin', ar: 'المصائد الخرسانية', en: 'Concrete Catch Basins', dAr: 'مصائد خرسانية مسبقة الصب لتجميع وتصريف مياه الأمطار والسيول.', dEn: 'Precast concrete catch basins designed for efficient stormwater collection and drainage.', opt: 'Concrete Catch Basins & Culverts' },
    { key: 'manhole', ar: 'المناهل وغرف التفتيش', en: 'Manholes & Inspection Chambers', dAr: 'مناهل وغرف تفتيش خرسانية مسبقة الصب لشبكات الصرف والسيول والمرافق.', dEn: 'Precast manholes and inspection chambers for sewer, stormwater, and utility networks.', opt: 'Manholes, Rings, Cover Slabs & Slabs' },
    { key: 'ring', ar: 'الرنجات الخرسانية', en: 'Concrete Rings', dAr: 'حلقات خرسانية مسبقة الصب بمقاسات وأعماق متعددة وفق المخططات.', dEn: 'Precast concrete rings available in various diameters and heights per drawings.', opt: 'Manholes, Rings, Cover Slabs & Slabs' },
    { key: 'cover-slab', ar: 'كفر سلاب', en: 'Cover Slabs', dAr: 'أغطية وبلاطات تغطية خرسانية مصممة لإغلاق المناهل وغرف التفتيش.', dEn: 'Reinforced concrete cover slabs for manholes and inspection chambers.', opt: 'Manholes, Rings, Cover Slabs & Slabs' },
    { key: 'slab', ar: 'البلاطات الخرسانية', en: 'Concrete Slabs', dAr: 'بلاطات خرسانية مسبقة الصب لأعمال التغطية وحماية المرافق والمنشآت.', dEn: 'Precast concrete slabs for structural covering and utility line protection.', opt: 'Manholes, Rings, Cover Slabs & Slabs' },
    { key: 'pole-base', ar: 'قواعد أعمدة الإنارة', en: 'Lighting Pole Bases', dAr: 'قواعد خرسانية مجهزة حسب التفاصيل الفنية ومسارات التمديدات.', dEn: 'Precast concrete pole foundations prepared to technical details and conduit routing.', opt: 'Lighting Pole Bases' },
    { key: 'u-box', ar: 'بوكسات المصائد', en: 'Catch Basin Boxes', dAr: 'عناصر وصناديق خرسانية مسبقة الصب ضمن تجهيزات وتجميعات المصائد.', dEn: 'Precast concrete box assemblies supporting catch basin structures.', opt: 'Precast Concrete Products' },
    { key: 'bench', ar: 'بنشات المناهيل', en: 'Manhole Benches', dAr: 'تجهيزات ومقاعد خرسانية داخلية للمناهيل وفق تفاصيل الشبكة.', dEn: 'Internal precast concrete benching components for manhole assemblies.', opt: 'Precast Concrete Products' }
  ];

  const CITIES = [
    { id: 'all', ar: 'الكل', en: 'All' },
    { id: 'buraydah', ar: 'بريدة', en: 'Buraydah' },
    { id: 'unayzah', ar: 'عنيزة', en: 'Unayzah' },
    { id: 'al-rass', ar: 'الرس', en: 'Al-Rass' },
    { id: 'riyadh', ar: 'الرياض', en: 'Riyadh' },
    { id: 'jeddah', ar: 'جدة', en: 'Jeddah' },
    { id: 'al-ahsa', ar: 'الأحساء', en: 'Al-Ahsa' },
    { id: 'khamis-mushait', ar: 'خميس مشيط', en: 'Khamis Mushait' }
  ];

  const PROJECTS = [
    { num: '01', city: 'unayzah', cAr: 'عنيزة', cEn: 'Unayzah', sAr: 'أعمال سيول', sEn: 'Stormwater Works', tAr: 'تطوير مخطط جوهرة اليمامة (أعمال سيول وعبارات)', tEn: 'Jawharat Al Yamamah District Development (Stormwater & Culverts)', rAr: 'مقاول باطن — شركة عبدالله الصيخان للمقاولات', rEn: 'Subcontractor — Al-Saikhan Contracting', dAr: 'تنفيذ أعمال شبكات وتصريف السيول وعبارات التصريف ضمن مشروع تطوير مخطط جوهرة اليمامة بمدينة عنيزة.', dEn: 'Execution of stormwater drainage and culvert works as part of the Jawharat Al Yamamah development in Unayzah.' },
    { num: '02', city: 'buraydah', cAr: 'بريدة', cEn: 'Buraydah', sAr: 'منظومة تصريف سيول', sEn: 'Stormwater Drainage', tAr: 'استكمال منظومة تصريف سيول طريق الأمير نايف والطريق الدائري الشمالي', tEn: 'Prince Naif Road & Northern Ring Road Stormwater Drainage System', rAr: 'مقاول باطن — شركة عبدالله الصيخان للمقاولات', rEn: 'Subcontractor — Al-Saikhan Contracting', dAr: 'استكمال أعمال شبكات ومنظومة تصريف مياه الأمطار والسيول لربط طريق الأمير نايف والطريق الدائري الشمالي وحي النقيب ببريدة.', dEn: 'Completion of stormwater drainage networks serving Prince Naif Road, the Northern Ring Road, and Al-Naqeeb neighborhood in Buraydah.' },
    { num: '03', city: 'buraydah', cAr: 'بريدة', cEn: 'Buraydah', sAr: 'خطوط تصريف سيول وبحيرات', sEn: 'Stormwater & Lakes', tAr: 'تنفيذ خطوط تصريف السيول وأعمال البحيرات بمخطط الدليلان', tEn: 'Stormwater Lines & Retention Lakes at Al Dalilan District', rAr: 'مقاول باطن — شركة عصام قباني وشركاؤه', rEn: 'Subcontractor — Issam Kabbani & Partners', dAr: 'تنفيذ وتمديد خطوط تصريف السيول (لصالح شركة خام التطوير) وأعمال البحيرات كاملة بمخطط الدليلان بمدينة بريدة.', dEn: 'Installation of stormwater drainage lines (for Kham Development Co.) and full retention lake works at Al Dalilan District in Buraydah.' },
    { num: '04', city: 'jeddah', cAr: 'جدة', cEn: 'Jeddah', sAr: 'خطوط مياه ناقلة', sEn: 'Water Transmission', tAr: 'الخط الناقل لربط خطوط المياه الناقلة من الخزان الشمالي شرقي طريق المدينة إلى غرب جدة', tEn: 'Water Transmission Line: Northern Reservoir (East of Madinah Rd) to West Jeddah', rAr: 'مقاول باطن — شركة عصام قباني وشركاؤه (نسما للمياه والطاقة)', rEn: 'Subcontractor — Issam Kabbani & Partners (Nesma Water & Energy)', dAr: 'تنفيذ الأعمال الخرسانية لمشروع الخط الناقل لربط خطوط المياه من الخزان الشمالي شرقي طريق المدينة المنورة إلى غرب جدة لصالح شركة نسما للمياه والطاقة.', dEn: 'Concrete works for the water transmission pipeline connecting the Northern Reservoir east of Madinah Road to West Jeddah for Nesma Water & Energy.' },
    { num: '05', city: 'buraydah', cAr: 'بريدة', cEn: 'Buraydah', sAr: 'عبارات سيول', sEn: 'Stormwater Culverts', tAr: 'مشروع تطوير مخطط النوايف (أعمال عبارات سيول)', tEn: 'Al Nawaif District Development (Stormwater Culverts)', rAr: 'مقاول باطن — شركة تطوير الصحراء للمقاولات', rEn: 'Subcontractor — Desert Development Contracting Co.', dAr: 'تنفيذ أعمال عبارات السيول ضمن مشروع تطوير مخطط النوايف بمدينة بريدة.', dEn: 'Execution of stormwater culvert works as part of the Al Nawaif District development in Buraydah.' },
    { num: '06', city: 'al-ahsa', cAr: 'الأحساء', cEn: 'Al-Ahsa', sAr: 'توريد خرسانة مسبقة الصب', sEn: 'Precast Supply', tAr: 'توريد أعمال خرسانية لمشروع جنوب الهفوف ومنسوبي التعليم', tEn: 'Precast Concrete Supply — South Al-Hofuf & Education Employees Project', rAr: 'توريد لصالح شركة عبدالله الصيخان للمقاولات', rEn: 'Supply for Abdullah Al-Saikhan Contracting', dAr: 'توريد بلاطات وبيارات ورنجات خرسانية مسلحة ضمن مشروع جنوب الهفوف ومنسوبي التعليم في الأحساء لصالح شركة عبدالله الصيخان للمقاولات.', dEn: 'Supply of reinforced concrete slabs, septic chambers, and concrete rings for the South Al-Hofuf and Education Employees project in Al-Ahsa for Abdullah Al-Saikhan Contracting.' },
    { num: '07', city: 'buraydah', cAr: 'بريدة', cEn: 'Buraydah', sAr: 'توريد خرسانة مسبقة الصب', sEn: 'Precast Supply', tAr: 'الإدارة العامة لصيانة الشبكات ومحطات السيول', tEn: 'General Dept. of Network Maintenance & Stormwater Stations', rAr: 'توريد لصالح شركة عبدالعزيز محمد الفوزان التجارية', rEn: 'Supply for Abdulaziz Mohammed Al-Fozan Trading Co.', consAr: 'استشاري: شركة الخدمات الهندسية والفنية (ETS)', consEn: 'Consultant: Engineering & Tech. Services Co. (ETS)', dAr: 'توريد منتجات خرسانية مسبقة الصب (مناهل تصريف مياه الأمطار والسيول وقواعد أعمدة الإنارة) خاضعة للفحص والمعاينة بموجب شهادة سابقة أعمال بتاريخ 2026/2/7.', dEn: 'Supply of inspected precast concrete products (stormwater manholes and lighting pole bases) certified under ETS track record certificate dated 2026/02/07.' },
    { num: '08', city: 'buraydah', cAr: 'بريدة', cEn: 'Buraydah', sAr: 'توريد خرسانة مسبقة الصب', sEn: 'Precast Supply', tAr: 'مخطط الريم 1', tEn: 'Al-Reem District 1', rAr: 'توريد لصالح شركة تطوير الاستثمار', rEn: 'Supply for Investment Development Co.', consAr: 'استشاري: شركة الخدمات الهندسية والفنية (ETS)', consEn: 'Consultant: Engineering & Tech. Services Co. (ETS)', dAr: 'توريد مناهل تصريف مياه الأمطار والسيول وقواعد أعمدة الإنارة مسبقة الصب لأعمال المرحلة الأولى بالمخطط، بموجب شهادة سابقة أعمال بتاريخ 2026/2/7.', dEn: 'Supply of precast stormwater manholes and lighting pole bases for Phase 1 works at Al-Reem District, certified under ETS certificate dated 2026/02/07.' },
    { num: '09', city: 'buraydah', cAr: 'بريدة', cEn: 'Buraydah', sAr: 'توريد خرسانة مسبقة الصب', sEn: 'Precast Supply', tAr: 'مخطط الريم 2', tEn: 'Al-Reem District 2', rAr: 'توريد لصالح شركة تطوير الاستثمار', rEn: 'Supply for Investment Development Co.', consAr: 'استشاري: شركة الخدمات الهندسية والفنية (ETS)', consEn: 'Consultant: Engineering & Tech. Services Co. (ETS)', dAr: 'استكمال توريد مناهل السيول وقواعد أعمدة الإنارة الخرسانية مسبقة الصب لأعمال المرحلة الثانية تحت الإشراف الاستشاري (شهادة بتاريخ 2026/2/7).', dEn: 'Continuation of precast stormwater manhole and lighting pole base supply for Phase 2 works under consultant supervision (ETS certificate dated 2026/02/07).' },
    { num: '10', city: 'buraydah', cAr: 'بريدة', cEn: 'Buraydah', sAr: 'توريد خرسانة مسبقة الصب', sEn: 'Precast Supply', tAr: 'مخطط الزيتونة', tEn: 'Al-Zaytouna District', rAr: 'توريد لصالح شركة عبدالله الصيخان للمقاولات', rEn: 'Supply for Abdullah Al-Saikhan Contracting', consAr: 'استشاري: شركة الخدمات الهندسية والفنية (ETS)', consEn: 'Consultant: Engineering & Tech. Services Co. (ETS)', dAr: 'توريد منتجات خرسانية مسبقة الصب (مناهل تصريف مياه الأمطار والسيول وقواعد أعمدة الإنارة) خاضعة للفحص والمعاينة بموجب شهادة سابقة أعمال بتاريخ 2026/6/7.', dEn: 'Supply of inspected precast stormwater manholes and lighting pole bases certified under ETS certificate dated 2026/06/07.' },
    { num: '11', city: 'buraydah', cAr: 'بريدة', cEn: 'Buraydah', sAr: 'توريد خرسانة مسبقة الصب', sEn: 'Precast Supply', tAr: 'مركز كيو ووك التجاري (Q Walk)', tEn: 'Q Walk Commercial Center', rAr: 'توريد لصالح شركة إدكس للمقاولات', rEn: 'Supply for EDEX Contracting Co.', consAr: 'استشاري: شركة الخدمات الهندسية والفنية (ETS)', consEn: 'Consultant: Engineering & Tech. Services Co. (ETS)', dAr: 'توريد منتجات خرسانية مسبقة الصب (مناهل تصريف مياه الأمطار والسيول وقواعد أعمدة الإنارة) خاضعة للإشراف الاستشاري بموجب شهادة سابقة أعمال بتاريخ 2026/6/7.', dEn: 'Supply of precast stormwater manholes and lighting pole bases under ETS engineering supervision, certified dated 2026/06/07.' },
    { num: '12', city: 'khamis-mushait', cAr: 'خميس مشيط', cEn: 'Khamis Mushait', sAr: 'أعمال سيول وخرسانة', sEn: 'Stormwater & Concrete', tAr: 'أعمال البنية التحتية وتصريف السيول بمشروع خميس مشيط', tEn: 'Stormwater & Infrastructure Concrete Works — Khamis Mushait', rAr: 'مقاول باطن — شركة غطوف للمقاولات', rEn: 'Subcontractor — Ghatoof Contracting Company', dAr: 'تنفيذ وتوريد أعمال خرسانية مسلحة وعادية حسب الشروط والمواصفات لأعمال البنية التحتية وتصريف السيول بمشروع خميس مشيط.', dEn: 'Execution and supply of reinforced and plain concrete works per specifications for stormwater infrastructure in Khamis Mushait.' },
    { num: '13', city: 'riyadh', cAr: 'الرياض', cEn: 'Riyadh', sAr: 'خرسانات بنية تحتية', sEn: 'Infrastructure Concrete', tAr: 'خرسانات البنية التحتية بقاعدة الملك سلمان الجوية بديراب', tEn: 'Infrastructure Concrete Works — King Salman Air Base (Dirab)', rAr: 'مقاول باطن — شركة عبدالله الصيخان للمقاولات', rEn: 'Subcontractor — Abdullah Al-Saikhan Contracting', dAr: 'تنفيذ جميع خرسانات البنية التحتية بقاعدة الملك سلمان الجوية بديراب جنوب غرب مدينة الرياض.', dEn: 'Execution of all concrete infrastructure works at King Salman Air Base in Dirab, southwest of Riyadh.' },
    { num: '14', city: 'riyadh', cAr: 'الرياض', cEn: 'Riyadh', sAr: 'أعمال إنشائية ومباني', sEn: 'Structural Works', tAr: 'أعمال إنشاءات فندق منصور عبدالله المالك — مخرج 11', tEn: 'Mansour Abdullah Al-Malik Hotel Construction — Exit 11', rAr: 'مقاول باطن — مؤسسة الربلة العالمية للمقاولات', rEn: 'Subcontractor — Al-Rablah Al-Alamiyah Contracting', dAr: 'تنفيذ أعمال الإنشاءات الخرسانية لفندق منصور عبدالله المالك على الطريق الدائري عند مخرج 11 بمدينة الرياض.', dEn: 'Structural concrete construction works for Mansour Abdullah Al-Malik Hotel at Exit 11 on the Ring Road in Riyadh.' },
    { num: '15', city: 'al-rass', cAr: 'الرس', cEn: 'Al-Rass', sAr: 'أعمال إنشائية وخرسانة', sEn: 'Structural & Concrete', tAr: 'أعمال خرسانات (عظم 30,000 م²) بمركز الأمير سلطان وقواعد الإنارة', tEn: '30,000 m² Structural Works — Prince Sultan Center & Lighting Bases', rAr: 'مقاول باطن — مؤسسة الربلة العالمية للمقاولات', rEn: 'Subcontractor — Al-Rablah Al-Alamiyah Contracting', dAr: 'تنفيذ أعمال خرسانات بالمواد كاملة (عظم) بمساحة 30,000 م² بمركز الأمير سلطان وأعمال قواعد أعمدة الإنارة بمحافظة الرس.', dEn: 'Turnkey structural concrete works covering 30,000 m² at Prince Sultan Center plus lighting pole bases in Al-Rass.' },
    { num: '16', city: 'buraydah', cAr: 'بريدة', cEn: 'Buraydah', sAr: 'مبانٍ وصالات تجارية', sEn: 'Commercial Buildings', tAr: 'إنشاء مبانٍ وصالات تجارية بمساحة إجمالية 10,000 م²', tEn: 'Commercial Buildings & Showrooms Construction (10,000 m²)', rAr: 'مقاول باطن — شركة تطوير الاستثمار للتجارة والمقاولات', rEn: 'Subcontractor — Investment Development Co.', dAr: 'تنفيذ أعمال إنشاء مبانٍ وصالات تجارية بمساحة إجمالية 10,000 م² ضمن مشاريع التطوير التجاري في بريدة.', dEn: 'Construction of commercial buildings and showrooms totaling 10,000 m² in Buraydah.' }
  ];

  const CLIENTS = [
    { ar: 'شركة عبدالله محمد الصيخان وأولاده للتجارة والمقاولات', en: 'Abdullah Mohammed Al-Saikhan & Sons' },
    { ar: 'شركة لنكس للمقاولات', en: 'LINX Contracting Company' },
    { ar: 'شركة إدكس للمقاولات والصيانة والتشغيل', en: 'EDEX Contracting, Maintenance & Operation' },
    { ar: 'شركة بسمة للتجارة والمقاولات', en: 'Basma Trading & Contracting' },
    { ar: 'شركة عصام قباني وشركاؤه للإنشاءات والصيانة', en: 'Issam Kabbani & Partners' },
    { ar: 'شركة تطوير الاستثمار للتجارة والمقاولات', en: 'Investment Development Trading & Contracting' },
    { ar: 'شركة غطوف للمقاولات', en: 'Ghatoof Contracting Company' },
    { ar: 'شركة مبارك مرعي السلومي وشركاؤه للمقاولات', en: 'Mubarak Marai Al-Salloumi & Partners Contracting' },
    { ar: 'شركة الحضيف للمقاولات', en: 'Al-Hudhaif Contracting Company' },
    { ar: 'مؤسسة الربلة العالمية للمقاولات', en: 'Al-Rablah Al-Alamiyah Contracting Est.' },
    { ar: 'شركة تطوير الصحراء للمقاولات', en: 'Desert Development Contracting Company' },
    { ar: 'شركة عبدالعزيز محمد الفوزان التجارية', en: 'Abdulaziz Mohammed Al-Fozan Trading Co.' },
    { ar: 'شركة الخريف لتقنية المياه والطاقة', en: 'Alkhorayef Water & Power Technologies', sAr: 'أعمال نظم المعلومات الجغرافية (GIS)', sEn: 'GIS Works' },
    { ar: 'الأعمال المدنية المحدودة', en: 'Civil Works Company Limited', sAr: 'أعمال نظم المعلومات الجغرافية (GIS)', sEn: 'GIS Works' }
  ];

  const REGS = [
    { lAr: 'السجل التجاري (CR)', lEn: 'Commercial Registration (CR)', vAr: '1131341841', vEn: '1131341841' },
    { lAr: 'الرقم الوطني الموحد (UNN)', lEn: 'Unified National Number', vAr: '7041225546', vEn: '7041225546' },
    { lAr: 'الرقم الضريبي (VAT)', lEn: 'VAT Registration Number', vAr: '312438863300003', vEn: '312438863300003' },
    { lAr: 'رخصة النشاط التجاري (بلدي)', lEn: 'Balady Activity License', vAr: '460517673740', vEn: '460517673740' },
    { lAr: 'اشتراك غرفة القصيم', lEn: 'Qassim Chamber Membership', vAr: 'الدرجة الثالثة', vEn: 'Grade 3' },
    { lAr: 'شهادة تصنيف مقدمي خدمات المدن', lEn: 'Contractor Classification Cert.', vAr: 'الدرجة الخامسة · 2026004457', vEn: 'Grade 5 · 2026004457' }
  ];

  const QUOTE_OPTS = [
    { ar: 'أعمال البنية التحتية', en: 'Infrastructure Works' },
    { ar: 'المصائد الخرسانية وعبارات السيول', en: 'Concrete Catch Basins & Culverts' },
    { ar: 'خطوط المياه الناقلة', en: 'Water Transmission Pipelines' },
    { ar: 'الأعمال الإنشائية والمباني (عظم)', en: 'Structural & Building Works' },
    { ar: 'منتجات خرسانية مسبقة الصب', en: 'Precast Concrete Products' },
    { ar: 'مناهل ورنجات وكفر سلاب وبلاطات', en: 'Manholes, Rings, Cover Slabs & Slabs' },
    { ar: 'قواعد أعمدة الإنارة', en: 'Lighting Pole Bases' },
    { ar: 'أعمال GIS ونظم المعلومات الجغرافية', en: 'GIS & Spatial Mapping Works' },
    { ar: 'شبكات الصرف الصحي والتوصيلات المنزلية', en: 'Sewer Networks & House Connections' },
    { ar: 'أعمال أخرى', en: 'Other Requirements' }
  ];

  const FAQS = [
    {
      qAr: 'ما هي درجة تصنيف شركة بيت الوطن الحديث للمقاولات؟',
      qEn: 'What is Modern Home Contracting Company’s contractor classification?',
      aAr: 'الشركة حاصلة على شهادة تصنيف مقدمي خدمات المدن من وزارة البلديات والإسكان (رقم 2026004457، سارية حتى 23/11/2028) بالدرجة الخامسة في مجالَي التشييد والبناء، والتشغيل والصيانة والخدمات (س.ت: 1131341841، الرقم الوطني الموحد: 7041225546).',
      aEn: 'The company holds a City Service Providers Classification Certificate from the Ministry of Municipalities and Housing (No. 2026004457, valid until 23/11/2028) at Grade 5 in both Construction & Building and Operation, Maintenance & Services (CR: 1131341841, UNN: 7041225546).'
    },
    {
      qAr: 'هل تنفذ الشركة أعمالاً وتوريدات خارج منطقة القصيم؟',
      qEn: 'Does the company operate outside the Qassim region?',
      aAr: 'نعم، نخدم جميع مناطق المملكة العربية السعودية، ولدينا مشاريع وتوريدات منفذة فعلياً في بريدة وعنيزة والرس والرياض وجدة والأحساء وخميس مشيط.',
      aEn: 'Yes, we serve all regions of Saudi Arabia with completed works across Buraydah, Unayzah, Al-Rass, Riyadh, Jeddah, Al-Ahsa, and Khamis Mushait.'
    },
    {
      qAr: 'هل يمكن تصنيع المنتجات الخرسانية مسبقة الصب بمقاسات خاصة؟',
      qEn: 'Can precast concrete products be made to custom dimensions?',
      aAr: 'نعم، يتم دراسة وتنفيذ الطلبات الخاصة وفق الرسومات والمواصفات الفنية المعتمدة ومتطلبات كل مشروع.',
      aEn: 'Yes, custom specifications are reviewed and manufactured in accordance with approved project drawings and requirements.'
    },
    {
      qAr: 'كيف يمكن طلب عرض سعر أو تحميل الملف التعريفي للشركة؟',
      qEn: 'How can I request a quotation or download the company profile?',
      aAr: 'يمكن تعبئة نموذج طلب عرض السعر في الموقع لتجهيز رسالة واتساب جاهزة، أو الاتصال على 0506443726 / 0562045888، كما يتاح تحميل الملف التعريفي الكامل للشركة بصيغة PDF مباشرة من الموقع.',
      aEn: 'Submit the quotation form below to prepare a ready-to-send WhatsApp message, call 0506443726 / 0562045888, or download the full 66-page PDF company profile directly from the site.'
    },
    {
      qAr: 'ما هي أوقات العمل الرسمية للشركة؟',
      qEn: 'What are the official working hours?',
      aAr: 'نستقبل الاستفسارات وطلبات عروض الأسعار من السبت إلى الخميس، من الساعة 8:00 صباحاً حتى 5:00 مساءً.',
      aEn: 'We handle inquiries and quotation requests from Saturday through Thursday, 8:00 AM to 5:00 PM.'
    }
  ];

  let lang = new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ar';
  let projectFilter = 'all';
  let showAll = false;
  let lastPreparedMsg = '';

  const $ = (id) => document.getElementById(id);

  function renderProjects() {
    const counts = { all: PROJECTS.length };
    PROJECTS.forEach((p) => { counts[p.city] = (counts[p.city] || 0) + 1; });

    const filtersEl = $('project-filters');
    filtersEl.setAttribute('aria-label', lang === 'ar' ? 'تصفية المشاريع حسب المدينة' : 'Filter projects by city');
    filtersEl.innerHTML = CITIES.map((c) => {
      const active = projectFilter === c.id;
      const lbl = (lang === 'ar' ? c.ar : c.en) + ' (' + (counts[c.id] || 0) + ')';
      return '<button type="button" role="tab" aria-selected="' + active + '" data-city="' + c.id + '" class="filter-btn tabular' + (active ? ' active' : '') + '">' + lbl + '</button>';
    }).join('');

    filtersEl.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        projectFilter = btn.getAttribute('data-city');
        showAll = false;
        renderProjects();
      });
    });

    const filtered = projectFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.city === projectFilter);
    const visible = projectFilter === 'all' && !showAll ? filtered.slice(0, 9) : filtered;

    $('projects-grid').innerHTML = visible.map((p) => {
      const cons = p.consAr ? '<div style="margin-top:4px;color:var(--muted)">' + (lang === 'ar' ? p.consAr : p.consEn) + '</div>' : '';
      return '<article class="card card-soft"><div>' +
        '<div class="proj-meta"><span class="card-num tabular">' + p.num + '</span><span>·</span><span>' + (lang === 'ar' ? p.cAr : p.cEn) + '</span><span>·</span><span>' + (lang === 'ar' ? p.sAr : p.sEn) + '</span></div>' +
        '<h3 class="card-title" style="font-size:17px">' + (lang === 'ar' ? p.tAr : p.tEn) + '</h3>' +
        '<p class="card-text">' + (lang === 'ar' ? p.dAr : p.dEn) + '</p>' +
        '</div><div class="proj-foot"><div style="font-weight:600;color:rgba(23,45,59,0.88)">' +
        (lang === 'ar' ? 'نطاق التعاقد: ' + p.rAr : 'Role: ' + p.rEn) +
        '</div>' + cons + '</div></article>';
    }).join('');

    const moreWrap = $('projects-more-wrap');
    if (projectFilter === 'all' && filtered.length > 9) {
      moreWrap.innerHTML = '<button type="button" class="btn-outline" style="height:44px" id="btn-more-proj">' +
        (showAll ? (lang === 'ar' ? 'عرض عدد أقل' : 'Show Fewer Projects') : (lang === 'ar' ? 'عرض جميع المشاريع (' + filtered.length + ')' : 'View All Projects (' + filtered.length + ')')) +
        '</button>';
      $('btn-more-proj').addEventListener('click', () => {
        if (showAll) {
          showAll = false;
          renderProjects();
          $('projects').scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          showAll = true;
          renderProjects();
        }
      });
    } else {
      moreWrap.innerHTML = '';
    }
  }

  function renderAll() {
    const isAr = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.title = isAr
      ? 'شركة بيت الوطن الحديث للمقاولات | بنية تحتية وخرسانة مسبقة الصب'
      : 'Modern Home Contracting Company | Infrastructure & Precast Concrete';

    $('brand-link').setAttribute('aria-label', INFO.name[lang]);
    $('brand-link').querySelector('img').alt = INFO.name[lang];
    $('lang-toggle').textContent = isAr ? 'EN' : 'عربي';
    $('drawer-lang').textContent = isAr ? 'English' : 'العربية';
    $('header-cta').textContent = isAr ? 'اطلب عرض سعر' : 'Request Quote';
    $('drawer-title').textContent = isAr ? 'دليل الموقع' : 'Site Directory';
    $('drawer-company').textContent = INFO.name[lang];

    $('primary-nav').innerHTML = PRIMARY_NAV.map((n) => '<a href="#' + n.id + '">' + (isAr ? n.ar : n.en) + '</a>').join('');
    $('drawer-nav').innerHTML = DIRECTORY_NAV.map((n, i) =>
      '<a href="#' + n.id + '" class="drawer-link"><span class="drawer-num tabular">' + String(i + 1).padStart(2, '0') + '</span><span>' + (isAr ? n.ar : n.en) + '</span></a>'
    ).join('');
    $('drawer-nav').querySelectorAll('a').forEach((a) => a.addEventListener('click', () => closeDrawer()));

    // Hero
    $('hero-eyebrow').textContent = isAr ? 'شركة بيت الوطن الحديث للمقاولات · بريدة – القصيم' : 'Modern Home Contracting Company · Buraydah – Qassim';
    $('hero-title').innerHTML = isAr ? 'نبني حلول <span>البنية التحتية</span>' : 'Engineering <span>Infrastructure Solutions</span>';
    $('hero-lead').textContent = isAr
      ? 'مقاول مصنّف بالدرجة الخامسة ننفذ مشاريع البنية التحتية وتصريف السيول وخطوط المياه الناقلة وشبكات الصرف الصحي، مع توريد المنتجات الخرسانية مسبقة الصب وخدمات نظم المعلومات الجغرافية (GIS) في جميع مناطق المملكة العربية السعودية.'
      : 'Grade 5 classified contractor delivering infrastructure works, stormwater drainage, water transmission pipelines, sewer networks, precast concrete products, and GIS solutions across all regions of Saudi Arabia.';
    $('hero-cta-quote').textContent = isAr ? 'اطلب عرض سعر' : 'Request a Quotation';
    $('hero-cta-pdf').textContent = isAr ? 'الملف التعريفي (PDF · 15MB)' : 'Company Profile (PDF · 15MB)';
    $('svg-lbl-gis').textContent = isAr ? 'شبكات GIS' : 'GIS NETWORK';
    $('svg-lbl-culvert').textContent = isAr ? 'عبارات سيول' : 'BOX CULVERT';
    $('svg-lbl-pipe').textContent = isAr ? 'خطوط مياه' : 'PIPELINE';
    $('hero-cert-label').textContent = isAr ? 'تصنيف مقاول الدرجة الخامسة · رقم ' + INFO.certNo : 'Grade 5 Contractor Classification · No. ' + INFO.certNo;
    $('hero-cert-link').textContent = isAr ? 'عرض الشهادة' : 'View Cert.';
    $('hero-cert-desc').textContent = isAr
      ? 'التشييد والبناء · التشغيل والصيانة والخدمات — تنفيذ وتوريد في بريدة وعنيزة والرس والرياض وجدة والأحساء وخميس مشيط.'
      : 'Construction & Building · Operation & Maintenance — works across Buraydah, Unayzah, Al-Rass, Riyadh, Jeddah, Al-Ahsa, and Khamis Mushait.';

    $('trust-strip').innerHTML = TRUST.map((t) =>
      '<div class="trust-cell"><div class="trust-val tabular">' + t.v[lang] + '</div><div class="trust-lbl">' + t.l[lang] + '</div></div>'
    ).join('');

    // About
    $('about-eyebrow').textContent = isAr ? 'من نحن' : 'About Us';
    $('about-title').textContent = INFO.name[lang];
    $('about-text').textContent = isAr
      ? 'شركة مقاولات مقرها الرئيسي بريدة بمنطقة القصيم، متخصصة في تنفيذ أعمال المقاولات والبنية التحتية، وتصنيع وتوريد المنتجات الخرسانية مسبقة الصب، وخدمات نظم المعلومات الجغرافية (GIS). نعمل كمقاول مصنّف بالدرجة الخامسة على تنفيذ المشاريع الحيوية في جميع مناطق المملكة وفق المخططات الهندسية والمواصفات المعتمدة.'
      : 'A contracting company headquartered in Buraydah, Qassim, specializing in infrastructure works, precast concrete manufacturing and supply, and Geographic Information Systems (GIS). Holding Grade 5 contractor classification, we deliver essential utility projects across Saudi Arabia in line with approved drawings and specifications.';
    $('about-hq-title').textContent = isAr ? 'المقر الرئيسي' : 'Headquarters';
    $('about-hq-text').textContent = INFO.address[lang];
    $('about-cov-title').textContent = isAr ? 'نطاق العمل والتغطية' : 'Operational Coverage';
    $('about-cov-text').textContent = isAr ? 'جميع مناطق المملكة العربية السعودية (أعمال مقاولات رئيسية ومقاولات باطن).' : 'All regions of Saudi Arabia (main contracting and subcontracting scopes).';
    $('approach-eyebrow').textContent = isAr ? 'نهجنا في التنفيذ' : 'Our Delivery Approach';
    $('approach-title').textContent = isAr ? 'حلول متكاملة لمشاريع البنية التحتية والمرافق' : 'Integrated Solutions for Infrastructure Projects';
    $('approach-text').textContent = isAr
      ? 'من أعمال الحفر وتنفيذ عبارات السيول وخطوط المياه الناقلة وشبكات الصرف الصحي، إلى توريد المنتجات الخرسانية مسبقة الصب وتوثيق الشبكات عبر نظم المعلومات الجغرافية (GIS).'
      : 'From stormwater culverts, water transmission lines, and sewer networks to precast concrete supply and GIS asset documentation.';
    $('approach-hours').textContent = INFO.hours[lang];
    $('vision-title').textContent = isAr ? 'رؤيتنا' : 'Our Vision';
    $('vision-text').textContent = isAr
      ? 'أن نكون من الشركات الرائدة في مجال المقاولات وتنفيذ المشاريع الإنشائية والبنية التحتية، وأن نساهم في تطوير المشاريع العمرانية وفق أعلى معايير الجودة والابتكار.'
      : 'To become one of the leading companies in the contracting and construction sector, contributing to the development of urban and infrastructure projects according to the highest standards of quality and innovation.';
    $('mission-title').textContent = isAr ? 'رسالتنا' : 'Our Mission';
    $('mission-text').textContent = isAr
      ? 'تقديم خدمات مقاولات متميزة تعتمد على الجودة والاحترافية والالتزام، مع تحقيق رضا العملاء من خلال تنفيذ المشاريع بكفاءة عالية وفي الوقت المحدد.'
      : 'To deliver outstanding contracting services based on quality, professionalism, and commitment while achieving customer satisfaction through efficient and timely project execution.';
    $('values-bar').innerHTML = '<span style="font-weight:700;color:var(--brand-dark)">' + (isAr ? 'القيم الأساسية:' : 'Core Values:') + '</span>' +
      VALUES.map((v, i) => '<span>' + v[lang] + '</span>' + (i < VALUES.length - 1 ? '<span style="color:var(--muted)">·</span>' : '')).join('');

    // Services
    $('services-eyebrow').textContent = isAr ? 'ما نقدمه' : 'What We Do';
    $('services-title').textContent = isAr ? 'خدماتنا' : 'Our Services';
    $('services-desc').textContent = isAr ? 'مجالات التنفيذ الهندسي والخدمات الفنية التي تقدمها الشركة لمشاريع البنية التحتية والمرافق.' : 'Core infrastructure execution and technical services delivered by Modern Home Contracting Company.';
    $('services-grid').innerHTML = SERVICES.map((s) =>
      '<article class="card"><div><div class="card-num tabular">' + s.num + '.</div>' +
      '<h3 class="card-title" style="font-size:21px">' + s.title[lang] + '</h3>' +
      '<p class="card-text">' + s.summary[lang] + '</p></div>' +
      '<ul class="bullet-list">' + s.bullets.map((b) => '<li><span class="bullet-sq" aria-hidden="true"></span><span>' + b[lang] + '</span></li>').join('') + '</ul></article>'
    ).join('');

    // Products
    $('products-eyebrow').textContent = isAr ? 'منتجاتنا' : 'Our Products';
    $('products-title').textContent = isAr ? 'المنتجات الخرسانية مسبقة الصب' : 'Precast Concrete Products';
    $('products-desc').textContent = isAr ? 'تصنيع وتوريد منتجات خرسانية بمقاسات ومواصفات متنوعة وفق المخططات واحتياجات المشاريع.' : 'Precast concrete elements manufactured in multiple dimensions and specifications per project drawings.';
    $('products-note').textContent = isAr ? 'المواصفات التفصيلية والصور الميدانية: سوف يتم الإضافة قريباً' : 'Detailed datasheets & site photos: will be added soon';
    $('products-grid').innerHTML = PRODUCTS.map((p) =>
      '<article class="card" style="padding:22px"><div>' + DIAGRAMS[p.key] +
      '<h3 class="card-title" style="font-size:16px;margin-top:14px">' + (isAr ? p.ar : p.en) + '</h3>' +
      '<p class="card-text" style="font-size:13px">' + (isAr ? p.dAr : p.dEn) + '</p></div>' +
      '<button type="button" class="link-action" data-opt="' + p.opt + '">' + (isAr ? 'اطلب تسعيراً ←' : 'Request Quote →') + '</button></article>'
    ).join('');
    $('products-grid').querySelectorAll('button[data-opt]').forEach((b) => {
      b.addEventListener('click', () => {
        $('q-request').value = b.getAttribute('data-opt');
        $('err-request').textContent = '';
        $('quote').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Projects
    $('projects-eyebrow').textContent = isAr ? 'أعمالنا المنفذة' : 'Delivered Works';
    $('projects-title').textContent = isAr ? 'مشاريعنا' : 'Our Projects';
    $('projects-desc').textContent = isAr
      ? 'نماذج مختارة وموثقة (' + PROJECTS.length + ' مشروعاً) من أصل أكثر من 50 عملاً وتوريداً منفذاً في 7 مدن بمختلف مناطق المملكة.'
      : 'Selected documented portfolio (' + PROJECTS.length + ' projects) from 50+ completed works and precast deliveries across 7 cities in Saudi Arabia.';
    $('ets-title').textContent = isAr ? 'شهادات سابقة أعمال معتمدة — شركة الخدمات الهندسية والفنية للاستشارات الهندسية (ETS)' : 'Certified Track Record — Engineering & Tech. Services Co. (ETS), Buraydah';
    $('ets-desc').textContent = isAr ? 'تشمل توثيق توريد مناهل تصريف مياه الأمطار والسيول وقواعد أعمدة الإنارة تحت الإشراف الاستشاري (بتاريخ 2026/2/7 و2026/6/7).' : 'Documenting inspected supply of precast stormwater manholes and lighting pole bases under consultant supervision (dated 2026/02/07 & 2026/06/07).';
    $('ets-btn').textContent = isAr ? 'استعراض الشهادات (PDF)' : 'View Certificates (PDF)';
    $('projects-soon').textContent = isAr ? 'سوف يتم إضافة مشاريع وصور ميدانية أخرى قريباً فور استكمال التوثيق.' : 'Additional projects and field photography will be added soon.';
    renderProjects();

    // Clients
    $('clients-eyebrow').textContent = isAr ? 'ثقة وشراكة' : 'Trust & Partnership';
    $('clients-title').textContent = isAr ? 'عملاؤنا وشركاؤنا' : 'Clients & Partners';
    $('clients-desc').textContent = isAr ? 'نعتز بثقة شركائنا وعملائنا في تنفيذ أعمال وتوريد احتياجات مشاريع البنية التحتية.' : 'We value the trust of our clients and contracting partners in delivering infrastructure scopes.';
    $('clients-grid').innerHTML = CLIENTS.map((c) =>
      '<div class="client-card"><h3 style="font-size:16px;font-weight:700;color:var(--navy)">' + (isAr ? c.ar : c.en) + '</h3>' +
      (isAr ? '<span style="margin-top:4px;font-size:12px;color:var(--muted)">' + c.en + '</span>' : '') +
      (c.sAr ? '<span style="margin-top:6px;font-size:12px;font-weight:600;color:var(--brand-dark)">' + (isAr ? c.sAr : c.sEn) + '</span>' : '') + '</div>'
    ).join('') +
    '<a href="#quote" class="client-card client-cta"><span style="font-size:14px;font-weight:700;color:var(--brand-dark)">' +
    (isAr ? 'انضم إلى قائمة شركائنا' : 'Partner With Us') + '</span><span style="margin-top:4px;font-size:12px;color:var(--muted)">' +
    (isAr ? 'اطلب تسعيراً لأعمال الباطن والتوريدات' : 'Request subcontracting or supply quotes') + '</span></a>';

    // Quality
    $('quality-eyebrow').textContent = isAr ? 'التزامنا واعتماداتنا' : 'Commitment & Credentials';
    $('quality-title').textContent = isAr ? 'الجودة والسلامة والاعتمادات الرسمية' : 'Quality, Safety & Official Credentials';
    $('quality-desc').textContent = isAr ? 'ننفذ أعمالنا وفق المخططات والمواصفات المعتمدة، بكيان قانوني موثق وتصنيف معتمد وشهادات سابقة أعمال استشارية.' : 'We deliver projects to approved specifications backed by official registrations in Saudi Arabia, Grade 5 classification, and certified consultant track records.';
    $('quality-pdf-btn').textContent = isAr ? 'الملف التعريفي الكامل (PDF · 15MB)' : 'Full Company Profile (PDF · 15MB)';
    $('reg-grid').innerHTML = REGS.map((r) =>
      '<div class="reg-cell"><dt class="reg-dt">' + (isAr ? r.lAr : r.lEn) + '</dt><dd class="reg-dd tabular" dir="auto" style="text-align:' + (isAr ? 'right' : 'left') + '">' + (isAr ? r.vAr : r.vEn) + '</dd></div>'
    ).join('');
    $('quality-cards').innerHTML =
      '<article class="card card-soft"><div><div class="card-num tabular">01</div><h3 class="card-title" style="font-size:18px">' + (isAr ? 'التصنيف وشهادات الإنجاز' : 'Classification & Track Record') + '</h3>' +
      '<p class="card-text">' + (isAr ? 'شهادة تصنيف مقدمي خدمات المدن من وزارة البلديات والإسكان (رقم 2026004457، سارية حتى 23/11/2028) بالدرجة الخامسة في التشييد والبناء، والتشغيل والصيانة والخدمات، مع شهادات سابقة أعمال معتمدة من شركة الخدمات الهندسية والفنية (ETS) ببريدة.' : 'Ministry of Municipalities and Housing Classification Certificate (No. 2026004457, valid until 23/11/2028) at Grade 5 in Construction & Building and Operation, Maintenance & Services, alongside ETS Engineering Consultancies track record certificates (Buraydah).') + '</p>' +
      '<div style="margin-top:12px;display:grid;gap:6px"><a class="link-action" style="margin-top:0" href="' + INFO.certUrl + '" target="_blank" rel="noopener noreferrer">' + (isAr ? 'عرض شهادة التصنيف المعتمدة (PDF)' : 'View Classification Certificate (PDF)') + '</a>' +
      '<a class="link-action" style="margin-top:0" href="' + INFO.etsUrl + '" target="_blank" rel="noopener noreferrer">' + (isAr ? 'عرض شهادات سابقة الأعمال المعتمدة (PDF)' : 'View Certified Track Record (PDF)') + '</a></div></div></article>' +
      '<article class="card card-soft"><div><div class="card-num tabular">02</div><h3 class="card-title" style="font-size:18px">' + (isAr ? 'الصحة والسلامة المهنية' : 'Occupational Health & Safety') + '</h3>' +
      '<p class="card-text">' + (isAr ? 'تطبيق إجراءات السلامة في مواقع الحفر وتمديد الشبكات وأعمال الرفع والتوريد. سوف يتم إضافة دليل وإجراءات السلامة قريباً.' : 'Site safety standards across excavation, pipeline installation, lifting, and supply. Full safety manual will be added soon.') + '</p></div></article>' +
      '<article class="card card-soft"><div><div class="card-num tabular">03</div><h3 class="card-title" style="font-size:18px">' + (isAr ? 'البيئة والاستدامة' : 'Environment & Sustainability') + '</h3>' +
      '<p class="card-text">' + (isAr ? 'الالتزام بالممارسات البيئية المسؤولة أثناء التنفيذ والتصنيع الخرساني. سوف يتم إضافة المبادرات والتقارير قريباً.' : 'Responsible environmental practices during execution and precast production. Detailed initiatives will be added soon.') + '</p></div></article>';

    // Corporate Hub
    $('hub-eyebrow').textContent = isAr ? 'بوابة الشركة والتعاون' : 'Corporate Hub';
    $('hub-title').textContent = isAr ? 'الفريق، التوظيف، الأخبار والموردون' : 'Team, Careers, News & Suppliers';
    $('hub-desc').textContent = isAr ? 'أقسام مجهزة للتوسع وتحديث البيانات تباعاً، مع إتاحة التواصل المباشر للتوظيف وتأهيل الموردين.' : 'Dedicated sections ready for ongoing updates, with direct channels open for careers and supplier inquiries.';
    const mailSubj = encodeURIComponent(isAr ? 'التقديم على وظيفة - بيت الوطن الحديث' : 'Job Application - Modern Home Contracting');
    const waSup = encodeURIComponent(isAr ? 'السلام عليكم، أرغب في التواصل بخصوص التسجيل كمورد لدى شركة بيت الوطن الحديث للمقاولات.' : 'Hello, I would like to inquire about supplier registration with Modern Home Contracting Company.');
    $('hub-grid').innerHTML =
      '<article id="team" class="card"><div><div class="card-num tabular">01</div><h3 class="card-title" style="font-size:18px">' + (isAr ? 'فريق العمل' : 'Our Team') + '</h3><p class="card-text">' + (isAr ? 'منظومة عمل متكاملة بين الإدارة والهندسة والتنفيذ الميداني والتشغيل لدعم مشاريع البنية التحتية في المملكة. ملفات القيادات والمهندسين: سوف يتم الإضافة قريباً.' : 'A coordinated structure across management, engineering, field execution, and operations. Leadership and engineer profiles will be added soon.') + '</p></div><p style="margin-top:16px;padding-top:12px;border-top:1px solid var(--line);font-size:12px;color:var(--muted)">' + (isAr ? 'الحالة: سوف يتم الإضافة قريباً' : 'Status: Coming soon') + '</p></article>' +
      '<article id="careers" class="card"><div><div class="card-num tabular">02</div><h3 class="card-title" style="font-size:18px">' + (isAr ? 'الوظائف والتوظيف' : 'Careers') + '</h3><p class="card-text">' + (isAr ? 'نرحب بالكفاءات الهندسية والفنية والإدارية للانضمام إلى مشاريعنا. الوظائف المعلنة: سوف يتم الإضافة قريباً، ويمكن إرسال سيرتك الذاتية مباشرة.' : 'We welcome engineering, technical, and administrative talent. Open positions will be added soon, and CVs are accepted directly by email.') + '</p></div><div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--line)"><a class="link-action" style="margin-top:0" href="mailto:' + INFO.email + '?subject=' + mailSubj + '">' + (isAr ? 'إرسال السيرة الذاتية عبر البريد' : 'Send Your CV via Email') + '</a></div></article>' +
      '<article id="news" class="card"><div><div class="card-num tabular">03</div><h3 class="card-title" style="font-size:18px">' + (isAr ? 'الأخبار والتحديثات' : 'News & Updates') + '</h3><p class="card-text">' + (isAr ? 'سيتم نشر أخبار الشركة وإنجازات المشاريع والإعلانات والتوريدات المعتمدة في هذا القسم فور اعتمادها.' : 'Company announcements, project milestones, and approved supply updates will be published here.') + '</p></div><p style="margin-top:16px;padding-top:12px;border-top:1px solid var(--line);font-size:12px;color:var(--muted)">' + (isAr ? 'الحالة: سوف يتم الإضافة قريباً' : 'Status: Coming soon') + '</p></article>' +
      '<article id="suppliers" class="card"><div><div class="card-num tabular">04</div><h3 class="card-title" style="font-size:18px">' + (isAr ? 'الموردون والتسجيل والمنافسات' : 'Suppliers, Registration & RFQs') + '</h3><p class="card-text">' + (isAr ? 'نرحب بالموردين ومقدمي المواد والمعدات ومقاولي الباطن المساندين. بوابة التسجيل والمنافسات الإلكترونية: سوف يتم الإضافة قريباً.' : 'We welcome material suppliers, equipment providers, and supporting subcontractors. Online registration & RFQ portal will be added soon.') + '</p></div><div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;gap:14px"><a class="link-action" style="margin-top:0;color:var(--wa)" href="https://wa.me/' + INFO.waNumber + '?text=' + waSup + '" target="_blank" rel="noopener noreferrer">' + (isAr ? 'تواصل الموردين عبر واتساب' : 'Supplier WhatsApp') + '</a><a class="link-action" style="margin-top:0" dir="ltr" href="mailto:' + INFO.email + '">' + INFO.email + '</a></div></article>';

    // Quote Form labels (preserve selected option value!)
    const prevOpt = $('q-request').value;
    $('quote-eyebrow').textContent = isAr ? 'ابدأ مشروعك معنا' : "Let's Start Your Project";
    $('quote-title').textContent = isAr ? 'اطلب عرض سعر' : 'Request a Quotation';
    $('quote-desc').textContent = isAr ? 'أدخل تفاصيل طلبك لتجهيز رسالة واتساب منظمة وجاهزة للإرسال مباشرة إلى فريق التسعير والتنفيذ.' : 'Share your project requirements to generate a structured WhatsApp message ready to send to our estimation team.';
    $('quote-phone-lbl').textContent = isAr ? 'التواصل المباشر' : 'Direct Phone & WhatsApp';
    $('quote-wa-lbl').textContent = isAr ? 'واتساب' : 'WhatsApp';
    $('quote-email-lbl').textContent = isAr ? 'البريد الإلكتروني الرسمي' : 'Official Email';
    $('quote-hours-lbl').textContent = isAr ? 'أوقات العمل' : 'Working Hours';
    $('quote-hours-val').textContent = INFO.hours[lang];
    $('lbl-customer').textContent = isAr ? 'الاسم / اسم الشركة *' : 'Your Name / Company *';
    $('q-customer').placeholder = isAr ? 'أدخل الاسم أو اسم الشركة' : 'Full name or company';
    $('lbl-phone').textContent = isAr ? 'رقم التواصل *' : 'Contact Number *';
    $('lbl-city').textContent = isAr ? 'المدينة / موقع المشروع' : 'City / Project Location';
    $('q-city').placeholder = isAr ? 'مثال: بريدة، عنيزة، جدة، الرياض' : 'e.g., Buraydah, Unayzah, Jeddah';
    $('lbl-request').textContent = isAr ? 'الخدمة أو المنتج المطلوب *' : 'Required Service or Product *';
    $('q-request').innerHTML = '<option value="">' + (isAr ? 'اختر المطلوب' : 'Select service or product') + '</option>' +
      QUOTE_OPTS.map((o) => '<option value="' + o.en + '">' + (isAr ? o.ar : o.en) + '</option>').join('');
    $('q-request').value = prevOpt;
    $('lbl-details').textContent = isAr ? 'الكمية أو تفاصيل الطلب' : 'Quantities & Project Details';
    $('q-details').placeholder = isAr ? 'اكتب المقاسات، الكميات التقريبية، نطاق العمل، أو أي ملاحظات فنية مهمة...' : 'Enter dimensions, estimated quantities, scope of work, or technical notes...';
    $('q-submit').textContent = isAr ? 'تجهيز رسالة واتساب' : 'Prepare WhatsApp Message';
    $('q-note').textContent = isAr ? 'يرجى عدم كتابة أي بيانات سرية أو حساسة.' : 'Please avoid entering confidential or sensitive information.';
    $('prep-title').textContent = isAr ? 'تم تجهيز رسالة عرض السعر بنجاح' : 'Your quotation message is ready to send';
    $('prep-copy').textContent = isAr ? 'نسخ النص' : 'Copy Text';
    $('prep-send').textContent = isAr ? 'إرسال الطلب عبر واتساب الآن' : 'Open & Send on WhatsApp';
    $('prep-edit').textContent = isAr ? 'تعديل البيانات' : 'Edit Details';

    // FAQ
    $('faq-eyebrow').textContent = isAr ? 'معلومات سريعة' : 'Quick Answers';
    $('faq-title').textContent = isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions';
    $('faq-desc').textContent = isAr ? 'إجابات مختصرة عن التصنيف ومناطق التغطية وطلبات عروض الأسعار.' : 'Direct answers covering classification, regional coverage, and quotations.';
    $('faq-list').innerHTML = FAQS.map((f) =>
      '<details class="faq-item"><summary><span>' + (isAr ? f.qAr : f.qEn) + '</span>' +
      '<svg class="faq-chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></summary>' +
      '<p class="faq-ans">' + (isAr ? f.aAr : f.aEn) + '</p></details>'
    ).join('');

    // Contact & Footer
    $('contact-eyebrow').textContent = isAr ? 'تواصل معنا' : 'Contact Us';
    $('contact-title').textContent = isAr ? 'لديك مشروع؟ يسعدنا تواصلك' : "Have a Project? Let's Talk";
    $('contact-desc').textContent = isAr ? 'للاستفسارات، طلبات عروض الأسعار، التوريدات الخرسانية، أو التعاون التجاري في جميع مناطق المملكة.' : 'For inquiries, quotations, precast concrete supply, and subcontracting partnerships across Saudi Arabia.';
    $('contact-wa-btn').textContent = isAr ? 'محادثة واتساب' : 'WhatsApp Chat';
    $('c-email-lbl').textContent = isAr ? 'البريد الإلكتروني' : 'Email';
    $('c-hours-lbl').textContent = isAr ? 'أوقات العمل' : 'Working Hours';
    $('c-hours-val').textContent = INFO.hours[lang];
    $('c-addr-lbl').textContent = isAr ? 'العنوان' : 'Address';
    $('c-addr-val').textContent = INFO.address[lang];

    const yr = new Date().getFullYear();
    $('footer-copy').textContent = isAr
      ? '© ' + yr + ' ' + INFO.name.ar + ' — جميع الحقوق محفوظة.'
      : '© ' + yr + ' ' + INFO.name.en + ' — All rights reserved.';
    $('footer-ids').textContent = isAr
      ? 'س.ت: ' + INFO.cr + ' · الرقم الموحد: ' + INFO.unn + ' · الرقم الضريبي: ' + INFO.vat
      : 'CR: ' + INFO.cr + ' · UNN: ' + INFO.unn + ' · VAT: ' + INFO.vat;
    $('footer-nav').innerHTML = PRIMARY_NAV.map((n) => '<a href="#' + n.id + '">' + (isAr ? n.ar : n.en) + '</a>').join('') +
      '<a href="#quality">' + (isAr ? 'الاعتمادات' : 'Credentials') + '</a>' +
      '<a href="#faq">' + (isAr ? 'الأسئلة الشائعة' : 'FAQ') + '</a>' +
      '<a href="#contact">' + (isAr ? 'تواصل معنا' : 'Contact') + '</a>' +
      '<a href="' + INFO.domain + '" dir="ltr" style="color:var(--brand-light)">' + INFO.domainDisplay + '</a>';

    $('fab-label').textContent = isAr ? 'واتساب' : 'WhatsApp';
    $('fab-wa').setAttribute('aria-label', isAr ? 'تواصل عبر واتساب' : 'Chat on WhatsApp');
    $('fab-wa').href = 'https://wa.me/' + INFO.waNumber + '?text=' + encodeURIComponent(
      isAr ? 'السلام عليكم، أرغب في الاستفسار وطلب عرض سعر من شركة بيت الوطن الحديث للمقاولات.'
           : 'Hello, I would like to inquire and request a quotation from Modern Home Contracting Company.'
    );
  }

  function openDrawer() {
    $('drawer').classList.add('open');
    $('menu-open').setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    $('drawer').classList.remove('open');
    $('menu-open').setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  function toggleLang() {
    lang = lang === 'ar' ? 'en' : 'ar';
    const url = new URL(window.location.href);
    if (lang === 'en') url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    window.history.replaceState({}, '', url.toString());
    renderAll();
  }

  $('lang-toggle').addEventListener('click', toggleLang);
  $('drawer-lang').addEventListener('click', () => { toggleLang(); closeDrawer(); });
  $('menu-open').addEventListener('click', openDrawer);
  $('menu-close').addEventListener('click', closeDrawer);
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });

  $('quote-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const isAr = lang === 'ar';
    const customer = $('q-customer').value.trim();
    const phone = $('q-phone').value.trim();
    const city = $('q-city').value.trim();
    const reqKey = $('q-request').value.trim();
    const details = $('q-details').value.trim();

    $('err-customer').textContent = '';
    $('err-phone').textContent = '';
    $('err-request').textContent = '';

    let ok = true;
    if (!customer) {
      $('err-customer').textContent = isAr ? 'يرجى إدخال الاسم أو اسم الشركة.' : 'Please enter your name or company name.';
      ok = false;
    }
    if (phone.replace(/[^\d+]/g, '').length < 9) {
      $('err-phone').textContent = isAr ? 'يرجى إدخال رقم جوال أو هاتف صحيح (مثال: 0506443726).' : 'Please enter a valid contact phone number (e.g., 0506443726).';
      ok = false;
    }
    if (!reqKey) {
      $('err-request').textContent = isAr ? 'يرجى اختيار الخدمة أو المنتج المطلوب.' : 'Please select the required service or product.';
      ok = false;
    }
    if (!ok) return;

    const matched = QUOTE_OPTS.find((o) => o.en === reqKey);
    const reqLabel = matched ? matched[lang] : reqKey;
    const lines = isAr
      ? ['السلام عليكم،', 'أرغب في طلب عرض سعر من شركة بيت الوطن الحديث للمقاولات:', '• الاسم / الشركة: ' + customer, '• رقم التواصل: ' + phone, city ? '• المدينة / موقع المشروع: ' + city : '', '• الخدمة / المنتج: ' + reqLabel, details ? '• الكميات والتفاصيل: ' + details : '']
      : ['Hello,', 'I would like to request a quotation from Modern Home Contracting Company:', '• Name / Company: ' + customer, '• Contact Number: ' + phone, city ? '• Project City / Location: ' + city : '', '• Service / Product: ' + reqLabel, details ? '• Quantities & Details: ' + details : ''];

    lastPreparedMsg = lines.filter(Boolean).join('\n');
    $('prep-text').textContent = lastPreparedMsg;
    $('prep-send').href = 'https://wa.me/' + INFO.waNumber + '?text=' + encodeURIComponent(lastPreparedMsg);
    $('prepared-box').classList.add('show');
  });

  $('prep-copy').addEventListener('click', async () => {
    if (!lastPreparedMsg) return;
    try {
      await navigator.clipboard.writeText(lastPreparedMsg);
      $('prep-copy').textContent = lang === 'ar' ? 'تم النسخ' : 'Copied';
      setTimeout(() => { $('prep-copy').textContent = lang === 'ar' ? 'نسخ النص' : 'Copy Text'; }, 2500);
    } catch {}
  });
  $('prep-edit').addEventListener('click', () => { $('prepared-box').classList.remove('show'); });

  renderAll();
})();
