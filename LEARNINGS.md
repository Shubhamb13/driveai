# LEARNINGS.md

This challenge helped me understand that an AI assistant on a website should do more than show chat messages. The main learning was connecting a user query to real page actions. In this project, the assistant changes React state, scrolls to the correct section, filters cars, updates the comparison table, changes pricing currency, highlights family-friendly cars, and pre-fills the booking form.

I learned more about React state and component communication. The Assistant component collects the user input, but the main logic stays in App because App controls many sections of the page. I used a function prop like `onAsk` to send the query from the child component back to the parent. That helped me understand parent-to-child and child-to-parent data flow more clearly.

Another important learning was controlled form inputs. To let the assistant fill the booking form, the form fields needed to use React state with both `value` and `onChange`. I also learned that an input with `type="date"` needs a `YYYY-MM-DD` value, so I converted JavaScript Date values into that format before setting the booking date.

For the assistant itself, I chose local rule-based logic instead of a paid AI API. This keeps the challenge fully free-tier and avoids API keys, billing, or backend deployment issues. The limitation is that the assistant understands the query patterns I coded, not every possible sentence. If I had more time, I would improve the parser with more synonyms and fuzzy matching, add automated tests for each assistant query, polish the mobile assistant UI, and connect the booking form to a real backend or form service.

The main resources I used were React documentation for state and controlled components, MDN documentation for JavaScript Date and browser speech recognition, Vite documentation for build tooling, Tailwind CSS documentation for styling, and AI assistant feedback while debugging my implementation.
