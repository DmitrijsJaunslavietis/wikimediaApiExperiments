# Levelpath assignment

Wikipedia "who were born today" list

## Installation

1. in project root execute command `yarn` to install dependencies
2. then to start the local dev environment execute command `yarn dev`
   Project will start in your default browser with port `5173`

- To execute tests - execute command `yarn test`

## Main used tech stack

- react with vite
- typescript
- RTK (state management)
- RTK Query
- vitest
- prettier and lint
- husky precommit hook - to lint and prettier staged files

## Overview

The module consists of 1 view with possibility to fetch list of today historical births from wikipedia API.

## Application flow and features

App starts with empty screen and button to fetch todays births list.
While fetching there is Loading screen.
In case of error the Error modal will be shown.
In case there is data - list will be shown with text and birth year from api received response, in ascending order. Also button to change sorting direction will appear and in case list is longer than max items per page limit (hardcoded 10), the pagination component will be shown.
Basic styling were aplied, also saved vite boilerplate functionality regarding user OS light/dark scheme.

## Global state

State management has 1 reducer:

save fetched births array to store

## API

For working with wikipedia api RTK query were used.

## Tests

Main functionality are covered with tests using vitest library

## Additional

Added husky precommit hook to run staged files prettier and lint check/fix
