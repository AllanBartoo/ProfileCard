# 🚀 Frontend Wizards — Stage 1B Task  
## Profile Card Component (Accessible & Testable)

This project is a responsive, accessible **Profile Card** built using **HTML, CSS, and vanilla JavaScript**. It follows semantic HTML practices and includes `data-testid` attributes for automated testing.

## 🧩 Features Implemented

### ✅ Required Elements (with `data-testid`)

| Element | Description | data-testid |
|--------|-------------|------------|
| Profile Card Container | Root wrapper | `test-profile-card` |
| User Name | Displays name | `test-user-name` |
| Biography | Short description | `test-user-bio` |
| Current Time | Epoch time in ms | `test-user-time` |
| Avatar Image | User profile image | `test-user-avatar` |
| Social Links | Container for links | `test-user-social-links` |
| Individual Socials | e.g. Twitter | `test-user-social-twitter` |
| Hobbies | List of hobbies | `test-user-hobbies` |
| Dislikes | List of dislikes | `test-user-dislikes` |

---

## 🏗️ Structure & Semantics

The project uses semantic HTML elements:

- `<article>` → Profile card container  
- `<header>` / `<h2>` → User name  
- `<p>` → Biography  
- `<figure>` + `<img>` → Avatar  
- `<nav>` / `<ul>` → Social links  
- `<section>` → Hobbies & Dislikes  

---

## ♿ Accessibility Features

- ✅ Meaningful `alt` text for avatar  
- ✅ Keyboard navigable (Tab + Enter support)  
- ✅ Visible focus states for interactive elements  
- ✅ WCAG AA color contrast  
- ✅ `aria-live="polite"` for dynamic time updates  
- ✅ All links include accessible names  

---

## 📱 Responsiveness

- Mobile-first design  
- Flexbox layout adapts across:
  - 📱 Mobile → stacked layout  
  - 💻 Desktop → avatar + content side-by-side  
- Handles long text gracefully (wraps without breaking layout)

---

## ⏱️ Time Implementation

- Uses `Date.now()` to display epoch time in milliseconds  
- Updates every **1 second (1000ms)** using `setInterval`  
- Ensures accuracy within acceptable rendering delay  

---

## 🔗 Social Links Behavior

- Open in new tabs using:
  ```html
  target="_blank" rel="noopener noreferrer"

## 📦 Installation
1. Clone the repository:
    ```bash
    git clone

2. Open the folder
    ```bash
    cd Profile-Card