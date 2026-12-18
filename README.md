## 🧠 BrainBash

BrainBash is a responsive, browser-based trivia application built with React and powered by the Open Trivia Database.

Originally developed to explore React state management, REST API integration, and dynamic UI rendering, BrainBash has evolved into an actively maintained application with an expanding feature set, automated testing, and a roadmap toward real-time multiplayer functionality using Elixir and Phoenix.

🚀 Live Demo:
https://brainbash.io

---

## Game Modes

- **Classic:** Answer questions at your own pace with immediate feedback and manual question progression.
- **Lightning:** Race against a seven second countdown per question with automatic progression and timed scoring.

---

## 🚀 Features

- Dynamically retrieved and alphabetized trivia categories
- Configurable difficulty levels: Easy, Medium, and Hard
- Customizable quiz length (1–50 questions)
- Randomized answer order
- Real-time visual feedback
- Question progression and countdown progress bars
- Score summaries and performance-based feedback
- Detailed post-game answer recaps
- Replay with existing settings or configure a new quiz
- Light and dark themes persisted using localStorage
- Sound effects and mute/unmute controls
- Responsive, mobile-friendly interface
- Help & FAQs
- Integrated contact and bug reporting form via Formspree
- No registration or authentication required

---

## 🛠️ Tech Stack

| Technology | Purpose |
| --- | --- |
| React 19 | Component-based frontend architecture |
| JavaScript (ES6+) | Application and gameplay logic |
| HTML5 / CSS3 | Responsive UI and styling |
| Open Trivia Database | External REST API |
| React Modal | Modal and overlay management |
| Formspree | Contact and feedback submissions |
| Jest | Automated testing |
| React Testing Library | Component and interaction testing |
| GitHub Pages | Static application hosting |

---

## ⚙️ Under the Hood

BrainBash currently operates as a client-side React application. React hooks manage application state, quiz configuration, question progression, timers, scoring, audio controls, and user preferences.

### API Integration

Trivia questions and categories are retrieved asynchronously from the Open Trivia Database REST API.

Client-side request handling includes:

- Dynamic API query construction
- Loading and error states
- Rate-limit handling
- Retry functionality
- Request cancellation using AbortController
- Response validation and HTML entity decoding

### Application Architecture

The frontend is organized into reusable components with distinct responsibilities for quiz configuration, gameplay, scoring, navigation, support modals, and audio management.

Theme preferences are persisted using localStorage, while gameplay state remains session-based.

---

## 🧪 Testing

BrainBash uses Jest and React Testing Library to support automated component and interaction testing.

Test coverage is actively being expanded to include:

- Component rendering
- User interactions
- Answer selection and validation
- Question progression
- Score calculation
- Timer behavior
- API response and error handling
- Modal interactions

---

## 🚀 Development Roadmap

### Frontend & Maintenance

- [ ] Expand automated test coverage
- [ ] Improve mobile compatibility
- [ ] Refine audio state management
- [ ] Automate GitHub Pages deployment
- [ ] Migrate from Create React App to Vite

### Multiplayer Epic — Elixir & Phoenix

The next major architectural milestone is the introduction of an Elixir/Phoenix backend to support real-time multiplayer gameplay while retaining the existing React frontend.

#### Proposed Architecture

```text
React Frontend
      |
      | HTTP / WebSockets
      |
Elixir / Phoenix Backend
      |
      |---- Phoenix Channels & Presence
      |---- PubSub
      |---- GenServer
      |---- Registry
      |---- DynamicSupervisor
      |
Open Trivia Database API
```

#### Planned Functionality

- Temporary multiplayer game rooms
- Shareable room codes
- Anonymous player participation
- Ephemeral server-side game state
- Synchronized questions and timers
- Server-authoritative answer validation and scoring
- Real-time scoreboards
- Player connection and reconnection handling
- Multiplayer room chat
- Automatic expiration of inactive rooms

The initial multiplayer implementation will intentionally avoid database persistence and user authentication, utilizing Elixir's process-based concurrency model to manage temporary game state.

Persistent player profiles, game history, and global leaderboards may be introduced in later iterations.

---

## 💬 Feedback & Bug Reports

Feedback, suggestions, and bug reports are always welcome!

Use the Contact option within the application or submit an issue through the GitHub repository.

---

## 🙏 Acknowledgements

Trivia questions are provided by the community-maintained [Open Trivia Database](https://opentdb.com/).
