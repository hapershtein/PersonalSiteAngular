# Personal Website - Professional Portfolio

A modern, professional personal website built for an Electrical Engineer working as a Software Developer with aviation industry experience. This application showcases professional background, skills, work experience, and projects while providing a contact form for visitor inquiries.

## Tech Stack

- **Framework**: Angular 18+ with Standalone Components
- **UI Library**: Angular Material 21+
- **Styling**: SCSS with custom theming
- **Forms**: Reactive Forms with comprehensive validation
- **Routing**: Lazy-loaded routes for optimal performance
- **HTTP**: HttpClient for loading JSON data
- **Build Tool**: Angular CLI

## Features

### 🏠 Home/About
- Hero section with professional introduction
- Aviation background highlight
- Quick navigation to other sections
- Responsive design with profile image

### 💼 Experience
- Timeline-based work history display
- Aviation industry experience highlight
- Expandable job details with achievements
- Technology tags for each position
- Downloadable resume placeholder (ready for integration)

### 🛠 Skills
- Categorized skills display
  - Electrical Engineering
  - Software Development
  - Aviation Systems
  - Tools & Technologies
- Proficiency indicators with progress bars
- Years of experience tracking
- Filterable by category
- Core competencies summary

### 📁 Projects
- Grid-based project showcase
- Featured project highlighting
- Category filtering
- Modal detail view for each project
- Technology stack display
- External links (GitHub, Demo)
- Placeholder images with fallback

### 📧 Contact
- Reactive form with comprehensive validation
- Real-time error messages
- Phone number format validation
- Character counter for message field
- Success/error feedback with snackbar
- Email service stub (ready for integration)
- Contact information display
- Social media links

## Project Structure

```
src/app/
├── core/                          # Core services and models
│   ├── models/                    # TypeScript interfaces
│   │   ├── contact.model.ts
│   │   ├── experience.model.ts
│   │   ├── project.model.ts
│   │   └── skill.model.ts
│   └── services/
│       └── email.service.ts       # Email service (prepared for integration)
├── shared/                        # Shared components
│   └── components/
│       ├── navigation/            # Top navigation bar
│       └── footer/                # Footer with social links
├── features/                      # Lazy-loaded feature modules
│   ├── home/                      # Landing/About section
│   ├── experience/                # Work history & resume
│   ├── skills/                    # Technical expertise
│   ├── projects/                  # Portfolio showcase
│   │   └── project-dialog.component.ts
│   └── contact/                   # Inquiry form
├── app.routes.ts                  # Lazy-loaded routing config
└── app.config.ts                  # Application bootstrap

src/assets/
└── data/
    ├── experience.json            # Work experience data
    ├── skills.json                # Skills data
    └── projects.json              # Projects data

src/styles/
├── material-theme.scss            # Material Design custom theme
├── _variables.scss                # SCSS variables
├── _mixins.scss                   # Reusable SCSS mixins
└── _typography.scss               # Typography system
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (v18 or higher)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd PersonalSite_Angular_Claude
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
ng serve
```

4. Open your browser and navigate to `http://localhost:4200/`

### Development Commands

```bash
# Start development server
ng serve

# Start with specific port
ng serve --port 4200

# Build for production
ng build --configuration production

# Run linting
ng lint

# Generate a new component
ng generate component component-name --standalone
```

## Content Management

### Updating Content

All content is managed through JSON files in `src/assets/data/`. This makes it easy to update content without touching the code.

#### Experience Data (`src/assets/data/experience.json`)

```json
[
  {
    "title": "Job Title",
    "company": "Company Name",
    "location": "City, State",
    "period": "Month Year - Present",
    "description": "Brief job description",
    "achievements": [
      "Achievement 1",
      "Achievement 2"
    ],
    "technologies": ["Tech1", "Tech2"],
    "isAviationRelated": true
  }
]
```

#### Skills Data (`src/assets/data/skills.json`)

