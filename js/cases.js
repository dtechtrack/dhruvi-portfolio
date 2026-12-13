/* ==========================================================================
   Case study content. One entry per project slug (same slug as js/projects.js).
   case.html?p=<slug> renders it. Every block is optional: leave it out and the
   section is skipped. Client facts only from the client's own case docs.
   Images are file names in assets/work/.
   ========================================================================== */
window.CASES={

'orbitmode-media':{
  client:'Orbitmode Media',kind:'Agency website',
  meta:[['Client','Orbitmode Media, a branding and marketing agency in Rajkot'],['Role','AI-assisted UI/UX designer, end to end'],['Timeline','3 to 4 days'],['Tools','Claude, Cursor'],['Scope','Research, requirements, brand guidelines, website design, AI-assisted build']],
  stats:[['3–4','days from brief to live site'],['4','services, each with its own path to a strategy call'],['Solo','research, brand, UI and AI-assisted build, end to end']],
  overview:'An agency that builds brands needed a website that proves it can. The site had to show the work, explain four services and turn visitors into strategy calls, and it had to ship in under a week.',
  story:{
    Goal:['A website that does for Orbitmode what Orbitmode does for its clients: shows the work, explains the services and starts conversations.','One obvious action everywhere: book a free strategy call.'],
    Challenge:['Speed. The full site had to be designed and delivered in 3 to 4 days.','Credibility. A static brochure would undercut a creative agency, so the site itself had to show creative quality.','Clarity. Four services and several client projects, without overwhelming visitors.'],
    Approach:['Settle brand guidelines first, so every screen after that could move fast without drifting.','Structure the site as a story: problem, services, proof, method, action.','Design and build together with Claude and Cursor, then review every page for accuracy, responsiveness and performance.'],
    Outcome:['A complete interactive website, designed and delivered in 3 to 4 days.','A clear conversion path built around one free strategy call.','A documented brand system the client can keep using.']
  },
  steps:[
    ['Research','Studied the business, its positioning and its audience of founders, doctors, consultants and creators. Reviewed how strong agency and personal-brand sites present services and proof.'],
    ['Requirements','Collected the services to feature, the work to show, the tone, the pages needed and the one action visitors should take.'],
    ['Brand guidelines','Set colour, type, spacing, imagery and tone up front, all built on the orbit idea in the agency’s name.'],
    ['Site structure','Hero with two clear actions, three problems founders face, four services, proof, the four-stage Orbit Method, a final call to action and contact.'],
    ['Interactive design','Animated storytelling and illustrated before-and-after scenes, so the website itself is proof of the agency’s standard.'],
    ['AI-assisted build','Fed the guidelines and structure into Claude and Cursor, generated the code, then reviewed and refined it for design accuracy, responsiveness and performance.'],
    ['Review and launch','Shared with the client, applied feedback and launched.']
  ],
  style:{
    note:'The brand system I set up for the site, extracted from its design file.',
    colours:[['Navy','#0F145C','Primary, navy chapters'],['Navy deep','#090D40','Hero and footer depth'],['Azure','#458DF4','Accent start'],['Indigo','#4855C1','Accent end'],['Sky','#8EC5FF','Glows on navy'],['Paper','#F7F5F1','Warm sections']],
    gradient:'linear-gradient(90deg,#458DF4,#4855C1)',
    fonts:[['Display','ivypresto-display','Thin high-contrast serif for headlines','Georgia,serif',300],['Emphasis','Inter Tight','Bold sans for the key words inside headlines','"Inter Tight",system-ui,sans-serif',700],['Body','Georgia / Gelasio','Navigation, buttons, body and labels','Georgia,serif',400]],
    traits:['Deep navy and white chapters','One azure-to-indigo accent','Orbit motif of hairline rings','Confident, warm, precise']
  },
  gallery:[{video:'orbit-hero.mp4',poster:'orbit-hero.webp',cap:'The original hero animation on the live site: the wordmark in star particles with an orbiting planet. The visual at the top of this page is a rebuild of it.',wide:true}],
  quote:{text:'The final result has exceeded our expectations and reflects our brand exactly as we envisioned it.',by:'Orbitmode Media',role:'Client feedback by email',img:'orbit-feedback.webp'},
  did:['Research and requirements','Brand direction and guidelines','UI/UX for the whole site: structure, layout, interactions','AI-assisted development with Claude and Cursor'],
  learned:['A clear brand foundation set up front is what makes a 3 to 4 day timeline possible.','AI speeds up delivery, but design judgment and careful review keep the quality.','For a creative agency, the website is the portfolio. The interactions have to prove the claims.']
},

'50grams':{
  client:'50GRAMS',kind:'Brand website and product imagery',
  meta:[['Client','50GRAMS Greek Yogurt, a US launch-stage brand'],['Role','Visual designer and UI/UX designer, in a design team'],['Platform','Shopify'],['Tools','Cursor, Claude MCP, Higgsfield, ChatGPT, Gemini'],['Scope','Website UX/UI, brand guidelines, design system, product imagery']],
  hero:{visual:'compare',imgs:['50g-ref.webp','50g-vanilla.webp']},
  stats:[['12','product images generated to match the real pack'],['2','flavours, Plain and Vanilla'],['3','AI image tools: Higgsfield, ChatGPT, Gemini'],['0','product photoshoots']],
  overview:'The product and its packaging already existed. The brand needed a website that could sell a bold claim to busy people and support a preorder launch, plus a full library of product images that match the real pack exactly.',
  story:{
    Goal:['A website that tells the brand story and leads to a preorder.','Product images faithful enough that what arrives at the door looks like what the site showed.'],
    Challenge:['The design had to grow out of the existing packaging, not compete with it.','Labels, colours, logo placement and cup shape had to match the real product in every image.','A new brand making a big claim had to earn trust fast.'],
    Approach:['Finalise brand guidelines from the packaging before any screen.','Write a design "skill": documented rules for components, layout, type and imagery, so people and AI tools stayed consistent.','Generate product images with structured prompts and check each one against the real pack.'],
    Outcome:['A complete Shopify brand website built around the original packaging.','A consistent library of photoreal product and lifestyle images.','A brand guideline and design system the client can keep using.']
  },
  steps:[
    ['Research','Studied the packaging, the positioning, high-protein dairy competitors and how people talk about protein day to day.'],
    ['Reviews','Read client and customer feedback to find what people value and doubt. This shaped the protein comparison, the ingredient breakdown and the FAQ.'],
    ['Brand guidelines','Logo use, palette, type, imagery and tone, all taken from the real pack.'],
    ['Design skill','A documented set of rules for components, spacing, type and imagery that guided every design and code decision.'],
    ['Page story','Promise, the problem (how much food 50g of protein takes), what is in it, two flavours, real life, founder note, preorder and shipping, FAQ.'],
    ['Product images','Structured prompts covering cup, label, colour, material, camera, light and setting. Regenerated until every image passed a check against the real pack.'],
    ['Vibe-coded build','Cursor with Claude MCP, fed with the guidelines and design skill, then reviewed and refined.']
  ],
  style:{
    note:'Taken from the original packaging. The site had to look like the cup.',
    colours:[['Pack navy','#0F1E2A','Plain pack, headlines'],['Protein green','#1C8541','Logo and claims'],['Vanilla cream','#EBDCBA','Vanilla pack'],['Vanilla flower','#F0C151','Accents'],['Milk white','#F1F0EF','Grounds']],
    traits:['The product is the brief','Direct and confident voice','"One cup. That’s it."']
  },
  compare:{title:'Client photo next to the AI render',a:{img:'50g-ref.webp',cap:'Real pack, photo from the client'},b:{img:'50g-vanilla.webp',cap:'AI render, checked against the pack'}},
  gallery:[{img:'50g-plain.webp',cap:'Plain, hero cup'},{img:'50g-vanilla.webp',cap:'Vanilla, hero cup'},{img:'50g-4pack-plain.webp',cap:'4-pack, Plain'},{img:'50g-4pack-vanilla.webp',cap:'4-pack, Vanilla'},{img:'50g-plain-1.webp',cap:'Plain, product image 1'},{img:'50g-vanilla-1.webp',cap:'Vanilla, product image 1'},{img:'50g-plain-3.webp',cap:'Plain, product image 2'},{img:'50g-vanilla-3.webp',cap:'Vanilla, product image 2'},{img:'50g-plain-4.webp',cap:'Plain, product image 3'},{img:'50g-vanilla-4.webp',cap:'Vanilla, product image 3'},{img:'50g-plain-5.webp',cap:'Plain, product image 4'},{img:'50g-vanilla-5.webp',cap:'Vanilla, product image 4'}],
  did:['Art direction based on the packaging','Page structure, layouts and user flow','Every product image, matched to the real pack','Research, brand guidelines and the design skill, with the team'],
  learned:['When the product exists, the product is the brief.','A documented design skill keeps both people and AI tools consistent.','AI images can match real packaging when prompts are specific and every output is checked.']
},

/* Corporate Gear is password protected: the case content and its walkthrough and Figma files are AES-GCM encrypted. */
'corporate-gear':{"locked":true,"kdf":{"salt":"rCBAD0nN0/9z8S0r/tWjIA==","iter":600000},"data":"+T8tcrC8YMR+CmOgemMfM81U6GAftO0XuydCC+TH3QwKuJT1cj515tWJcrJmY8uIajQ+eTDxL2ggfY7Yjrh6NMMQqMJ2YcDQIoqkSed5w4GfH9NyH2zBZdE2kwkr14rRDQIvo39Pq7Q8Z3bKhifg6QfzZShNtQuEXOLoNMJY7oMynCbGUYcUdYGZrbPoEHx/94Tp6WNAvBLFojoXQgiufQr2Cirj5jhyR0H79EW5TST6TK9mROICwID2qittpISTbi4udjeMDGFqnEsCsqFUroTmQ10DnSHqYDNDwvhlsFWYJDQnDmUx1AnWKZ2EsX8QR25HVj8OgQs01b35FUdyBG/CNpueywwTUl9li7DfDWukHJV3QZXk9YJMZLh3jCp7TyY+8cKKZtTLYV1QUQtl54HEN4j+tZ7pFgiC6tFP7vIicvl5opdG5ut4pntlgcoOxIQWPMlk5nnZK9stPAWcvmV12/Mmp+xnFhBr/kb3ds9DQ//ExR07v92nna6EtquUcgUdDG7rlVGUCiO5QqMFXa6uEAP1veEbwSVYqD9OjSj8uRjiHnpEoCmJiWlCP9XqfcNAlBqamS//R7dXVmlWI1d7MbOBQC9KRBwhtuLRnAR0m8bsDUM/GBo7m6/p+V3ifnpDddKtqZInfDSKAD9tZEiO82qLKeGu2bPB6xDsTCRfsgxO1x9NRUNNSSk+I3F/zki+qfBO2N0pAaVQHG7eWnvLi9ksPJHS0IJGlEUydGJUm3aUTae4xGDbbYNlc/tt2jhDlyADNqG5RBsmUgvQns2oET28TDd6Enj4mG09n9MaiAaIup9z2ZT+rHS3CBxL2Mi30BY/yvZG2qOG7k30UobnMgQXSMUFVonj0R370c4VA46hVaJVdbxgSi8JWiB1gM6V7lEnrEsG+xf7e8PEHVcG4M9/+L5+YuX7mP2Ze7eoDwFRgoV+Uas9IjyPIGUCzYc+4ViPeiUCqDEiPDlTkbILJs7k7IsfR4ruhh5uPVAI2rdE4D3gdFhumaO8s/5K5DRbJF2PcEEudJy3DE8gljGOF8geumN+Vxa3hvu6fkG7RZPTPyDTfAoXXAmz5ZuDTZIGkMzmDoWh+Sc/zAfUCYaC4duYRGFxmV/eLhMF/47jpy+wEJ7X4IHrkVBwj0Tc/dPmTMM3aKgzKv2fKvGesY3q9L+KCbIbtUVnmkMrSbQputcHtSGntIq1TG6XYACtItW8kMJ08GLNaMGi2OtNAfiWSsdMZu1EA+8LRr+qfkKPtbx21CgIHKL2bL8DG36Bl+FPfkf6XenZ8c6jtVMGYvEOZfHzgbSbLYvXOAzZY5OrniJdolSSrkNj6iM4B+BY151J3gC9W+ESAUBaCTS2fOkitWsV3MGq0om8awD/TwKD8tEpLJsn7gP591M6tOvxL++1slxfEdHaN05NzOQYFkUTO6bw0ojfS7SDVeye6RIyj79r8MPIIMOTFsnrI6fS26YE1vZwK5KKHx/PzKVY4VHfzW9FPZgl9iU16dvRayCXjxUjAhjgO94i5FvLAoyDoV+rviogHvqgKERrSpBFCos0nhmMgwWSo4+u91xN48kFxjkUSMkaGzBabnn+MAk3v2UjLV7Q5nIN7kEyQfpwMtzMo7EaUxEraOm+jqpIunMHHGxDWcm4UhSPOgTS7ouYHnUOJl92j+UQenwm1vmkdybn7D9NN7A72R3VAF6uyqPFvpsRIRxh3kmg6zom0hlxBlzUUkZxP0eFItxVwTKCkUWyFJGQGJ3K/jbCGgXwUavf5NFC/MdvB935WNpNovyCJYoGUbKOA9zg2ynUp9VWUv42GIbNp0uNMP/+TlGQDKjTLzoNJgD6wT1w+HMKW6ffB3iYU6XIW7q5cA5cdChYSO1UTttZsNR0BEVz2P6KHw65ui7h5HXbm35wlqdAQrt/wqqMlGbqEriKRZXjLqaTVaaEXhd+J1ChPVubVWYtoQ2T8877WKF4Hf0qSP1xsjT06Uop77hjdKQnxVl/k9qgiJGV1PSsyuI5UL1bXUU50PftTynDi8L2cwuhkKhEMN7YxBCwp3TPpvVW1WLgIKbE0Qn/+Qg2P6NTiyDIEqlyuWk8Qd+eLU4BZsHFJjjbD+PprGlld5t+dTUk3M14s+LjwjVnzID9tL4SNNJ5ZQEspFE0Qs4m9F5PFEI3SlQaKPZHkpttVC2LCFEpwkTYsttS+4iOrH69ufB1yMfF3dirpnDE08jEy4roEDE9V+DKrvxKLcz6u8rU0HTRFtPnt1+5JUtp6NSHxZ9SX+tOh7DNF+jSSH5xX6tr+0OUcAiXAF7st8b6+hNaWp/OD5N7meioZ4SN19Jjtr5vs6KItdYT3NJLwwRotiqpP7StnrsrdoxeGw8VgjegUORsXIhiBn9Rs7rfPpzZ20i73NJJ0nrvnNgtAbUZh3omzpE+XGiSHN1ZQqww+aBG4KPQappCmaIEkp78bD1nqsIKto/Yq0lCdC7eoRAP6S9M6sJm3ziqRzjhaJS+mfYN3yNGu3LGl4Ol+/sAgq0F+XN5IxG5J/GX8HFEl4xNH5IMHYWWWDdbypZe3RCfc0o3ovUsrCO7bsySlve8zXHPcigKDUd+0aOrfST7oLFZxsRBvfl7AOJwtRLAvpRd1SHnJmUHxPH8ouIUE8IvGJu4t5XbldLRj271yiqTOyrC66sjgA2vaqwsXsuJTqmp2FHB3uj7X4zHUZycR3wjlYoCzE8C6wK5bCjRmKk/MzSCtuMhoXL9TR2GXn7qOpXLhHDABSL0vm9y3brBlOYRC4zbY9ZfzoJy2KNx0zntZBzGvGoqbmKLFQ6067VrEKiyc1YKAftw+Ut3vSzaIbrNl0Y0S8lyPFRdvYwyOoV3fHisBPEVMQfSGxc9MPX/J9gL2qj7SujnybGEJMCylsOxgWnKcu/PGdx6nfCexUcrRndV/CMDfC1XnT1vzT9EAmsaUoiCfAjyub2rfbLK9DykWkK3nIyHpk8PP1bIHZsBUskAgYA+zJ6d/buaTeSJIil5qr+6/sfV+87AWhHyANn4F5gRfhSrZUZjn2GG1HZFsLb9d1azYCmf+EjXjWYKixrBJOQLFU1mJ7yrqHq1+/RF0AfLFFPyWtGyxkr2jG2fmc2tekEhIPxtDtPuTSm+y2z7me5w/Rv+IOujBlS8KsQSbfSw/p+hP6V/QfJBi8LIyIPbmCiAZCdhn3tunv4OTcx60Dqfmqzz7RZjTXNCe/IxigXIYqAWQtnB6jfwhBB/T4N+ab9WrCFfii43GWYZrPTe4tOg0W3jaX237Sq5SZhFiwm9CuWwMWELriY1xsKOoGz5sYjYlPJPRvl49L0QR6rrNSXLqA9eeRmPEQpnzOVT5zjyudtlczDB2WExsJ+BeMQ20TAzxvg9sDaXG4gyKwJai9NV2w/0ZNzeRBQ3uGK6qCrRc/22QX0R9TVOQtHiXcbq9ynzmSJ9BIxJxmoUwgXYZxhIc2SrczAFO7eIuewPRqZC8pXLtRP9cUA5neTiWFE9KIwB1YXvjX2F77z94YOc20liMzf2oYl0ehiPfNdOdgxLIn2yUkfo9cpXH5P5G8+lIIuITRCfGXJ1Uea6zIKShlfiiuprHaeJ/DD02nRC7tGbXGd/jeAgfkGcV7H/HsCHWSLfeXgFbT267jjls4ANL5bPMFN/tc4yJ1RiUatYaNPEU6TXutBDEnwFurkta+qOBVnG0LFUMHFi1xgkPv5mlLcVFiv6FFonP6K1kT/MVTYCtMlzJ0FIc0o47CndSV5aWj+7AN7sqaXGqfZEdNpo1o3zdpzAPJjDjcJWnEqzcAiXddFzO5uIZPFxHZOVT2sl8gsX7mQqTk/0pJNtnwdz/7zJKtzsi+lzO1LR5+UZY5ROdjzeZhvvCenZ+LpdMtBBkJ25Gw7uTw/i/n75ovYbE0B1Nyuc2oEe0fBysV9vdy56cMVzXGkqfSrrJU+MA2NFBLEsDd1cJ8B63VTLSrDEvhbeWoDtd65la/476rZO492hb0nBjevUCxXWlGLEK144a3+uNGqZ8m90NXlHVPkD+3fJXzVd/Vn38HdF9yoMR0hKx4+2cM+WsrFiuaeyJpKuHRU7r9hcdKIVnT7T0Ux8909MupDgf51SXZOO4RiBZGwbq3eSVhyjyZQ9PV/Q7EW2Y2rhd3aAJwmcEVKSyRM6GNXiI9nU4W2OWGJF5LzTGYsUMQ+vBHPhVRRGXzLanLlFFkt49EHjoWiKPj6h+Ry375+Nn4hG4v+M3F+v2V54fbKSWQSCyHyMBc95PZnFY4BY4/GecFalTe9vwtanrGgwdacrDOoL75pa5cWXzjfSvhTLcv8yjhLnx0LfgaHkawDYP+SBQ2fu3K0nhhwBZxE+4P5G3xnus/CxYC9Cl9sZfJXPw09abq+PubuC9fjvXW2GyF0CLF39U4QWoaP7sMvP2ZqFV4/Xm1YSfNIFvB++nyV1/tYh8Dyj5CopNJRH7DhwpO3gLtzpDyQnAtKROZtiYmW80RRwNIhEf8llLBso1EIige32dxieJV2CuxBTOgG8afRBaKTiDXUiMG8eVgPSUa5x76WAAOirMmaW9UuzZazj0i6G1Qn01qAcq/Lfi1b8AdcEWdf0guPull2L7c/8T93trDrMU2LK9jlKg1Mju5wiJEKOEeHHpWipp6wTbxC+4xVzxsTm17LUcbhAVj4eHA4JcoF+Pg21x+wBnuus+ngULzuTb+pAMzdFKfpBLje6XTvld8bRDYyK25b1pKL4UXShIp7Xeqk3hWo/qwJ4/8mnV+Cs5JwB5QBzKjQWoHrAzGhJ6V+r8xwKEAZOz2EnUKoJ1azL2vHNhpjdlOuJ0/7x/F18O2y+B2N9KwPPu/5DcuaFN1+u77BCy254JyCknMFhIBwfTMwOwxz4R0KuE65Vc++UQ1t6+2g/sqZ4FD2/BZrHPWv9Ms96s/j5zhzUysPVFQk+a38="},

'swaghq':{
  client:'SwagHQ',kind:'AI reels, social posts, newsletters and content calendar',
  meta:[['Client','SwagHQ, a US store for custom branded apparel and gifts'],['Role','Visual designer, content calendar planner, campaign coordinator'],['Tools','Google Flow, ChatGPT, Adobe Express'],['Deliverables','AI reels, social posts, newsletters, content calendar'],['Audience','Marketing, HR and brand managers, team and event organisers']],
  stats:[['0','photoshoots. Every reel and product visual was generated with AI'],['3','tools: Google Flow, ChatGPT and Adobe Express'],['4','deliverables: reels, social posts, newsletters and the content calendar']],
  overview:'SwagHQ sells branded apparel and gifts to business buyers who plan ahead. I planned the content around products and seasons, then produced super-realistic product reels and visuals with AI, so the brand could post premium-looking content without a single photoshoot.',
  story:{
    Goal:['Consistent, well-timed marketing across social, reels and newsletters, tied to what the store actually sells.'],
    Challenge:['Many products, many moments. Apparel, headwear, drinkware and gifting peak at different times of year.','Premium brands need premium visuals, but every product shoot costs time and money.','Every post, reel and newsletter had to feel like one brand and pass client approval fast.'],
    Approach:['Plan everything in one content calendar by product, season, day and channel.','Write concepts and prompts with ChatGPT, generate realistic product video with Google Flow.','Finish, brand and resize in Adobe Express, then design matching social posts and newsletters.'],
    Outcome:['Super-realistic AI reels that look like real product shoots.','A library of on-brand social posts and newsletters.','A content calendar that kept every channel on time.','A repeatable approval workflow with the client.']
  },
  journey:{title:'How a campaign gets made',goal:'Campaign live',levels:[
    ['Brief','Read the brand, the catalogue and the season. Pick the products to push.',['Research']],
    ['Plan','Slot every idea into the content calendar by product, season, day and channel.',['Content calendar']],
    ['Prompt','Write the concept, the shot list and detailed prompts for each product.',['ChatGPT']],
    ['Generate','Produce super-realistic product reels: the beanie on a model in a park, the tumbler with splashing water.',['Google Flow']],
    ['Brand','Add the logo, headlines and captions, and cut each reel for every format.',['Adobe Express']],
    ['Design','Build the social posts and newsletters that go with each reel.',['Social posts','Newsletters']],
    ['Approve','Share drafts, apply feedback and get sign-off before anything goes live.',['Client review']]
  ]},
  galleryLabel:'Reels, posts and newsletters',
  gallery:[{video:'swag-reel-1.mp4',poster:'swag-reel-1.webp',cap:'AI reel, headwear with your logo. Google Flow, Adobe Express'},{video:'swag-reel-2.mp4',poster:'swag-reel-2.webp',cap:'AI reel, drinkware, your brand everywhere. Google Flow, Adobe Express'},{img:'swag-energy.webp',cap:'Social post, curated gift box'}],
  did:['Content calendar built around products, seasons and days','AI reels and product visuals with Google Flow and ChatGPT','Social posts and newsletters, finished in Adobe Express','Client review and approval, kept on schedule'],
  learned:['Detailed prompts are what make AI video look like a real shoot.','A content calendar turns a large catalogue into a clear, timed plan.','Designing reels, posts and newsletters together builds one journey from feed to inbox to site.']
},

'zimro':{
  client:'Zimro',kind:'Fashion shopping app',
  meta:[['Project','Zimro, a fashion app for men, women and kids'],['Role','UI/UX designer'],['Platform','Mobile app'],['Tools','Figma'],['Scope','Research, problem framing, sitemap, UI design, design system']],
  hero:{visual:'mock',imgs:['zimro-hero.webp']},
  stats:[['32','screens, from sign up to delivery'],['5','shopping problems tackled'],['3','audiences: men, women, kids']],
  overview:'Shopping for clothes should be easy, fun and hassle-free. Zimro puts the latest trends for men, women and kids in one app, with fast discovery, clear product detail and a short path to checkout.',
  story:{
    Goal:['A seamless shopping experience with a wide range, personal recommendations and easy returns.'],
    Challenge:['People order clothes that do not fit because they cannot try them on, which drives returns and cost.','Products that look different from their photos erode trust.','Many carts are abandoned before checkout.'],
    Approach:['Map the five biggest problems and design a fix for each.','Organise the app around Products, Cart and Account so nothing is more than a few taps away.','A dark interface with one sharp accent so the clothes stand out.'],
    Outcome:['A complete app design from onboarding to delivery tracking.','A sitemap and component set ready for build.','A visual system: palette, type and icons.']
  },
  pairs:[
    ['Sizing and fit','Customers struggle to pick the right size, so return rates climb.','Virtual try-on and real reviews','An AR try-on and reviews with photos and fit feedback from other buyers.'],
    ['Product quality doubts','What arrives can look different from the images.','Better product proof','High-resolution images, 360 degree views and a rating and review system.'],
    ['Cart abandonment','Many people add items but never finish.','Shorter path to buy','Cart reminders, limited-time offers and a guest checkout.'],
    ['Slow delivery','Late deliveries frustrate customers and hurt the brand.','Tracked, faster shipping','Reliable tracked shipping with an express option.'],
    ['Slow support','Issues with orders and returns take too long to solve.','Help that is always on','24/7 chat support and an easy help centre with FAQs.']
  ],
  sitemap:{root:'Home',branches:[['Products',['Categories','Collections','Featured','Clearance','Product details','Compare']],['Cart',['Order summary','Shipping method','Payment method','Shipping']],['Account',['Profile','Payment methods','Password','Saved addresses','Order history','Gift cards']],['More',['Blog','Support desk','Social links']]]},
  style:{note:'The system I set for the app.',
    colours:[['Ink','#1D1E27','Dark ground'],['Zimro lime','#C9C52E','Brand accent'],['Action blue','#0172CB','Links and actions'],['Blush','#F1B9B9','Soft highlights'],['Light grey','#EDEDED','Cards'],['White','#FFFFFF','Text on dark']],
    fonts:[['Family','Jost','Large title 32, headline 16, body 16','Jost,system-ui,sans-serif',500]],
    traits:['Clothes first','Dark with one sharp accent','Short path to checkout']},
  galleryLabel:'UI design',
  gallery:[{img:'zimro-ui.webp',cap:'All screens: onboarding and sign-in, home, filter, profile and payments, search and scan, product, cart, checkout and delivery',wide:true,fit:'contain'},{img:'zimro-mock-1.webp',cap:'Home: categories, trending and new arrivals',fit:'contain'},{img:'zimro-mock-2.webp',cap:'Browse and product cards',fit:'contain'}],
  did:['Problem research and framing','Sitemap and user flows','Full UI design in Figma','Colour, type and icon system'],
  learned:['Fit and trust are the real blockers in fashion e-commerce, not choice.','A shallow structure keeps a big catalogue easy to move through.','A dark UI lets product colour do the work.']
},

'shoes-hub':{
  client:'Shoes Hub',kind:'Shoe shopping app',
  meta:[['Project','Shoes Hub, a shoe shopping app across brands'],['Role','UI/UX designer'],['Platform','Mobile app'],['Tools','Figma'],['Scope','Research, problem framing, sitemap, UI design, icon set']],
  hero:{visual:'phones',imgs:['shoes-mock.webp']},
  stats:[['6','buying problems, each with a designed fix'],['20+','custom icons in the set'],['5','main sections in the sitemap']],
  overview:'Buying shoes online is hard when you cannot try them on or be sure they are genuine. Shoes Hub makes browsing, choosing and buying footwear from trusted brands feel simple and safe.',
  story:{
    Goal:['A modern shoe store app with convenient browsing, a wide choice, a clear order and return process, and real engagement.'],
    Challenge:['Shoes that do not fit lead to high return rates.','People worry about counterfeit or poor-quality pairs.','Complicated returns and slow tracking put buyers off.'],
    Approach:['One fix per problem, designed into the flow.','A sitemap from splash to profile that keeps buying within three taps.','A calm, light interface that lets the product photography carry the screen.'],
    Outcome:['A full app design: onboarding, browse, product, cart, orders and profile.','A sitemap, icon set and visual system.']
  },
  pairs:[
    ['Size and fit','Shoes that do not fit come back.','Size guide and fit reviews','A detailed size chart with brand comparisons, plus reviews on size accuracy and comfort.'],
    ['Authenticity worries','Fear of fake or poor-quality pairs.','Verified sellers only','Trusted brands and verified sellers, with an authenticity label on product details.'],
    ['Hard returns','Long, unclear return policies stop people buying.','Simple returns','Easy returns and exchanges with clear refund timelines and free pickup.'],
    ['No order visibility','Slow or vague delivery updates.','Live tracking','Real-time order tracking with SMS and app notifications.'],
    ['Hard to find the right pair','Too many options, no personal help.','Filters and sorting','Filter by size, colour, brand, price, material and occasion, plus Best Sellers and New Arrivals.'],
    ['Slow support','Questions go unanswered.','24/7 support','A dedicated helpline and chat support.']
  ],
  sitemap:{trees:[
    {title:'Entry',tree:['Splash',[['Cookie',[['Onboarding',[['Sign in'],['Sign up']]]]]]]},
    {title:'Home',wide:true,tree:['Home',[['Search'],['Notification'],['Brands'],['Shoes',[['Shoe details'],['Add to cart'],['Buy now']]]]]},
    {title:'Favourite',tree:['Favourite',[['Shoes',[['Shoe details'],['Add to cart'],['Buy now']]]]]},
    {title:'Cart',tree:['Add to cart',[['Shoes',[['Shoe details'],['Add to cart'],['Buy now']]],['Delete']]]},
    {title:'Profile',wide:true,tree:['Profile',[['Order'],['List'],['Buy again'],['Help'],['Settings',[['Log out']]]]]}
  ]},
  style:{note:'The system I set for the app.',
    colours:[['Near black','#171717','Text, primary buttons'],['Ink','#1D1E27','Dark surfaces'],['Denim blue','#7A99C3','Accent'],['Light grey','#EDEDED','Cards'],['White','#FFFFFF','Ground']],
    fonts:[['Family','Manrope','Heading 20 bold, subtitle 13 semibold, title 12 medium','Manrope,system-ui,sans-serif',700]],
    traits:['Product photography first','Trust signals everywhere','Custom icon set']},
  galleryLabel:'UI design',
  gallery:[{img:'shoes-ui.webp',cap:'All screens: splash and onboarding, sign in, home and brands, shoe details, cart, checkout, orders and profile',wide:true,fit:'contain'},{img:'shoes-mock.webp',cap:'Onboarding and browse by brand',fit:'contain'}],
  did:['Problem research and framing','Sitemap and flows','Full UI design in Figma','Icon set, colour and type'],
  learned:['In footwear, fit and authenticity decide the sale.','Clear returns are a selling point, not an afterthought.','A consistent icon set makes a dense app feel simple.']
},

'gym-management':{
  client:'Gym Management',kind:'Gym management app',
  meta:[['Project','A gym management app for owners, trainers and members'],['Role','UI/UX designer'],['Platform','Mobile app'],['Tools','Figma, sketching'],['Scope','Research, wireframes, sitemap, UI design']],
  hero:{visual:'mock',imgs:['gym-mock-1.webp']},
  stats:[['5','owner problems, each with a designed fix'],['3','roles: admin, trainer, member'],['7','sitemap sections, from workouts to diet plans']],
  overview:'Running a gym by hand is overwhelming. This app brings memberships, classes, payments, workouts, diet plans and progress into one place, so owners spend less time on admin and members stay motivated.',
  story:{
    Goal:['Effortless gym management, a better member experience, simple payments, data-driven decisions and a stronger fitness community.'],
    Challenge:['Membership sign-ups and renewals are tracked by hand.','Class scheduling clashes with trainer availability.','Manual billing delays payments.','Members lose motivation without visible progress.'],
    Approach:['Research, sketch, wireframe, then design in Figma.','Separate the app by role: admin, trainer and member.','Turn each owner problem into one clear feature.'],
    Outcome:['A full app design covering admin, workouts, measurements, diet and profile.','A sitemap for every role and a consistent visual system.']
  },
  pairs:[
    ['Complicated membership','Tracking sign-ups, renewals and attendance by hand takes hours.','Automated memberships','Registrations, renewals and attendance tracked in one place.'],
    ['Messy class scheduling','Bookings, trainer availability and capacity are hard to manage.','Seamless scheduling','Trainers and members book and manage sessions with real-time updates.'],
    ['Late, unsafe payments','Manual billing delays payments and loses revenue.','Integrated payments','Secure billing with automated subscription renewals.'],
    ['Low member engagement','Members cannot see their progress and drop off.','Engagement tools','Progress tracking, personal fitness plans and notifications.'],
    ['No reporting','No view of how the business is doing.','Analytics and reports','Real-time insight on performance, attendance and revenue.']
  ],
  sitemap:{trees:[
    {title:'Entry',tree:['Splash',[['Cookie',[['Onboarding',[['Sign in'],['Sign up']]]]]]]},
    {title:'Home',tree:['Home',[['Profile account'],['Workout name']]]},
    {title:'Workout',tree:['Workout',[['Create template'],['Template'],['Start empty workout']]]},
    {title:'Profile',tree:['Profile',[['User details'],['Trainer assigned'],['Subscription details']]]},
    {title:'Measure',wide:true,tree:['Measure',[['Core',[['Weight'],['Body fat percentage']]],['Body part',[['Neck'],['Chest'],['Left bicep'],['More']]]]]},
    {title:'Admin',wide:true,tree:['Admin',[['Equipment',[['Create equipment']]],['Member',[['Past',[['User details']]],['Current',[['User details']]]]],['Trainer',[['List of trainers'],['Active PT members',[['Create diet']]]]]]]},
    {title:'Diet',wide:true,tree:['Diet',[['Calendar'],['Breakfast',[['Create diet'],['Edit diet']]],['Lunch',[['Create diet'],['Edit diet']]],['Dinner',[['Create diet'],['Edit diet']]]]]}
  ]},
  style:{note:'The system I set for the app.',
    colours:[['Power blue','#015CBB','Primary actions'],['Black','#000000','Dark ground'],['Grey','#808080','Secondary text'],['White','#FFFFFF','Text on dark']],
    fonts:[['Family','Manrope','Heading 20 bold, subtitle 13 semibold, title 12 medium','Manrope,system-ui,sans-serif',700]],
    traits:['Built by role','Dark and focused','Progress you can see']},
  galleryLabel:'UI design',
  gallery:[{img:'gym-ui.webp',cap:'All screens: onboarding, member profile and chat, workouts and templates, measurements, admin for equipment, members and trainers, diet plans',wide:true,fit:'contain'},{img:'gym-mock-1.webp',cap:'Workout plan and exercise list',fit:'contain'},{img:'gym-mock-2.webp',cap:'Home, programmes and workout detail',fit:'contain'}],
  did:['Owner and member research','Sketches and wireframes','Role-based sitemap','Full UI design in Figma'],
  learned:['Designing by role keeps a feature-heavy app simple for each person.','Automation is the main value for owners: memberships, schedules and billing.','Visible progress is what keeps members coming back.']
},

'maximum':{
  client:'Maximum Weather Instruments',kind:'AI product imagery',
  meta:[['Client','Maximum Weather Instruments, handcrafted in New Bedford, Massachusetts'],['Role','Visual designer and AI image prompt designer'],['Deliverable','Photoreal blog images of instrument dials'],['Tools','Gemini, ChatGPT, Photoshop']],
  hero:{visual:'full',imgs:['max-hero.webp']},
  stats:[['0','photoshoots needed'],['2','AI tools compared on every image'],['1','repeatable prompt workflow for future articles']],
  overview:'The brand’s Learning Center blog needed a steady stream of images showing its dials. Every dial had to match the real product, and every image had to pass as real photography next to a premium, heirloom-quality brand.',
  story:{
    Goal:['Blog images that look like real product photography, delivered without a photoshoot.'],
    Challenge:['AI tools invent details. Each dial had to match the real face layout, scale markings, numerals, needle and bezel.','The images had to look natural, not generated, to fit a handcrafted brand.'],
    Approach:['Study the real dials closely, then write structured prompts instead of casual descriptions.','Generate with two tools, compare, and refine over several rounds.','Check every image against the real product before delivery.'],
    Outcome:['Photoreal blog images with dial size and design that match the brief.','A repeatable prompt workflow for future articles.']
  },
  steps:[
    ['Reference','Face layout, scale markings, numerals, needle style, bezel finish and proportions.'],
    ['Prompt design','Subject, proportions, materials and finish, camera and light, environment, and realism cues like reflections and texture.'],
    ['Generate and iterate','Gemini and ChatGPT, compared side by side, refined to fix numerals, dial details and lighting.'],
    ['Review','Each image checked against the real product for size, accuracy and naturalness, finished in Photoshop.']
  ],
  gallery:[{img:'max-1.webp',cap:'Dial in a home setting'},{img:'max-2.webp',cap:'Instrument in context'}],
  did:['Reference study of the real dials','Structured prompt system','Generation, comparison and iteration','Quality review and retouching'],
  learned:['Specific prompts (materials, light, camera, proportions) beat short descriptions.','Product accuracy needs iteration. Needles and scale marks take several rounds.','Comparing tools helps, each handles realism differently.']
}

};
