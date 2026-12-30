# SpeakSpace

SpeakSpace is a collaborative platform designed to help people overcome public speaking anxiety through anonymous, interactive speaking practice.

## Features

- Nickname-based anonymous onboarding
- Interest selection
- Private practice rooms
- Public room discovery
- Real-time video and audio
- Classroom, boardroom and interview simulations
- Speaking topics and timers
- Peer feedback
- Personal progress dashboard

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React JS, Tailwind CSS, Vite |
| Backend | Node.js, Express |
| Database | PostgreSQL, Supabase |
| Authentication | Supabase Anonymous Auth |
| Video and Audio | WebRTC |
| Real-time Signalling | Socket.IO |
| Deployment | Vercel, Render |
| Design | Figma |

## Getting Started

### Prerequisites

Install Git, Node.js LTS and VS Code.

### Installation

Clone the repository and switch to the development branch.

```bash
git clone REPOSITORY_URL
cd Speakspace
git checkout develop
```

Install frontend dependencies:

```bash
cd frontend
npm install
npm run dev
```

Open another terminal from the repository root and start the backend:

```bash
cd backend
npm install
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Backend health check: http://localhost:5000/api/health

Windows PowerShell users can use `npm.cmd` if `npm` is blocked.

## Team Responsibilities

| Team | Responsibilities |
|---|---|
| UI/UX | Figma designs, visual identity, accessibility |
| Frontend | React pages and reusable components |
| Backend | APIs, database, authentication and room management |
| Real-time | WebRTC, Socket.IO and video communication |
| Speaking Experience | Topics, timers and simulated environments |
| Engagement | Interests, room discovery, feedback and dashboard |
| Testing | Bug reporting, privacy and security testing |

## How to Contribute

1. Open the Issues section of this repository.
2. Select an available task based on your skills.
3. Discuss the task with the team lead before starting.
4. Get yourself assigned to the issue.
5. Create a feature branch from develop.
6. Implement and test your changes.
7. Submit a pull request targeting develop.

### Creating a Feature Branch

```bash
git checkout develop
git pull origin develop
git checkout -b feature/issue-number-feature-name
```

### Submitting Changes

```bash
git add .
git commit -m "Describe the implemented feature"
git push -u origin feature/issue-number-feature-name
```

Create a pull request on GitHub with develop as the base branch.

## Development Rules

- Do not push directly to main or develop.
- Use JavaScript, not TypeScript.
- Follow the agreed Figma designs.
- Write clean and understandable code.
- Avoid unnecessary abstractions and dependencies.
- Avoid redundant comments and generated boilerplate.
- Understand and test any AI-generated code before submitting it.
- Never commit API keys, environment files or node_modules.
- Discuss architectural changes before implementation.
- Keep pull requests focused on a single task.

## Privacy Principles

- No mandatory email or password for participation.
- No built-in recording functionality.
- Private rooms must remain private.
- Participants must have appropriate moderation controls.
- The platform must not claim guaranteed screenshot or screen-recording prevention.

## Project Status

SpeakSpace is currently under active development. Check GitHub Issues for available tasks and feature progress.