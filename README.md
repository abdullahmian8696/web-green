# Urban Jungle Co. - Plant E-commerce Landing Page

A pixel-faithful, responsive React landing page that replicates the design and functionality of the Urban Jungle Co. plant e-commerce website. Built with React, TypeScript, TailwindCSS, and React-Bootstrap.

## 🌿 Features

- **Responsive Design**: Mobile-first approach with TailwindCSS breakpoints
- **Modern UI**: Clean, plant-themed design with smooth animations
- **TypeScript**: Full type safety throughout the application
- **Component-Based**: Modular React components with proper prop typing
- **Accessibility**: ARIA labels, semantic HTML, and keyboard navigation
- **Performance**: Lazy loading, optimized images, and efficient rendering
- **Interactive Elements**: Product modals, carousel testimonials, and smooth scrolling

## 🚀 Tech Stack

- **React 19** with TypeScript
- **TailwindCSS 4** for utility-first styling
- **React-Bootstrap 2** for UI components
- **React Icons** for iconography
- **Vite** for fast development and building
- **Axios** for API calls (ready for backend integration)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd web-green
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application.

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── Header.tsx       # Navigation header with mobile menu
│   ├── Hero.tsx         # Hero section with CTA
│   ├── Features.tsx     # Service features row
│   ├── Products.tsx     # Product grid with modal
│   ├── ProductCard.tsx  # Individual product card
│   ├── FlashSale.tsx    # Flash sale banner
│   ├── Categories.tsx   # Plant categories
│   ├── AboutStats.tsx   # About section with statistics
│   ├── Testimonials.tsx # Customer testimonials carousel
│   ├── CtaBand.tsx      # Call-to-action section
│   └── Footer.tsx       # Footer with newsletter signup
├── types.ts             # TypeScript type definitions
├── utils/
│   └── imageHelpers.ts  # Image optimization utilities
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.css            # Global styles and CSS variables
```

## 🎨 Design System

### Color Palette
- **Primary Green**: `#4ade80` (Lime green)
- **Primary Green Dark**: `#22c55e` (Green)
- **Secondary Green**: `#86efac` (Light green)
- **Text Dark**: `#1f2937` (Dark gray)
- **Text Light**: `#6b7280` (Medium gray)
- **Background Light**: `#f9fafb` (Light gray)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold weights (600-800)
- **Body Text**: Regular weight (400)
- **Responsive**: Scales from mobile to desktop

### Components
- **Buttons**: Custom gradient primary buttons
- **Cards**: Subtle shadows with hover effects
- **Modals**: Bootstrap modals with custom styling
- **Carousel**: React-Bootstrap carousel with custom controls

## 📱 Responsive Breakpoints

- **Mobile**: `< 640px` (sm)
- **Tablet**: `640px - 768px` (md)
- **Desktop**: `768px - 1024px` (lg)
- **Large Desktop**: `> 1024px` (xl)

## 🚀 Performance Features

- **Lazy Loading**: Images load as they enter viewport
- **Optimized Images**: WebP format with responsive srcset
- **Code Splitting**: Component-based architecture
- **Smooth Scrolling**: CSS-based smooth scroll behavior
- **Hover Effects**: GPU-accelerated transforms

## ♿ Accessibility Features

- **Semantic HTML**: Proper heading hierarchy and landmarks
- **ARIA Labels**: Screen reader friendly navigation
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Visible focus indicators
- **Color Contrast**: WCAG AA compliant color ratios
- **Alt Text**: Descriptive image alt attributes

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support or questions, please open an issue in the repository.

---

**Built with ❤️ for plant lovers everywhere** 🌱