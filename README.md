# Chronicle | A Simple Blog Space

Chronicle is a sleek, minimal, high-quality blog website prototype built with pure HTML, CSS, and modern JavaScript.

## Features

- **Rich Visuals & Responsive Design**: Crafted with custom variables for dark/light themes, sleek card layouts, blurred navigation elements, and fluid typography.
- **Dynamic Post Feed**: Renders blog entries dynamically on launch.
- **Category Filtering**: Seamless switching between categories like Technology, Design, and Lifestyle.
- **Real-time Search**: Search blog posts instantly by title, author, or excerpt.
- **Light/Dark Mode Toggle**: Persistent dark mode toggler adjusting to system preferences and storing choices in `localStorage`.
- **New Story Creator**: Integrates native HTML `<dialog>` element for an overlay post form with validation, saving entries directly to `localStorage`.
- **Smooth Transitions**: Micro-interactions, hover scaling, and keyframe slide-up/fade-in animations.

## Technical Details

- **Semantic HTML5**: Native elements like `<header>`, `<main>`, `<section>`, and `<dialog>`.
- **Responsive Layout**: Designed mobile-first utilizing CSS Grid, Flexbox, and Container Query styling principles.
- **Vanilla Javascript**: No complex frameworks or visual engines, prioritizing raw performance and standard compliance.
- **XSS Prevention**: Safe entity escaping of user inputs before rendering card contents.

## Running Locally

1. Simply clone the repository or navigate to this workspace folder.
2. Open `index.html` in any web browser of your choice.