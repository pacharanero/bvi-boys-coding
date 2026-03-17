# Virtual Psychiatric Intake

AI-assisted psychiatric intake interview application built with Next.js 14 and Claude API (via OpenRouter).

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **AI**: Claude 3.5 Sonnet via OpenRouter
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenRouter API key

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env.local` file:
   ```bash
   cp .env.example .env.local
   ```

4. Add your OpenRouter API key to `.env.local`:
   ```
   ANTHROPIC_API_KEY=sk-or-v1-your-key-here
   ```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or check terminal for actual port) in your browser.

### Deployment

Deploy to Vercel:

1. Push code to GitHub
2. Import repository in Vercel
3. Add `ANTHROPIC_API_KEY` environment variable in Vercel project settings
4. Deploy

## Project Structure

```
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts       # Chat API endpoint
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Homepage
│   └── globals.css            # Global styles
├── .env.local                 # Environment variables (local)
├── .env.example               # Environment variables template
└── spec.md                    # Full project specification
```

## Milestones

- [x] **Milestone 0**: Project Setup & Smoke Test
- [ ] **Milestone 1**: Chat UI Implementation
- [ ] **Milestone 2**: System Prompt & Context
- [ ] **Milestone 3**: Interview Flow Management
- [ ] **Milestone 4**: Record Generation
- [ ] **Milestone 5**: UI Polish & Validation
- [ ] **Milestone 6**: Testing & Edge Cases
- [ ] **Milestone 7**: Documentation
- [ ] **Milestone 8**: Deployment & Monitoring
- [ ] **Milestone 9**: Performance Optimization
- [ ] **Milestone 10**: Security Hardening

See `spec.md` for complete specification.

## License

MIT
