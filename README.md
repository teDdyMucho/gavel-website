# Power of Attorney Form

A comprehensive, responsive Power of Attorney form built with React, TypeScript, and Tailwind CSS.

## Features

- **Modern UI/UX**: Clean, professional design with dark/light mode toggle
- **Form Validation**: Comprehensive validation using Zod schema
- **Auto-save**: Form state automatically saved to localStorage
- **Responsive Design**: Mobile-first responsive design
- **Animations**: Smooth animations using Framer Motion
- **Progress Tracking**: Visual progress indicator and field completion status
- **Accessibility**: ARIA labels and keyboard navigation support

## Form Sections

1. **Principal Information** - Name, address, date of birth, email
2. **Agent Information** - Agent details and contact information
3. **Successor Agent Information** - Optional backup agent details
4. **Authority and Special Instructions** - Powers granted and limitations
5. **Governing Law** - State jurisdiction selection
6. **Witness Information** - Two witness details required
7. **Notary Acknowledgment** - Notarization details

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Form Management**: React Hook Form
- **Validation**: Zod
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Form Validation

The form includes comprehensive validation for:
- Required fields
- Email format validation
- Date validation
- Multi-select authority options (at least one required)
- Real-time validation with error messages

## Local Storage

The form automatically saves progress to localStorage, allowing users to:
- Return to the form later without losing data
- Refresh the page without losing progress
- Data is cleared after successful submission

## Dark Mode

Toggle between light and dark themes using the theme toggle button in the header. Theme preference is saved to localStorage.

## Mobile Responsive

The form is fully responsive and optimized for:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the MIT License.
