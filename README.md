:: {align="center"}
# Nihat Rzali

### Personal Portfolio

**Computer Engineering Student · ADA University**

*A digital space for my projects, ideas, learning journey, and the
moments behind them.*

[About](#-explore-the-website) · [Projects](#-featured-projects) ·
[Structure](#-project-structure) · [Run Locally](#-run-locally) ·
[Deployment](#-deployment)
:::✦ About the Website
Welcome to my personal portfolio!

This website is more than a collection of project links. It is a place
where I bring together the things I create, the topics I explore, the
experiences I collect, and the progress I make as a Computer Engineering
student.

The portfolio is designed as a multi-page website with dedicated
sections for my introduction, personal journey, projects, memories, and
journal. It also includes individual project pages, allowing each work
to have its own space and presentation.

The website is built with HTML, CSS, and JavaScript. Its structure
is intentionally straightforward: there is no framework or build process
required to run the main website.
✦ Explore the Website
  Page                                What you'll find
  index.html                        The homepage: the main introduction
and starting point of the
portfolio.

  about.html                        More about me, my background, and
the person behind the projects.

  journey.html                      A dedicated space for presenting my
journey and development over time.

  projects.html                     An overview of projects and work
collected in the portfolio.

  memories.html                     A visual gallery for selected
memories and experiences.

  journal.html                      The journal overview, bringing
written entries together in one
place.

  journal-article-1.html            A standalone journal article.
journal-article-2.html            Another standalone journal article.
Individual project pages
The portfolio also gives selected projects their own pages instead of
presenting everything in a single list.

  Page                           Project
  ai-in-corporate-world.html   AI in the Corporate World
hour-of-code.html            Hour of Code
logic-gates.html             Logic Gates
robotics.html                Robotics
lovers-dimension.html        Lovers Dimension
✦ Featured Projects
Lovers Dimension
Lovers Dimension is represented both as a project page in the
portfolio and as a separate browser game build.
- lovers-dimension.html --- the portfolio page for the project.
- lovers-game/ --- the game build and its supporting files.
- lovers-game/index.html --- the browser entry point.
- lovers-game/Build/ --- build output.
- lovers-game/TemplateData/ --- supporting template assets.
- lovers-game/fix.py --- a Python utility included with the game
  files.
Keeping the game build in its own directory separates its files from the
main portfolio and makes the project easier to maintain.
✦ Project Structure
my-portfolio/
│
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
│
├── css/
│   ├── style.css
│   ├── about.css
│   ├── memories.css
│   ├── projects.css
│   ├── project-detail.css
│   └── journal.css
│
├── js/
│   ├── main.js
│   ├── growth-tree.js
│   ├── journal.js
│   └── project-detail.js
│
├── images/
│   ├── profile/
│   ├── memories/
│   └── projects/
│       ├── hour-of-code/
│       ├── logic-gates/
│       ├── lovers-dimension/
│       └── robotics/
│
├── lovers-game/
│   ├── index.html
│   ├── Build/
│   ├── TemplateData/
│   └── fix.py
│
├── .gitignore
└── README.md
✦ How the Code Is Organized
The project uses a simple separation of responsibilities to keep the
website manageable as more content and pages are added.
HTML --- Content and page structure
Each main section has its own HTML file. This keeps the homepage,
personal information, projects, memories, and journal separate rather
than placing the entire website in one document.

Individual project pages also have their own HTML files, so
project-specific content can be presented independently.
CSS --- Shared design and page-specific styling
The css/ directory contains the stylesheets:

  Stylesheet             Purpose
  style.css            Shared website styling.
about.css            About page styling.
memories.css         Memories page styling.
projects.css         Projects overview styling.
project-detail.css   Individual project page styling.
journal.css          Journal page styling.

This arrangement makes it possible to maintain a common visual
foundation while keeping page-specific styles separate.
JavaScript --- Interactive behavior
The js/ directory contains the website's JavaScript files:

  File                  Area
  main.js             Main website scripts and shared interactions.
growth-tree.js      Growth Tree feature.
journal.js          Journal-related behavior.
project-detail.js   Individual project page behavior.
Images --- Visual assets
The images/ directory keeps visual assets separate from the page code.
- profile/ --- profile and personal visual assets.
- memories/ --- images used for the memories section.
- projects/ --- images organized by project.
Project images are grouped into their own folders, making it easier to
find and update assets without mixing them together.
✦ Technologies
  Technology                          Role in the project
  HTML5                           Structures the website's pages and
content.

  CSS3                            Controls layout, styling, and
presentation.

  JavaScript                      Adds interactive and page-specific
behavior.

  Python                          Used by the fix.py utility
included in the Lovers Dimension
build folder.
Git                             Tracks changes to the project.
No framework, package manager, or compilation step is required to run
the main portfolio website.
✦ Run Locally
You can run the portfolio on your computer in a few simple steps.

1. Clone the repository
git clone <repository-url>
2. Open the project folder
cd my-portfolio
3. Start a local server

If Python is installed, run:
py -m http.server 5500
4. Open the website

Visit:
http://127.0.0.1:5500/
You can also open index.html directly in your browser. Using a local
server is recommended because it serves the project over HTTP and more
closely matches a hosted website.
✦ Deployment
The main portfolio is a static website, so it can be hosted with
GitHub Pages.
1. Create a repository on GitHub.
2. Push the project files to the repository.
3. Open the repository's Settings.
4. Select Pages from the sidebar.
5. Under the build and deployment settings, choose Deploy from a
   branch.
6. Select the branch containing the website and choose the root folder
   (/).
7. Save the settings and wait for GitHub Pages to publish the site.
Once published, GitHub Pages will provide a public website URL.

Important: Keep the existing folder structure and relative paths
intact. The HTML pages, CSS files, JavaScript files, and images depend
on those paths to load correctly.
✦ Development Notes
- Keep shared styles in style.css and page-specific styles in their
  corresponding stylesheets.
- When adding a new project, create its page and place its visual
  assets in a dedicated folder under images/projects/.
- When adding a new journal entry, keep the article page and its link
  in the journal section consistent.
- Use relative paths for local assets and internal page links so the
  website remains portable.
- Keep the Lovers Dimension browser build inside lovers-game/ rather
  than mixing its build files with the main website.
✦ What's Next
This portfolio is a continuing project. As I learn, build, and take on
new challenges, I want this website to grow with me.

Future updates can include new projects, more journal entries,
additional memories, and improvements to the way the website presents my
work and progress.
::: {align="center"}
**Built with curiosity, creativity, and a love for learning.**

*Nihat Rzali · Personal Portfolio*
:::