```json
[
  {
    "category": "Software Development",
    "skills": [
      {
        "name": "Angular",
        "proficiency": 90,
        "yearsOfExperience": 3
      }
    ]
  }
]
```

#### Projects Data (`src/assets/data/projects.json`)

```json
[
  {
    "id": "unique-id",
    "title": "Project Title",
    "description": "Short description",
    "longDescription": "Detailed description",
    "technologies": ["Tech1", "Tech2"],
    "category": "Category",
    "imageUrl": "assets/images/projects/image.jpg",
    "githubUrl": "https://github.com/...",
    "demoUrl": "https://...",
    "featured": true
  }
]
```

### Customizing Personal Information

1. **Navigation Branding** - Update `src/app/shared/components/navigation/navigation.html`
2. **Footer Information** - Update `src/app/shared/components/footer/footer.ts`
3. **Home Page Content** - Update `src/app/features/home/home.html`
4. **Contact Information** - Update `src/app/features/contact/contact.html`
5. **Profile Image** - Replace `src/assets/images/profile/profile.jpg`

## Material Theme Customization

The Material theme can be customized in `src/styles/material-theme.scss`:

```scss
$theme: mat.define-theme((
  color: (
    theme-type: light,
    primary: mat.$azure-palette,    // Change primary color
    tertiary: mat.$blue-palette,    // Change accent color
  ),
  typography: (
    brand-family: 'Your Font',      // Change font family
  ),
  density: (
    scale: 0                        // Adjust component density
  )
));
```

## Email Integration

The contact form is ready for email service integration. Update `src/app/core/services/email.service.ts`:

### Option 1: SendGrid

```typescript
import { HttpClient } from '@angular/common/http';

sendEmail(data: ContactForm): Observable<EmailResponse> {
  return this.http.post<EmailResponse>('/api/send-email', data);
}
```

### Option 2: Firebase Functions

```typescript
import { Functions, httpsCallable } from '@angular/fire/functions';

const sendEmail = httpsCallable(this.functions, 'sendEmail');
return from(sendEmail(data));
```

### Option 3: EmailJS

```bash
npm install @emailjs/browser
```

```typescript
import emailjs from '@emailjs/browser';

emailjs.send('service_id', 'template_id', data, 'public_key');
```

## Deployment

### Build for Production

```bash
ng build --configuration production
```

The build artifacts will be stored in the `dist/personal-website/browser/` directory.

### Deployment Options

#### Netlify (Recommended)

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Deploy:
```bash
ng build --configuration production
netlify deploy --prod --dir=dist/personal-website/browser
```

#### Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

#### Vercel

```bash
npm install -g vercel
vercel --prod
```

#### GitHub Pages

```bash
ng build --configuration production --base-href "/repository-name/"
npx angular-cli-ghpages --dir=dist/personal-website/browser
```

#### Azure Static Web Apps

Follow the Azure Static Web Apps documentation for Angular deployment.

## Performance Features

- ✅ Lazy-loaded routes (separate chunks for each feature)
- ✅ Production build optimization
- ✅ Material Design components (tree-shakable)
- ✅ Responsive images with fallback
- ✅ Minimal bundle sizes
- ✅ AOT compilation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- [ ] Connect contact form to email service (SendGrid/AWS SES/Firebase)
- [ ] Add PDF resume download functionality
- [ ] Implement blog section with articles
- [ ] Add dark mode toggle
- [ ] Integrate Google Analytics 4
- [ ] Add PWA support for offline functionality
- [ ] Implement animations and transitions
- [ ] Add testimonials section
- [ ] Create admin panel for content management

## License

This project is open source and available under the MIT License.

## Contact

For questions or suggestions, please use the contact form on the website or reach out via:

- **Email**: your.email@example.com
- **LinkedIn**: [Your Profile](https://www.linkedin.com/in/your-profile)
- **GitHub**: [Your Username](https://github.com/your-username)

---

Built with ❤️ using Angular 18+ and Material Design
