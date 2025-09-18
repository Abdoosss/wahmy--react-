# 🍔 Wahmy - Premium Food Ordering Web Application

A modern, responsive food ordering web application built with React, featuring a beautiful UI, user authentication, shopping cart functionality, and dark/light theme support.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Application Architecture](#application-architecture)
- [Component Details](#component-details)
- [Data Management](#data-management)
- [Styling & Theming](#styling--theming)
- [User Authentication](#user-authentication)
- [Shopping Cart & Wishlist](#shopping-cart--wishlist)
- [Routing System](#routing-system)
- [Responsive Design](#responsive-design)
- [Performance Optimizations](#performance-optimizations)
- [Development Scripts](#development-scripts)
- [Browser Support](#browser-support)
- [Future Enhancements](#future-enhancements)

## 🎯 Overview

Wahmy is a full-featured food ordering platform that allows users to browse, search, and order food items with a modern, intuitive interface. The application includes user authentication, personalized shopping carts, wishlist functionality, and a comprehensive product catalog.

### Key Highlights
- **Modern React Architecture**: Built with React 19.1.1 and Vite for optimal performance
- **Responsive Design**: Seamless experience across desktop, tablet, and mobile devices
- **Dark/Light Theme**: Automatic theme detection with manual toggle option
- **User Authentication**: Complete signup/login system with localStorage persistence
- **Shopping Cart**: Add/remove items with quantity management
- **Wishlist**: Save favorite items for later purchase
- **Search & Filter**: Real-time product search and category filtering
- **Smooth Animations**: Framer Motion animations for enhanced UX

## ✨ Features

### Core Functionality
- **Product Catalog**: Browse burgers, chicken, vegetarian options, and sides
- **Search System**: Real-time search across product titles and descriptions
- **Category Filtering**: Filter products by type (All, Burgers, Chicken, Vegetarian, Sides)
- **User Authentication**: Sign up and login with email/password
- **Shopping Cart**: Add items, manage quantities, view totals
- **Wishlist**: Save favorite items for future purchase
- **Theme Toggle**: Switch between light and dark modes
- **Responsive Navigation**: Mobile-friendly hamburger menu

### User Experience
- **Smooth Animations**: Page transitions and component animations
- **Loading States**: Optimized image loading with lazy loading
- **Error Handling**: Comprehensive error boundaries
- **Accessibility**: ARIA labels and keyboard navigation support
- **Performance**: Optimized bundle size and fast loading times

## �� Technology Stack

### Frontend Framework
- **React 19.1.1**: Latest React with concurrent features
- **Vite 7.1.2**: Fast build tool and development server
- **JavaScript (ES6+)**: Modern JavaScript features

### Styling & UI
- **Tailwind CSS 4.1.13**: Utility-first CSS framework
- **Framer Motion 12.23.12**: Animation library for smooth transitions
- **Lucide React 0.544.0**: Beautiful, customizable icons
- **Swiper 12.0.1**: Touch slider component for hero section

### Development Tools
- **ESLint 9.33.0**: Code linting and formatting
- **@vitejs/plugin-react**: React plugin for Vite
- **TypeScript Types**: Type definitions for React and React DOM

## 📁 Project Structure

```
my-project/
├── public/                     # Static assets
│   └── vite.svg               # Vite logo
├── src/                       # Source code
│   ├── assets/                # Images and media files
│   │   ├── 1.jpg             # Product images
│   │   ├── 2.jpg
│   │   ├── 3.jpg
│   │   ├── 5.jpg
│   │   ├── 6.jpg
│   │   ├── 7.png
│   │   ├── react.svg
│   │   ├── Screenshot 2025-09-15 123543.png  # Logo
│   │   └── Vector 1.png
│   ├── components/            # Reusable UI components
│   │   ├── BestSeller.jsx    # Best seller products section
│   │   ├── Drawer.jsx        # Side drawer for cart/wishlist
│   │   ├── ErrorBoundary.jsx # Error handling component
│   │   ├── Footer.jsx        # Site footer
│   │   ├── Header.jsx        # Navigation header
│   │   ├── Hero.jsx          # Hero slider section
│   │   ├── IceCreamRed.jsx   # Special ice cream section
│   │   ├── ProductCard.jsx   # Individual product display
│   │   ├── PromoMarquee.jsx  # Scrolling promotional text
│   │   ├── Section.jsx       # Generic section wrapper
│   │   └── SectionIndulgence.jsx # Indulgence products section
│   ├── contexts/             # React Context providers
│   │   └── ThemeContext.jsx  # Dark/light theme management
│   ├── data/                 # Static data files
│   │   ├── categories.js     # Product categories
│   │   └── products.js       # Product catalog
│   ├── hooks/                # Custom React hooks
│   │   └── useMiniRouter.js  # Hash-based routing
│   ├── App.jsx               # Main application component
│   ├── index.css             # Global styles and CSS variables
│   └── main.jsx              # Application entry point
├── pages/                    # Page components
│   ├── About.jsx            # About page
│   ├── Auth.jsx             # Authentication page
│   ├── Contact.jsx          # Contact page
│   ├── Home.jsx             # Home page
│   └── Menu.jsx             # Menu page
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
├── eslint.config.js         # ESLint configuration
└── README.md               # This file
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Lint Code
```bash
npm run lint
```

## 🏗 Application Architecture

### Component Hierarchy
```
App (Root)
├── ThemeProvider (Context)
├── ErrorBoundary
├── Header
│   ├── Logo
│   ├── Search & Filter
│   ├── Theme Toggle
│   ├── User Auth
│   └── Cart/Wishlist Icons
├── Main Content (Route-based)
│   ├── Home Page
│   │   ├── Hero Slider
│   │   ├── Promo Marquee
│   │   ├── Section Indulgence
│   │   ├── Best Seller
│   │   ├── Ice Cream Section
│   │   └── Product Grid
│   ├── Menu Page
│   ├── About Page
│   ├── Contact Page
│   └── Auth Page
├── Drawer 