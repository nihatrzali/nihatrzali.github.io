Nihat Rzali --- Personal Portfolio
A personal website for Nihat Rzali, a Computer Engineering student
at ADA University. The portfolio brings together information about me,
my learning journey, projects, journal entries, and selected memories.

The site is built with HTML, CSS, and JavaScript. It does not
require a framework or a build step, and its files are organized so the
website can be hosted as a static site.
Website Pages
  File                                Description
  index.html                        Homepage and main introduction.

  about.html                        About page and personal profile.

  journey.html                      A page about my learning and
personal journey.

  projects.html                     Overview of my projects.

  memories.html                     Gallery of selected memories.

  journal.html                      Journal overview.

  journal-article-1.html            First individual journal article.

  journal-article-2.html            Second individual journal article.

  ai-in-corporate-world.html        Project or topic page about AI in
the corporate world.

  hour-of-code.html                 Project page about Hour of Code.

  logic-gates.html                  Project page about logic gates.

  robotics.html                     Project page about robotics.
lovers-dimension.html             Project page for Lovers Dimension.
Project: Lovers Dimension
The lovers-game/ directory contains the browser build of Lovers
Dimension, including its HTML entry point and supporting build files.
Project Structure
my-portfolio/
├── index.html
├── about.html
├── journey.html
├── projects.html
├── memories.html
├── journal.html
├── journal-article-1.html
├── journal-article-2.html
├── ai-in-corporate-world.html
├── hour-of-code.html
├── logic-gates.html
├── robotics.html
├── lovers-dimension.html
├── README.md
├── .gitignore
├── css/
│   ├── style.css
│   ├── about.css
│   ├── memories.css
│   ├── projects.css
│   ├── project-detail.css
│   └── journal.css
├── js/
│   ├── main.js
│   ├── growth-tree.js
│   ├── journal.js
│   └── project-detail.js
├── images/
│   ├── profile/
│   ├── memories/
│   └── projects/
│       ├── hour-of-code/
│       ├── logic-gates/
│       ├── lovers-dimension/
│       └── robotics/
└── lovers-game/
    ├── index.html
    ├── Build/
    ├── TemplateData/
    └── fix.py
Technologies
- HTML --- page structure and content.
- CSS --- shared styling, page layouts, and responsive
  presentation.
- JavaScript --- interactive features and page-specific behavior.
- Git --- local version control.
Run Locally
You can open index.html directly in a browser. Alternatively, run a
local server from the project folder:
py -m http.server 5500
Then open:
http://127.0.0.1:5500/
Using a local server is recommended because it serves the site through
HTTP and helps relative file paths behave as they will when hosted.
Hosting
The website is a static site and can be deployed using GitHub Pages:
1. Push the project folder to a GitHub repository.
2. Open the repository's Settings.
3. Go to Pages.
4. Select the branch and the root (/) folder as the publishing
   source.
5. Save the settings and wait for GitHub Pages to publish the site.
Keep the relative paths between HTML files, stylesheets, scripts, and
images intact when deploying.
Notes
- No package installation or compilation step is required for the main
  website.
- The lovers-game/ folder contains its own browser build files.
- The .git/ directory is Git's local repository data and is not part
  of the website's public page structure.