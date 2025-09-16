# react-router-adv (Advanced React Router Example)

A full-stack demo that showcases **React Router v6+** features with a small **Node.js/Express** backend.

- **Frontend (React):** Lists events and supports **Add / Edit / Delete** with `loader`/`action` APIs, nested routes, and error boundaries.
- **Backend (Express):** Simple REST endpoints for events + a newsletter signup.

---

## 🚀 Features

- 📜 **List Events** (`/events`)
- 🔎 **Event Detail** (`/events/:id`)
- ➕ **Add Event** (`/events/add`)
- ✏️ **Edit Event** (`/events/:id/edit`)
- 🗑️ **Delete Event** (form action from detail/edit)
- 📰 **Newsletter Signup** (`/newsletter`)
- 🔗 **React Router Advanced**
  - Nested routes & layout routes
  - `loader` for data fetching
  - `action` for POST/PATCH/DELETE
  - ErrorElement for route-level errors
  - Programmatic nav with `useNavigate`

---



## 📂 Project Structure 
-backend
    -app.js
    data
        --event.js  
    routes
        events.js    
-frontend
    App.js
    components
        PageContent
        MainNavigation
        EventList
        EventItem
        EventForm
        EventNavigation
        NewsletterSignup
    pages
        Home
        Layout
        ErrorPage
        Newsletter
        Events
            List
            Detail
            Add
            Edit