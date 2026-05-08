# ChangeTools AI Agent Interface

ChangeTools is an AI-powered change management assistant that processes uploaded business documents and generates strategic insights, slide decks, and structured data analysis. Users interact through a conversational chat interface that drives a multi-tab output panel displaying strategy briefs, slide previews, and raw data tables.

## Live Demo

[View deployed demo](https://changetools-assessment.vercel.app)

## Features

- **Document Upload**: Drag-and-drop or browse to upload PDFs and other business documents for AI analysis
- **Conversational AI Chat**: Step-by-step processing stepper with live status updates as the AI analyses your documents
- **Strategy Brief**: Auto-generated executive summary, change impact assessment, and risk register with sortable tables
- **Slide Preview**: Embla-powered carousel of generated presentation slides with per-slide speaker notes
- **Raw Data View**: Structured tabular view of extracted document metadata and entities
- **Brand Customisation**: Side sheet for setting primary/secondary colours and logo applied to generated slides
- **Responsive Layout**: Resizable split-panel on desktop, tab-based navigation on mobile

## Tech Stack

- **Framework**: Next.js 16 (App Router) / React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Hugeicons (`@hugeicons/react`)
- **Carousel**: Embla Carousel
- **File Upload**: react-dropzone
- **PPTX Generation**: PptxGenJS
- **State**: React Context API
- **Runtime / Package Manager**: Bun

## Getting Started

### Prerequisites

- Node.js 18+
- [Bun](https://bun.sh) (recommended)

### Install

```bash
bun install
```

### Development

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
bun run build
```

## Architecture

**Context Providers** (`src/contexts/`): Three providers handle global state.
- `DocumentsProvider` - uploaded file list and processing status
- `ChatProvider` - conversation messages, processing steps, and active output tab
- `BrandingProvider` - primary/secondary colour and logo, persisted to `localStorage`

**Mock Data Strategy**: All AI responses and generated content are driven by static fixtures in `src/data/`. No real backend is required; the processing stepper simulates async steps with timeouts.

**Component Structure**: Feature folders under `src/components/` (`branding/`, `chat/`, `layout/`, `output/`, `upload/`) each contain tightly scoped components. Output sub-features (`strategy-brief/`, `slides/`, `raw-data/`) are composed by `OutputPanel` via render props.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, theme provider
│   └── page.tsx            # Entry point, provider composition
├── components/
│   ├── branding/           # BrandingSheet, ColorPickerField, BrandPreview
│   ├── chat/               # ChatPanel, MessageList, ProcessingStepper, UploadZone
│   ├── layout/             # AppLayout, TopBar, MobileTabBar
│   ├── output/
│   │   ├── strategy-brief/ # StrategyBrief, ExecutiveSummary, RisksTable
│   │   ├── slides/         # SlidePreview, SlideCard
│   │   └── raw-data/       # RawDataTab
│   └── ui/                 # shadcn/ui primitives
├── contexts/               # DocumentsContext, ChatContext, BrandingContext
├── data/                   # Mock fixtures (slides, brief, raw data)
├── lib/                    # generate-pptx, utils
└── types/                  # Shared TypeScript types
```

## Assumptions & Limitations

- **No real AI backend**: All generated content is pre-baked mock data. The processing stepper simulates async work with `setTimeout`.
- **No authentication or server-side persistence**: Branding settings are saved to `localStorage` only; uploaded files and chat history are in-memory for the session.
- **Branding applies to output only**: Primary/secondary colours and logo affect the slide preview and PPTX export; they do not theme the application UI.
- **Colour contrast of user-defined branding is not validated**: Users can choose any colour; accessibility of the generated slides depends on their choices.
