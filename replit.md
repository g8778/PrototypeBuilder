# Heritage Trail - Gamified Heritage Map

## Overview
Heritage Trail is a Progressive Web Application (PWA) designed for science and technology fair demonstration, showcasing Madhya Pradesh's cultural heritage through an interactive gamified mapping experience. The application combines Geographic Information Systems (GIS) with engaging quiz-based learning to educate users about historical monuments and cultural sites.

**Status:** Production-ready MVP ✓  
**Last Updated:** November 3, 2025

## Project Purpose
- **Primary Goal:** Demonstrate innovative GIS technology and superior UX design at a science fair
- **Educational Value:** Teach users about Madhya Pradesh's heritage through interactive quizzes
- **Technical Achievement:** Full PWA with offline functionality for exhibition reliability

## Key Features

### Core Functionality
1. **Interactive Leaflet.js Map**
   - Centered on Madhya Pradesh with 8 heritage site markers
   - Custom temple icons (🏛️) for monuments
   - Marker state changes (✓) after quiz completion

2. **Gamification System**
   - Culture Quotient scoring (starts at 0, +100 per correct answer)
   - One-time quiz attempts (cannot retry after first attempt)
   - Instant visual feedback (green flash for correct, red for incorrect)
   - Cultural facts displayed after each answer

3. **PWA Capabilities**
   - Service Worker for complete offline functionality
   - Installable as standalone app
   - Caches all assets including map tiles
   - LocalStorage for score persistence

4. **UI/UX Excellence**
   - Mobile-first responsive design
   - Clean, modern aesthetic with deep blue/green palette
   - Persistent score badge (always visible)
   - Full-screen quiz modal with dimmed map background
   - High-contrast design for exhibition visibility

## Technical Stack

### Frontend
- **HTML5** - Semantic structure
- **CSS3** - Modern styling with animations and responsive design
- **Vanilla JavaScript (ES6)** - All interactivity and logic
- **Leaflet.js 1.9.4** - Interactive mapping library
- **OpenStreetMap** - Base map tiles

### Data Management
- **GeoJSON** - Monument location and metadata storage
- **JavaScript Objects** - Quiz content with questions, answers, and facts
- **LocalStorage API** - Score and progress persistence

### PWA Infrastructure
- **Service Worker** - Offline caching strategy
- **Web App Manifest** - Installability configuration
- **Cache API** - Asset storage for offline access

## Project Structure

```
/
├── index.html           # Main HTML structure
├── style.css            # Complete styling and animations
├── script.js            # Core application logic
├── monuments.geojson    # 8 Madhya Pradesh heritage sites
├── quizData.js          # Quiz questions and cultural facts
├── manifest.json        # PWA configuration
├── sw.js                # Service Worker for offline access
├── icon-192.png         # PWA icon (192x192)
├── icon-512.png         # PWA icon (512x512)
└── replit.md            # Project documentation
```

## Heritage Sites Included

1. **Bhopal Heritage Site** - Historic fort (Cuisine Quiz)
2. **Indore Heritage Structure** - Holkar dynasty architecture (Festival Quiz)
3. **Khajuraho Temple Complex** - UNESCO World Heritage Site (Architecture Quiz)
4. **Jabalpur Cultural Center** - Gateway to marble rocks (Nature Quiz)
5. **Gwalior Fort** - Impregnable fortress (History Quiz)
6. **Sanchi Stupa** - Ancient Buddhist monument (Buddhist Quiz)
7. **Mandu Fort City** - Afghan architectural splendor (Culture Quiz)
8. **Maihar Temple** - Sharda Devi temple (Religion Quiz)

## User Flow

1. User opens the application → Map displays with 8 monument markers
2. User clicks a monument marker → Full-screen quiz modal appears
3. User reads monument description and question → Selects an answer
4. System provides instant feedback:
   - **Correct:** Button flashes green, score increases, cultural fact appears
   - **Incorrect:** Button flashes red, correct answer highlights green, no score change
5. Marker changes to completed state (✓) - cannot be retaken
6. User clicks "Return to Map" → Continues exploring other monuments
7. Score persists across sessions via LocalStorage

## Critical Implementation Details

### One-Time Quiz System
- Quiz completion is recorded **immediately** after first attempt (correct or incorrect)
- `completedQuizzes` Set tracks all attempted quizzes
- Markers visually change after completion to prevent confusion
- Score only increases for correct answers

### Offline Reliability
- Service Worker caches all essential assets on first load
- Map tiles are cached for offline viewing
- Quiz data and monument information available offline
- Perfect for exhibition environments with unreliable connectivity

### Score Persistence
- LocalStorage saves score and completed quiz IDs
- Data persists across browser sessions
- Progress automatically restored on page reload

## Development Guidelines

### Code Organization
- All map logic in `script.js`
- All styling in `style.css` with clear section comments
- Data separated into dedicated files (GeoJSON and JS object)
- Service Worker handles caching independently

### Design Principles
- Mobile-first responsive approach
- High contrast for exhibition visibility
- Immediate feedback for engagement
- Educational content with every interaction

## Running the Application

The application runs on a simple Python HTTP server:
```bash
python -m http.server 5000
```

Access at: `http://localhost:5000`

## Future Enhancements

Potential additions for post-MVP:
- Sound effects for correct/incorrect answers
- Leaderboard system for multiple users
- Progressive difficulty levels with bonus multipliers
- Achievement badges for completing clusters
- Social sharing functionality
- Additional heritage sites across India
- Multi-language support

## Science Fair Demonstration Tips

1. **Pre-load the application** before exhibition to ensure offline functionality
2. **Test on target devices** (tablets/phones) for optimal touch interaction
3. **Showcase the offline mode** by disconnecting network during demo
4. **Highlight the one-time quiz system** as a gamification innovation
5. **Demonstrate score persistence** by refreshing the page
6. **Explain the educational value** of cultural facts after each answer

## Recent Changes

### November 3, 2025
- ✅ Created complete MVP with all 5 core files
- ✅ Implemented 8 Madhya Pradesh heritage sites with quizzes
- ✅ Fixed critical bug: One-time quiz system now prevents retries
- ✅ Added PWA icons and complete offline functionality
- ✅ Tested and verified all features working correctly
- ✅ Ready for science fair demonstration

## Architecture Notes

- **Separation of Concerns:** Data (GeoJSON, quizData.js) separated from logic (script.js)
- **Event-Driven:** Click handlers manage all user interactions
- **State Management:** Simple Set-based tracking for quiz completion
- **Caching Strategy:** Cache-first with network fallback for optimal offline performance
- **Responsive Design:** CSS Grid and Flexbox for adaptive layouts

## User Preferences

None specified yet - first session with this application.

---

**Project Status:** ✅ Production-ready for science fair demonstration  
**Code Quality:** Architected and approved  
**Offline Functionality:** Fully operational  
**Educational Value:** High - combines geography, culture, and technology
