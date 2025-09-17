# Smart Health MVP

A simplified Community Health Surveillance and Early Warning System built with Next.js, TypeScript, and Tailwind CSS.

## Overview

This MVP demonstrates a basic health surveillance dashboard with mock data, designed to showcase community health monitoring capabilities including health reports, alerts, and water quality tracking.

## Features

- 📊 **Health Dashboard** - Overview of community health statistics
- 📋 **Health Reports** - Track and monitor health incidents
- 🚨 **Alert System** - Display critical health and safety alerts
- 💧 **Water Quality** - Monitor water source safety
- 🎨 **Modern UI** - Clean, responsive design with dark/light mode

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Font**: Geist Sans

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone or download the project**
   \`\`\`bash
   git clone <your-repo-url>
   cd smart-health-mvp
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

That's it! The dashboard will load immediately with mock data.

## Project Structure

\`\`\`
smart-health-mvp/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Main dashboard page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/
│   └── ui/                # shadcn/ui components
├── lib/
│   └── utils.ts           # Utility functions
├── public/                # Static assets
└── README.md              # This file
\`\`\`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Styling
- Modify `app/globals.css` for global styles
- Update color scheme in CSS custom properties
- Components use Tailwind CSS classes

### Data
- Mock data is defined in `app/page.tsx`
- Replace with real API calls when ready
- Add new dashboard sections as needed

### Components
- All UI components are in `components/ui/`
- Main dashboard logic in `app/page.tsx`
- Fully responsive design

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
1. Run `npm run build`
2. Deploy the `.next` folder
3. Set Node.js environment

## Development Notes

- **No Authentication**: This MVP runs without login requirements
- **Mock Data**: All data is hardcoded for demonstration
- **Responsive**: Works on desktop, tablet, and mobile
- **Accessible**: Follows WCAG guidelines
- **Fast**: Optimized for performance

## Next Steps

To extend this MVP:

1. **Add Database**: Integrate with Supabase, PostgreSQL, or MongoDB
2. **Authentication**: Add user login/registration
3. **Real Data**: Replace mock data with API calls
4. **Forms**: Add data entry forms
5. **Charts**: Integrate Chart.js or Recharts
6. **Maps**: Add location-based features

## Support

For questions or issues:
1. Check the code comments
2. Review Next.js documentation
3. Check shadcn/ui documentation
4. Open an issue in the repository

## License

MIT License - feel free to use for your projects.
\`\`\`

\`\`\`tsx file="" isHidden
