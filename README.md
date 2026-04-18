# DriveAI

DriveAI is a single-page car dealership website for a fictional electric car brand. It includes the usual dealership sections and a persistent assistant that can move the page, change content, and respond conversationally.

## Live URL

Add the deployed website URL here after deployment.

## GitHub Repository

Add the public GitHub repository URL here after pushing the code.

## Tech Stack

- React
- Vite
- Tailwind CSS
- Local JavaScript intent logic
- Browser Web Speech API for optional voice input

## Why This Stack

I used React because the assistant needs to update different parts of the page through state. Vite keeps the development and production build setup simple. Tailwind CSS helped me build the layout quickly with responsive utility classes.

The assistant uses local rule-based intent detection instead of a paid AI API. This keeps the project fully free-tier, avoids API keys or billing setup, and makes the live demo reliable for reviewers.

## Setup Instructions

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

## Website Sections

- Hero area
- Model listings
- Features
- Specs comparison
- Pricing
- Test drive booking form
- Contact details
- Persistent DriveAI assistant

## Assistant Query Types

| Example query | What the assistant does |
| --- | --- |
| `Show me SUVs` | Scrolls to the model section and filters the grid to SUV models. |
| `Show me SUVs under 20 lakhs` | Scrolls to the model section and shows SUVs priced under 20 lakhs. |
| `Compare your top two models` | Scrolls to the comparison section and loads the top two models by price. |
| `I'd like to book a test drive for your flagship model this Saturday in Kochi` | Scrolls to the booking form and fills the model, city, and date fields. |
| `Which car is best for a family of five?` | Scrolls to the models section, highlights family-friendly cars, and explains the recommendation. |
| `Show me prices in dollars` | Scrolls to the pricing section and converts prices from INR lakhs to USD. |
| `Show prices in rupees` | Scrolls to the pricing section and switches prices back to INR. |
| `Show me Sedan cars` | Scrolls to the model section and filters the grid to sedans. |
| `Show all cars again` | Clears model filters and resets the booking model, city, and date fields. |

## Free-Tier Note

This project does not use paid AI services. The assistant is implemented with local JavaScript checks for the supported query types. Voice input uses the browser Web Speech API where available, and typing works everywhere.

## What I Would Build Next

With another week, I would improve natural language parsing with more synonyms and fuzzy matching, improve the visual highlighting in the comparison table, persist assistant messages.