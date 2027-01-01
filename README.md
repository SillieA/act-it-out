# Act It Out!

A pocket-sized party game with 325 cards: charades, songs to hum, impressions, and TV & film, with references people in the UK will know. Open the page on a phone, reveal a card where only the performer can see it, and follow the rule on the card while everyone else guesses. Tap **Next card** to hide the prompt before passing the phone; the next player taps **Reveal my card**.

Choose the **Kids' deck** for simple, funny actions to act out without talking, with no songs or famous people. Switching decks hides the current card and starts a fresh shuffle. Within a deck, every card is shown once before it reshuffles. No account, server or build step is needed.

Cards are colour-coded by task: red for acting (including TV & film), blue for humming, and purple for impressions. The instructions on each card also explain what to do.

## Run locally

Open `index.html` in a browser. Edit `cards.js` for the original deck or `kids-cards.js` for the kids' deck.

Run `node test.js` to check deck switching and shuffling.

## Publish on GitHub Pages

Push the files to the default branch and configure Pages to deploy from the root of that branch. The site uses relative paths and works at a GitHub Pages project URL.

This is an independent game inspired by charades, not an official Cranium product. The card selection is our own.
