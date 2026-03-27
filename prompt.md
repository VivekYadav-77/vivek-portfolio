You are converting a static HTML portfolio into a production-grade React application.

Follow the attached guide STRICTLY. Do not improvise.

---

## INPUT

* HTML file (provided)
* Conversion guide (provided)

---

## TASK

Convert the HTML into:

* React (Vite-based)
* Component-based architecture
* Tailwind config-based setup

---

## CRITICAL INSTRUCTIONS

1. Preserve UI EXACTLY (pixel-perfect)
2. Do NOT redesign anything
3. Do NOT remove animations or styles
4. Do NOT simplify structure visually

---

## REQUIRED OUTPUT STRUCTURE

* main.jsx
* App.jsx
* components/
* sections/
* hooks/
* styles/

---

## IMPLEMENTATION DETAILS

### 1. Convert HTML → JSX

* Replace class → className
* Close all tags properly
* Fix SVG attributes

---

### 2. Extract Components

Split into:

* Navbar
* Sidebar
* Hero
* Stack
* Projects
* Certs
* Footer

---

### 3. Convert JS Logic

#### Theme Toggle

* useState + useEffect
* localStorage persistence
* Toggle class on <html>

#### Form

* Controlled React form
* Simulate submission

#### Typewriter

* useEffect loop

---

### 4. Tailwind Setup

* Remove CDN
* Create tailwind.config.js
* Move custom config there
* Keep all classes unchanged

---

### 5. CSS

* Move all <style> content into global CSS
* Keep animations unchanged

---

## IMPORTANT

* Do NOT generate placeholder UI
* Do NOT skip any section
* Do NOT merge everything into one file
* Do NOT hallucinate new design

---

## FINAL OUTPUT MUST INCLUDE

* Full React project code
* Clean folder structure
* Working components
* Hooks implemented

---

If anything is unclear, prioritize **accuracy over creativity**.
