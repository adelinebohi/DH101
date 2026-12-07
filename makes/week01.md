# Week 1 – Make 1: Portfolio Website

## The Artifact

For Week 1's Critical Make (**Make 1: Portfolio Website**), I designed and built this **DH 101: Critical Making & Digital Humanities** digital portfolio to document my weekly critical makes, process notes, AI interaction logs, theoretical reflections, and Curriculum Vitae across the semester.

<div style="background: var(--bg-surface-subtle); padding: 1.5rem; border-radius: 14px; border: 1px solid var(--border-subtle); box-shadow: var(--shadow-sm); margin: 1.75rem 0;">
  <h3 style="margin-top: 0; color: var(--text-primary);">🌐 Live DH101 Portfolio Architecture</h3>
  <p style="color: var(--text-secondary); margin-bottom: 1rem;">
    A zero-dependency static web application built with semantic HTML5, custom CSS variables for pastel light/dark themes, and modular JavaScript rendering Markdown artifacts directly in the browser.
  </p>
  <ul style="margin-bottom: 1.25rem; color: var(--text-primary);">
    <li><strong>Weekly Makes &amp; Reflections:</strong> Dedicated tabs organizing Weeks 1–14 chronologically, linking process documentation with 200–300 word critical reflections.</li>
    <li><strong>Pastel Aesthetic &amp; Dark Mode:</strong> Dual-theme design system prioritizing readable contrast and visual clarity.</li>
    <li><strong>CV &amp; Course Pages:</strong> Integrated Curriculum Vitae with print/PDF export alongside foundational statements on AI usage, sustainability, and accessibility.</li>
    <li><strong>AI Use Log:</strong> Provenance tracker documenting generative prompts, model outputs, and human editorial decisions.</li>
  </ul>
  <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
    <a href="#home" class="btn-secondary" style="font-size: 0.85rem; padding: 0.4rem 0.9rem; text-decoration: none;">🏠 View Home Roadmap</a>
    <a href="#cv" class="btn-secondary" style="font-size: 0.85rem; padding: 0.4rem 0.9rem; text-decoration: none;">🎓 View CV Tab</a>
    <a href="https://github.com/adelinebohi/DH101" target="_blank" rel="noopener" class="btn-secondary" style="font-size: 0.85rem; padding: 0.4rem 0.9rem; text-decoration: none;">💻 View GitHub Repository &rarr;</a>
  </div>
</div>

## Process Notes

1. **Structure & Information Architecture**:
   - Organized the portfolio into six primary views (`Home`, `Makes`, `Reflections`, `Pages`, `AI Log`, and `CV`) backed by individual Markdown files (`makes/`, `reflections/`, `pages/`) and a synchronized local data store (`js/content-data.js`) so the site works seamlessly both on GitHub Pages and offline.
2. **Design System & Accessibility**:
   - Crafted a soft pastel color palette paired with a full dark mode toggle (`data-theme="dark"`), responsive grid layouts, and keyboard-accessible tab navigation.
3. **Critical Making Approach**:
   - Building the portfolio from scratch instead of relying on an opaque template made the structure, styling, and content pipeline transparent and modifiable as new makes were added throughout the semester.

## Reflection

> **Reflect 1:** *What counts as “making” in the age of AI? What might be gained/lost when machines participate in making?*

*(Add your reflection response to this prompt here or in reflections/week01.md)*

## Attribution & AI Use

- **Tools Deployed:** HTML5, CSS3, Vanilla JavaScript, GitHub Pages, Markdown, and generative AI coding assistance.
- **What AI Generated:** Initial responsive scaffolding, pastel light/dark CSS variable tokens, and Markdown parser utilities.
- **Human Authorship & Critical Decision:** Selecting the pastel visual direction, requiring a dedicated CV tab, organizing the course weeks and make numbering, and authoring and curating all portfolio artifacts and reflections.
