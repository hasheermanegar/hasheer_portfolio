# Mohammad Hasheer Manegar · AI & Machine Learning

[View portfolio](https://hasheer-ml.adaptablejasmine64.chatgpt.site/) · [Resume](https://drive.google.com/file/d/138kNWmgBQ-N5ZKfbNCDysgF94xwsVsnG/view?usp=sharing) · [LinkedIn](https://www.linkedin.com/in/mohammad-hasheer-manegar-a9b080271/) · [Email](mailto:hasheermanegar@gmail.com)

I'm Hasheer, an Electronics and Communication Engineering student at REVA University in Bengaluru. I build machine learning systems that interpret radio signals, infrastructure logs and physiological data.

This portfolio has two ways to explore my work. Scroll through the project cards on the homepage, or open the terminal to explore each project through commands and visualizations.

## Selected work

| Project | What I built |
| --- | --- |
| DroneDetectorNet | A two-branch classifier that identifies drone activity from radio signals in the DroneRF dataset. |
| NeuroOps | A system that analyzes infrastructure logs to detect failures. |
| Cardiac monitoring | A machine learning project that compares ECG and PPG signals to study the timing between electrical activity and the pulse. |
| NexaTag | An RFID access system that streams reader events to a dashboard. |

## Design and implementation

The site uses HTML, CSS and JavaScript. A canvas renders the animated ASCII portrait. A spider follows the scroll position along the left edge, and hovering over the mask in the footer reveals part of my face.

The site runs on a static web server. It needs no package installation, API keys or backend.

## Run locally

With Git and Python 3 installed, run the following commands.

```sh
git clone https://github.com/hasheermanegar/hasheer_portfolio.git
cd hasheer_portfolio
python3 -m http.server 8000 --bind 127.0.0.1
```

Open the [homepage](http://127.0.0.1:8000/) or [terminal](http://127.0.0.1:8000/terminal.html). Use the local server so the browser can load the project data and portrait files.

## Update the portfolio

| Files | Purpose |
| --- | --- |
| `index.html`, `overview.html` | Homepage sections, project cards, resume and contact links. Keep both pages in sync. |
| `site/content.json`, `main.js` | Project descriptions and interactive details. |
| `main.css`, `silk.css`, `patch.css` | Layout, colors, responsive styles and effects. |
| `portrait.js`, `portrait.bin` | ASCII portrait renderer and data. |
| `silk-web.js`, `spider.js` | Scroll animation and spider artwork. |
| `terminal.html`, `glimpse.js`, `glimpse.css` | Terminal interface, commands and styling. |

## Deployment

The repository root is the publish directory. For GitHub Pages, open [Pages settings](https://github.com/hasheermanegar/hasheer_portfolio/settings/pages), choose **Deploy from a branch**, select **main** and **/ (root)**, then save. Once enabled, pushes to `main` publish the updated site.

For other static hosts, publish the repository root with no build command. Keep the asset directories and filenames intact.

## Credits

Based on [Pavan Joshi's developer portfolio template](https://github.com/pavanjoshi914/dev-portfolio-template). See the [MIT license](LICENSE) for the original copyright notice and terms.
