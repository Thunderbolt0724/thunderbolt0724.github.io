# MIS 3305 Portfolio Website Reflection

**Author:** Kenny Yip (`Thunderbolt0724`)  
**Course:** MIS 3305  
**Project:** AI-Assisted Personal Portfolio Website  

## Development Process

Designing and building my personal portfolio website for MIS 3305 gave me the opportunity to treat a class assignment like a real product launch. I started by translating the grading rubric into a clear checklist of user needs and technical constraints. Because the website is hosted on GitHub Pages, every feature had to run exclusively on the client side using HTML, CSS, and JavaScript without any database or backend server.

I planned the information architecture around how a recruiter, professor, or peer reviews a portfolio. Above the fold, the homepage introduces my name, Management Information Systems (MIS) focus, and direct calls to action for viewing projects, downloading a formatted PDF resume, or launching an interactive assistant. Below that, dedicated sections organize my background, interests, career goals, education, technical and business skills, filterable projects, applied experience, and contact links.

## Creative Choices

Rather than relying on a heavy template or plain static text, I aimed for a clean, cohesive visual identity tailored to an MIS student who bridges business analysis and technology. I chose a high-contrast slate-and-indigo palette paired with cyan accents, geometric sans-serif headings (`Plus Jakarta Sans` and `Inter`), and monospace metadata labels (`JetBrains Mono`). To make sure the site renders reliably without broken external image URLs, I created custom vector SVG illustrations for my monogram card and each project preview.

To satisfy the emerging technology requirement in a meaningful, constraint-respecting way, I built two interactive client-side features. First, visitors can toggle between dark and light themes with their preference saved in `localStorage` and initialized from system settings. Second, I implemented an "Ask Kenny's Portfolio" dialog accessible from both the hero section and a `Ctrl+K` shortcut. It uses deterministic client-side matching and quick-prompt chips to answer questions about my skills, coursework, projects, and contact information without calling an external API or exposing credentials.

## Challenges and Problem-Solving

The first challenge was ensuring that interactive features stayed lightweight, accessible, and completely static. Adding modals, project category filters, and a mobile navigation drawer introduces usability risks if keyboard users or screen readers cannot operate them smoothly. I addressed this by adding a skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), `aria-expanded` and `aria-pressed` states, `Escape` key dismissal, focus restoration when closing dialogs, and `prefers-reduced-motion` CSS rules.

A second challenge was balancing desktop density with mobile readability. Multi-column grids for skills, projects, and contact details can feel cramped on narrow screens. Using CSS Grid media queries at the 960px breakpoint, I collapsed multi-column layouts into single-column stacks and replaced desktop navigation links with a dedicated mobile drawer. Testing the PDF resume download also required verifying that the repository contained an actual valid PDF file with matching relative paths rather than a broken placeholder link.

## AI Integration and Responsible Use

Artificial intelligence played an assistive role throughout ideation, drafting, and code review. I used AI to brainstorm section layouts, refine concise descriptions for MIS projects, draft responsive CSS grid patterns, and double-check WCAG accessibility attributes. At the same time, I practiced responsible AI use by treating generated suggestions as starting drafts rather than unquestioned truth.

Every piece of code and copy was reviewed for accuracy, clarity, and compliance with project rules. For example, I ensured the interactive portfolio assistant operates deterministically in the browser rather than embedding risky third-party API keys in public client-side JavaScript. I also carefully checked that all sample placeholders were clearly documented so that personal details—such as university name, graduation date, email address, LinkedIn URL, and resume contents—can be verified and customized before final submission.

## Lessons Learned

This project reinforced three practical lessons. First, strong structure and semantic HTML make styling, responsiveness, and JavaScript interactivity far simpler to maintain. Second, thoughtful micro-interactions—such as one-click email copying, project filtering, and keyboard shortcuts—elevate a static website into an engaging user experience without requiring complex infrastructure. Finally, pairing AI tools with human judgment, iterative testing, and clear documentation leads to cleaner, more trustworthy technology deliverables.
