# Robin's Academy - School Management System

A comprehensive, modern school management system built with React, TypeScript, and Tailwind CSS. This frontend-only application provides a complete solution for managing students, teachers, courses, and administrative tasks.

## Features

### 🔐 Multi-Role Authentication System
- **Administrator**: Full system access with user management, reports, and settings
- **Teacher**: Course management, assignments, grades, and attendance tracking  
- **Student**: View courses, assignments, grades, and attendance records
- **Parent**: Monitor children's academic progress and communicate with teachers

### 📚 Academic Management
- Course and subject management with detailed descriptions
- Interactive class timetables (daily/weekly views)
- Assignment creation, submission, and tracking
- Comprehensive grade book with progress analytics
- Digital attendance management system
- Exam scheduling and results display

### 💬 Communication Features  
- School-wide announcement board with priority levels
- Internal messaging system between users
- Dedicated parent-teacher communication portal
- Event calendar with school activities and reminders

### 🛠 Administrative Tools
- Student enrollment and records management
- Teacher assignment to classes and subjects
- Fee management with payment tracking
- Comprehensive report generation (attendance, grades, financial)
- School resource management (library, facilities)

### 🎨 Modern UI/UX Design
- Responsive design that works perfectly on desktop, tablet, and mobile
- Clean, intuitive interface following Apple-level design aesthetics
- Beautiful gradient color schemes and smooth animations
- Role-based navigation with contextual menus
- Accessibility-compliant design (WCAG guidelines)

## Technology Stack

- **React 18** with TypeScript for type safety
- **React Router** for navigation and routing
- **Tailwind CSS** for styling and responsive design  
- **Lucide React** for beautiful, consistent icons
- **Context API** for state management
- **Local Storage** for data persistence
- **Vite** for fast development and building

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd robins-academy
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
   Navigate to `http://localhost:5173` to view the application

## Demo Credentials

The application comes with pre-configured demo accounts for testing:

| Role | Email | Password | Description |
|------|-------|----------|-------------|
| **Administrator** | admin@robinsacademy.edu | admin123 | Full system access |
| **Teacher** | teacher@robinsacademy.edu | teacher123 | Course and student management |
| **Student** | student@robinsacademy.edu | student123 | Student portal access |
| **Parent** | parent@robinsacademy.edu | parent123 | Child monitoring and communication |

## User Guide

### For Administrators
- **Dashboard**: Overview of school statistics, recent activities, and quick actions
- **User Management**: Add, edit, and manage all system users
- **Course Management**: Create and organize courses, assign teachers
- **Reports**: Generate comprehensive reports for academic and financial data
- **Settings**: Configure system-wide settings and preferences

### For Teachers  
- **My Courses**: View and manage assigned courses and students
- **Assignments**: Create assignments, review submissions, and provide feedback
- **Grade Book**: Record and track student grades and performance
- **Attendance**: Take daily attendance and monitor student presence
- **Communication**: Send messages and announcements to students and parents

### For Students
- **My Courses**: View enrolled courses and schedules
- **Assignments**: Access assignments, submit work, and view feedback
- **Grades**: Track academic performance and progress
- **Attendance**: View attendance records and statistics
- **Calendar**: See upcoming events, exams, and important dates

### For Parents
- **Children**: Monitor multiple children's academic progress
- **Communication**: Direct messaging with teachers and school administration
- **Reports**: Access detailed progress reports and attendance summaries
- **Fees**: View and track fee payments and outstanding amounts

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Auth/            # Authentication components
│   └── Layout/          # Layout components (Navbar, Sidebar)
├── contexts/            # React context providers
├── data/               # Mock data and sample content
├── pages/              # Main application pages
├── types/              # TypeScript type definitions
├── utils/              # Utility functions and helpers
└── hooks/              # Custom React hooks
```

## Key Features Implementation

### Data Persistence
- All data is stored locally using browser's localStorage
- Automatic data synchronization across browser sessions
- Mock data populated on first application load

### Responsive Design
- Mobile-first design approach
- Breakpoints: Mobile (<768px), Tablet (768-1024px), Desktop (>1024px)
- Touch-friendly interface elements for mobile devices

### Security Features  
- Role-based access control (RBAC)
- Protected routes with authentication checks
- Session management with automatic logout
- Input validation and sanitization

### Performance Optimizations
- Component lazy loading for better performance
- Optimized bundle size with tree shaking
- Efficient state management to minimize re-renders

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## Browser Compatibility

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile Browsers**: iOS Safari 14+, Chrome Mobile 90+
- **Features**: CSS Grid, Flexbox, ES6+ JavaScript features

## Customization Guide

### Theming
The application uses a comprehensive color system that can be easily customized in `tailwind.config.js`:

- **Primary Colors**: Blue gradient (#3B82F6 to #1D4ED8)
- **Secondary Colors**: Purple gradient (#8B5CF6 to #7C3AED)  
- **Accent Colors**: Green (#10B981), Yellow (#F59E0B), Red (#EF4444)

### Adding New Features
1. Define TypeScript interfaces in `src/types/index.ts`
2. Add mock data in `src/data/mockData.ts`
3. Create components in appropriate directories
4. Add routes in `src/App.tsx`
5. Update navigation in `src/components/Layout/Sidebar.tsx`

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email support@robinsacademy.edu or create an issue in the repository.

## Acknowledgments

- **Lucide React** for the beautiful icon set
- **Tailwind CSS** for the utility-first CSS framework
- **React Community** for the excellent ecosystem
- **Education Technology Community** for inspiration and best practices

---

**Robin's Academy** - Empowering education through technology 🎓