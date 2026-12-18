# Lab 4 — Dynamic Task Dashboard

**Student:** Baran Ozakdag (230408039@st.biruni.edu.tr)

## File organization

```
lab4/
├── index.html       Dashboard markup: heading, load button, status paragraph, task container
├── styles.css       Minimal dashboard styling and completed-task line-through
├── taskManager.js   Task and TaskManager classes with immutable id and immutable updates
├── api.js           fetchTasks(): Promise with a 1.5 second setTimeout simulating a server
├── main.js          Loads tasks, tests JSON round-trip, renders DOM, wires toggle/delete events
└── README.md
```

## How to run

ES modules do not load from `file://` in most browsers, so serve the folder with any static server:

```bash
python -m http.server 5500
# then open http://localhost:5500/
```

Click **Load Tasks**. After 1.5 seconds the three tasks appear. Toggle a task to flip its
completion state (completed tasks get the `completed` class and a line-through style), or delete
it to remove it from the list.

## Implementation notes

- **`Task`** uses `Object.defineProperty(this, 'id', { writable: false, configurable: false })`.
  `toggle()` returns a brand-new `Task` with the flipped `completed` value.
- **`TaskManager`** replaces `this.tasks` with a new array in every method (`setTasks`,
  `addTask`, `removeTask`, `toggleTask`); the old array is never mutated.
- **`api.js`** resolves the raw data after 1500 ms inside a Promise.
- **`main.js`** shows `Loading tasks...` before awaiting, converts the raw array with
  `JSON.stringify` → `JSON.parse`, creates `Task` instances, stores them in `TaskManager`, clears
  the status message, and renders with `createElement` / `appendChild`.
- Events are attached with `addEventListener`; there are no inline HTML event handlers.
- The async code is wrapped in `try/catch/finally` so failures show a readable message and the
  button is re-enabled.

## Challenges

1. **Immutable id while still using `new Task`.** Because `toggle()` builds a new `Task`, the
   read-only `id` descriptor has to be applied inside the constructor on every new instance.
2. **JSON round-trip before rendering.** `JSON.parse` produces plain objects, so they must be
   converted back to `Task` instances before `TaskManager` can call `toggle()`.
3. **Render after every change.** Toggle and delete handlers call `renderTasks()` after updating
   the manager; `replaceChildren()` keeps the DOM in sync with the current `tasks` array.
4. **Error handling and button state.** Using `try/catch/finally` prevents the page from getting
   stuck on "Loading tasks..." if the simulated request fails.
