# Office2MD - Convert Office files to Markdown

A modern, full-stack web application built with Next.js 14, Tailwind CSS, Prisma, and NextAuth v5 for converting PDF, Word, Excel, PowerPoint, and CSV files to Markdown format.

## Features

- 📄 **Multi-format Support**: PDF, Word (.docx), Excel (.xlsx, .xls), PowerPoint (.pptx), CSV
- 🔒 **Privacy First**: 100% client-side processing - files never leave your browser
- 🚀 **Lightning Fast**: Optimized conversion pipeline
- 📊 **Dashboard**: Track your conversion history (requires account)
- 🔐 **Authentication**: Email/Password + Google OAuth
- 🎨 **Modern UI**: Beautiful dark theme with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth v5
- **File Processing**: pdfjs-dist, mammoth, xlsx, jszip

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- (Optional) Google OAuth credentials

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pdfamarkdown-next
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your database URL and auth secrets:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/pdfamarkdown?schema=public"

# NextAuth
AUTH_SECRET="your-secret-key-generate-with-openssl-rand-base64-32"
AUTH_URL="http://localhost:3000"

# Google OAuth (optional)
AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""
```

4. Initialize the database:
```bash
npx prisma generate
npx prisma db push
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

Deploy to Vercel:

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## Project Structure

```
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   ├── auth/              # Authentication pages
│   │   ├── dashboard/         # User dashboard
│   │   ├── page.tsx           # Landing page
│   │   └── layout.tsx         # Root layout
│   ├── components/            # React components
│   ├── lib/                   # Utilities & configs
│   │   ├── auth.ts            # NextAuth config
│   │   ├── prisma.ts          # Prisma client
│   │   └── converters/        # File conversion logic
│   └── types/                 # TypeScript types
├── prisma/
│   └── schema.prisma          # Database schema
└── public/                    # Static assets
```

## License

MIT