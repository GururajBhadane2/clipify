<p align="center">
  <img src="assets/banner.jpg" alt="Clipify dashboard with video input, caption controls, and recent clips" width="100%" />
</p>

<h1 align="center">Clipify</h1>

<p align="center">
  <strong>Open-Source AI Video Clipping Platform</strong><br />
  Transform long-form videos into viral, vertical 9:16 short clips with smart face reframing, animated captions, and virality scoring.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0-blue.svg" alt="License: AGPL-3.0" /></a>
  <a href="https://github.com/GururajBhadane2/clipify"><img src="https://img.shields.io/badge/github-GururajBhadane2%2Fclipify-red.svg" alt="GitHub Repository" /></a>
  <a href="docs/README.md"><img src="https://img.shields.io/badge/docs-docs%2F-green.svg" alt="Documentation" /></a>
</p>

---

**Clipify** is an open-source, AI-powered video clipping platform. Give it a long video — a podcast, talk, interview, or stream VOD — and it finds the most viral-worthy moments, scores them, and renders them as vertical 9:16 clips with face-centered cropping, word-synced subtitles, hook titles, and optional B-roll. Run it yourself, customize it, inspect it, and process unlimited videos on your own hardware.

## Ways to Use Clipify

| Option | Details |
|---|---|
| **Self-Host (Docker)** | Complete stack with Docker Compose — see the [Quick Start](#quick-start) below |
| **Local Development** | Run backend (FastAPI + ARQ) and frontend (Next.js 15) locally — see [development guide](docs/development.md) |
| **MCP Server** | [`mcp/`](mcp/) — use Clipify from Claude, Cursor, and other MCP clients |
| **REST API** | Full REST API with interactive Swagger docs at `http://localhost:8000/docs` — see the [API reference](docs/api-reference.md) |

## Key Highlights

- **Self-Hostable & Free** — Run everything on your own machine or private server; process as much video as your hardware can handle with zero platform lock-in.
- **No Watermarks** — Clean, platform-ready exports without forced branding or watermarks.
- **Open Source** — AGPL-3.0 licensed with complete code transparency and flexibility to extend or customize.
- **Flexible AI & Transcription Providers** — Supports Google Gemini, OpenAI, Anthropic Claude, DeepSeek, or fully offline local models via Ollama and Whisper.
- **Direct Publishing Ready** — Built-in support to export and schedule clips directly to YouTube Shorts, TikTok, and Instagram Reels.

## Features

- **YouTube, Twitch, Kick & uploads** — Paste a YouTube video, Twitch VOD/clip, Kick VOD/clip, or upload your own video file directly.
- **AI clip selection** — An LLM (Gemini, GPT, Claude, DeepSeek, or a local Ollama model) picks the most clip-worthy segments from the transcript.
- **Virality scoring** — Every clip gets hook, engagement, value, and shareability scores to prioritize the best highlights.
- **Smart vertical cropping** — Automated face detection keeps speakers centered in the 9:16 vertical frame.
- **Word-synced subtitles** — Word-level timestamps, custom fonts, and animated caption templates with highlighted active words.
- **Hook titles** — AI-generated headlines burned into the opening seconds of each clip to hook viewers.
- **B-roll & transitions** — Optional stock footage overlays and dynamic transition effects.
- **Built-in editor** — Trim, split, and merge clips in-browser, then export with platform presets (TikTok, Reels, Shorts).
- **Direct publishing** — Connect YouTube, TikTok, and Instagram accounts to schedule or post clips directly.
- **Performance feedback loop** — Track view and engagement metrics to steer future clip selection toward high-performing formats.
- **Real-time progress** — Live pipeline updates streamed via Server-Sent Events (SSE) while your video processes.

## Quick Start

You need Docker, an [AssemblyAI](https://www.assemblyai.com/) API key (or local Whisper) for transcription, and one LLM provider key (Google Gemini, OpenAI, Anthropic, DeepSeek, or a local Ollama model).

```bash
git clone https://github.com/GururajBhadane2/clipify.git
cd clipify
```

Create a `.env` file in the root with your keys:

```env
ASSEMBLY_AI_API_KEY=your_assemblyai_api_key
LLM=google-gla:gemini-3-flash-preview
GOOGLE_API_KEY=your_google_api_key
```

Then start the services:

```bash
docker-compose up -d
```

First startup takes a few minutes while Docker builds images and downloads dependencies. Watch logs with:

```bash
docker-compose logs -f
```

Once healthy:
- **Frontend**: [http://localhost:3107](http://localhost:3107) (or [http://localhost:3001](http://localhost:3001))
- **Backend API**: [http://localhost:8000](http://localhost:8000)
- **API Docs (Swagger)**: [http://localhost:8000/docs](http://localhost:8000/docs)

To run fully local with Whisper and Ollama, see the [configuration guide](docs/configuration.md). If you encounter any issues, check the [troubleshooting guide](docs/troubleshooting.md).

## Documentation

Comprehensive guides live in [`docs/`](docs/README.md):

| Guide | What it covers |
|---|---|
| [Setup](docs/setup.md) | Docker-first install, local development, first-run checklist |
| [Configuration](docs/configuration.md) | Environment variables, local Whisper/Ollama, provider options |
| [App Guide](docs/app-guide.md) | Screens, workflows, clip editor, and publishing |
| [Architecture](docs/architecture.md) | How the frontend, API, worker, queue, and pipeline fit together |
| [API Reference](docs/api-reference.md) | Backend endpoints, API keys, and task status routes |
| [Development](docs/development.md) | Running locally without Docker, testing, and project layout |
| [Troubleshooting](docs/troubleshooting.md) | Fixes for common setup and video processing issues |

## Development & Testing

The stack can also run locally without Docker — see [development](docs/development.md) for backend (`uv` + FastAPI + ARQ worker) and frontend (Next.js + pnpm) setup instructions.

Run test suites across backend and frontend:

```bash
make test
```

## License

Clipify is released under the [AGPL-3.0 License](LICENSE).
