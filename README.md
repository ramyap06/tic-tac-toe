# Tic Tac Toe Game

## Overview
- this was originally made to learn the basics of HTML, CSS, and Javascript
- it is now a React + Typescript app with a two player mode and a one player mode against an AI

## Features
- **two player:** two people take turns on the same screen, X always goes first
- **one player:** choose to be X or O and play against an AI that never loses, so the best you can do is draw
- **minimax with depth:** the AI searches every possible move, picks the fastest win, and holds off a loss as long as it can
- **wooden board design:** SVG pieces on an oak board and carved walnut table

## How To Run
You need [Node.js](https://nodejs.org) (version 20.19+ or 22.12+).

```
cd myapp
npm install
npm run dev
```

Then open the link it prints in the terminal.

## Project Structure
- `myapp/`: the React + Typescript game
  - `src/App.tsx`: game state, turns, and the AI's thinking delay (`AI_DELAY_MS`)
  - `src/components/`: board, tabs, piece chooser, and messages
  - `src/utils/minimax.ts`: scores a board by searching all the moves after it
  - `src/utils/bestMove.ts`: picks the AI's move using minimax
- `learning-materials/`: my HTML, CSS, and Javascript practice, including the original vanilla JS version

## Completed
- [x] translated Vanilla Javascript to React + Typescript
- [x] made a one player version of this game against the computer
- [x] added depth to minimax so the AI picks the fastest win

## Next Steps
1. **AI vs AI:** have two AIs play each other and look at the results and possible moves. Every game should be a draw since both play perfectly, so the interesting part is how many different games are possible
2. **alpha-beta pruning:** skip branches that can't change the AI's choice, so minimax searches fewer boards
3. **caching and memoization:** save the scores of boards already searched, since different move orders can lead to the same board
4. **a bigger or 3D version:** try a larger board or a 3D board. These have far more possible moves, so the optimizations above should come first

## What I Intend To Learn
1. how to optimize an adversarial search (alpha-beta pruning and memoization)
2. how to measure and compare the cost of each optimization
3. how the search grows with a bigger or 3D board
