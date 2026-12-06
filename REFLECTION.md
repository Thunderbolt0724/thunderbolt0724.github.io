# MIS 3305 Portfolio Website Reflection

**Author:** Kenny Yip (`Thunderbolt0724`)  
**Institution:** Baylor University — Baylor Business Scholars (Class of 2029)  
**Course:** MIS 3305  
**Project:** AI-Assisted Personal Portfolio Website  

## Development Process

Designing and building my personal portfolio website for MIS 3305 gave me the opportunity to treat a class assignment like a real professional launch. I began by translating the grading rubric into a clear specification of required sections, static hosting constraints, and user-experience goals. Because GitHub Pages serves static files exclusively, every interactive element had to run cleanly on the client side using HTML5, CSS3, and vanilla JavaScript without any database or backend server.

I structured the site around how a recruiter, professor, or consulting peer scans a portfolio. Above the fold, the homepage pairs my portrait headshot with my academic focus at Baylor University—Finance, Management Information Systems, and Supply Chain Management—alongside direct actions to explore projects, download my official PDF resume, or open the interactive portfolio assistant. Below the hero, structured sections present my background, interests, career goals, Baylor Business Scholars honors, technical certifications, filterable project case studies, internship and nonprofit experience, and contact links.

## Creative Choices

Rather than using a generic template, I built a cohesive visual identity suited to an analytical business and systems portfolio. I selected a high-contrast slate-and-indigo theme with cyan accents, geometric sans-serif typography (`Plus Jakarta Sans` and `Inter`), and monospace tags (`JetBrains Mono`) for metrics and dates. Integrating my professional headshot alongside custom SVG project visuals created consistent visual polish while keeping asset sizes lightweight and reliable.

To go beyond a basic static page while respecting the no-backend constraint, I added two client-side features. First, visitors can toggle between dark and light themes with preferences saved in `localStorage` and initialized from system settings. Second, I built an "Ask Kenny's Portfolio" dialog accessible via a hero button or `Ctrl+K`. Using deterministic client-side keyword matching and suggested prompt chips, it answers visitor questions about my Baylor education, Odoo 17 and Smartsheet internships, *Wags For Tags* nonprofit leadership, certifications, and contact information without exposing API keys or relying on a server.

## Challenges and Problem-Solving

One early challenge during live deployment was debugging a broken hero graphic when transitioning from placeholder SVGs to live GitHub Pages hosting. Testing the deployed site revealed an XML entity error (`&bull;` instead of `&#8226;`) in an initial SVG asset, which reminded me to always inspect live rendered output rather than assuming local markup will behave identically everywhere. Replacing the hero graphic with my properly cropped headshot (`object-fit: cover` and `object-position: center top`) and adjusting the four project cards from a three-column grid to a balanced two-by-two layout resolved visual alignment issues across screen sizes.

A second challenge was balancing rich resume content—spanning two internships, *Wags For Tags* 501(c)(3) operations, Consulting Group at Baylor, and guest-relations roles—with clean scannability and mobile usability. I solved this by keeping cards concise while moving deeper metrics (such as 12,000 SKUs, 360 facilities, 480 consolidated contracts, and 10,000+ distributed pet ID tags) into expandable case-study modals and organizing navigation into a responsive mobile drawer below 960 pixels. I also added semantic landmarks, a skip-to-content link, `aria-expanded` and `aria-pressed` states, `Escape` dismissal, and `prefers-reduced-motion` rules for accessibility.

## AI Integration and Responsible Use

AI tools accelerated my workflow during layout ideation, CSS grid refinement, accessibility auditing, and content synthesis from my resume. Just as I integrated Claude Enterprise into inventory replenishment workflows during my Operations Internship, I approached AI in this project as a structured co-pilot rather than an unverified autopilot. I reviewed every generated line of HTML, CSS, and JavaScript, verified that all metrics matched my actual resume, kept the site's interactive assistant 100% client-side, and tested the live GitHub Pages deployment across desktop and mobile viewports.

## Lessons Learned

Building and deploying `thunderbolt0724.github.io` reinforced three lasting lessons. First, clean semantic structure makes responsive layout adjustments and interactive JavaScript far easier to maintain. Second, real-world testing on the live URL catches subtle issues—like asset paths, XML syntax, and grid balance—that static file checks can miss. Finally, combining technical execution with clear documentation and responsible AI verification produces work I can confidently share with recruiters and professors alike.
