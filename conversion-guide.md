# React Conversion Guide (STRICT MODE)

## Objective

Convert a static HTML + Tailwind + JS portfolio into a **clean, production-ready React (Vite) project**.

---

## NON-NEGOTIABLE RULES

1. ❌ DO NOT change UI, layout, spacing, animations, or styling.
2. ❌ DO NOT redesign anything.
3. ❌ DO NOT remove any section.
4. ❌ DO NOT simplify logic unless explicitly instructed.
5. ✅ Output must look **pixel-identical** to original HTML.

---

## TECH STACK

* React (latest)
* Vite
* TailwindCSS (config-based, NOT CDN)
* No jQuery / No direct DOM manipulation

---

## ARCHITECTURE RULES

### 1. Componentization (MANDATORY)

Break UI into reusable components:

* Navbar
* Sidebar
* HeroSection
* StackSection
* ProjectsSection
* CertsSection
* Footer
* ContactForm

Each section MUST be its own component.

---

### 2. Folder Structure

src/
├── components/
├── sections/
├── hooks/
├── styles/
├── App.jsx
├── main.jsx

---

### 3. Tailwind Rules

* REMOVE CDN usage
* MOVE config into tailwind.config.js
* Keep ONLY used colors/utilities
* Preserve all classNames exactly

---

### 4. JavaScript Conversion Rules

#### ❌ FORBIDDEN:

* document.getElementById
* querySelector
* addEventListener (direct DOM)

#### ✅ REQUIRED:

* useState
* useEffect
* custom hooks

---

### 5. Logic Mapping

| Feature       | React Implementation |
| ------------- | -------------------- |
| Theme Toggle  | useState + useEffect |
| Form Handling | Controlled inputs    |
| Typewriter    | useEffect + state    |
| Animations    | Keep CSS only        |

---

### 6. Theme System

* Must toggle `dark` and `light` class on `<html>`
* Persist using localStorage
* No inline JS scripts

---

### 7. Styling Rules

* Keep ALL Tailwind classes unchanged
* Keep ALL custom CSS (move to index.css or global.css)
* Preserve animations exactly

---

### 8. SVG + Assets

* Keep inline SVG as JSX
* Convert attributes:

  * class → className
  * stroke-width → strokeWidth

---

### 9. Forms

* Convert to controlled React form
* Keep UI identical
* Simulate submit (no backend needed)

---

### 10. Code Quality

* No monolithic file
* No inline scripts
* No duplicated logic
* Clean imports

---

## OUTPUT EXPECTATION

The final result must be:

* Pixel-perfect clone
* Fully functional
* Clean React architecture
* No console errors
* No unused code

---

## FAILURE CONDITIONS

If any of these happen, the output is INVALID:

* UI mismatch
* Missing section
* Inline JS remains
* Tailwind CDN still used
* No component structure

---

## SUCCESS CONDITION

"Exact UI + Clean React Architecture"

---
