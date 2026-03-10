# Exam Question Categorizer

A React app for categorizing exam questions by difficulty (1–10).

## Setup

```bash
npm install
npm run dev
```

App runs at http://localhost:5173

## API

Configure your backend URL in `src/config.js`:

```js
export const API_BASE = 'http://localhost:3000'
```

### Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| `GET` | `/questions?exam_code=X&question_type=Y` | Fetch question list |
| `PUT` | `/questions/:id` | Update category — body: `{ category: number }` |

### Question shape

```json
{
  "id": "abc-1",
  "text": "Question text here",
  "images": ["https://...", "https://..."],
  "bars": [
    { "color": "#4ade80" },
    { "color": "#facc15" },
    { "color": "#f87171" }
  ],
  "category": null
}
```

`bars` is an array of exactly 3 objects with a `color` (any CSS color string).  
They appear as vertical color bars inside each category button.

## Customization

- **Exam codes / question types** — edit the arrays in `src/config.js`
- **Mock data** — edit `src/mockData.js` (used as fallback when API is unreachable)

## Project structure

```
src/
  config.js              # API base URL + dropdown options
  mockData.js            # Dev fallback data
  hooks/
    useQuestions.js      # Fetch + category update logic
  components/
    FilterBar.jsx        # Exam code + question type selects + fetch button
    LeftDock.jsx         # Fixed left sidebar question navigator
    ProgressBar.jsx      # Categorization progress
    QuestionCard.jsx     # Individual question with images + category picker
    CategoryButtons.jsx  # 10 buttons with color bars
    ImageStack.jsx       # Vertically stacked images
  App.jsx                # Root component + scroll tracking
  main.jsx               # React entry point
  index.css              # Global resets + keyframes
```
