// To add a challenge: create ./<slug>/index.jsx and list it here.
const catalog = {
  "UI Components": [
    ["tabs", "Tabs", "Switch between panels, showing one at a time."],
    [
      "breadcrumbs",
      "Breadcrumbs",
      "Walk into folders and jump back up the path.",
    ],
    [
      "toast",
      "Toast Notifications",
      "Stacked messages that dismiss themselves.",
    ],
    ["tooltip", "Tooltip", "A hint shown on hover or keyboard focus."],
    [
      "context-menu",
      "Context Menu",
      "A custom right-click menu that stays in bounds.",
    ],
    [
      "side-drawer",
      "Side Drawer",
      "A panel that slides in from the edge of the screen.",
    ],
    ["split-pane", "Split Pane", "Two panels with a divider you can drag."],
    [
      "nested-checkboxes",
      "Nested Checkboxes",
      "A tree where parents and children stay in step.",
    ],
    [
      "image-gallery",
      "Image Gallery",
      "Thumbnails that open in a lightbox with keyboard control.",
    ],
    [
      "image-compare",
      "Image Compare",
      "Slide between a before and an after picture.",
    ],
    ["read-more", "Read More", "Shorten long text without cutting a word."],
    [
      "copy-to-clipboard",
      "Copy to Clipboard",
      "Copy a code and confirm it for a moment.",
    ],
    [
      "skeleton-loader",
      "Skeleton Loader",
      "Grey placeholders that hold the layout while data loads.",
    ],
    [
      "scroll-progress",
      "Scroll Progress",
      "Show how far a reader has got, with a way back to the top.",
    ],
    [
      "traffic-light",
      "Traffic Light",
      "Lights that change on their own timings.",
    ],
    ["calendar", "Calendar", "Move between months and choose a date."],
    ["analog-clock", "Analog Clock", "A clock face with moving hands."],

    ["star", "Star Rating", "Ratings can be selected on click of star."],
    [
      "event-bubble",
      "Event Bubbling",
      "Inner clicks restore cumulatively; outer click resets all boxes.",
    ],
    [
      "event-capture",
      "Event Capturing",
      "Outer capture resets on the way down; inner capture restores and stops.",
    ],
    [
      "call-stack",
      "Call Stack and Event Loop",
      "Step through a script and see which task runs when.",
    ],
  ],
  "Forms and Input": [
    [
      "chips-input",
      "Chips Input",
      "Add tags with Enter and remove them with Backspace.",
    ],
    [
      "multi-step-form",
      "Multi-step Form",
      "Validated steps that keep their answers, then a summary.",
    ],
    ["dynamic-form", "Dynamic Form", "Add and remove rows of fields."],
    [
      "dependent-selects",
      "Dependent Selects",
      "The second list depends on the first choice.",
    ],
    [
      "password-strength",
      "Password Strength",
      "Check a password against rules as you type.",
    ],
    [
      "card-input",
      "Card Number Input",
      "Group digits while typing and catch mistyped numbers.",
    ],
    [
      "character-counter",
      "Character Counter",
      "Count characters and warn near the limit.",
    ],
    [
      "mention-input",
      "Mention Input",
      "Type @ to choose a person without leaving the keyboard.",
    ],
    [
      "inline-edit",
      "Inline Edit",
      "Click text to change it. Enter saves and Escape cancels.",
    ],
    ["price-range", "Price Range", "Two sliders that cannot cross each other."],
    [
      "color-mixer",
      "Color Mixer",
      "Mix red, green and blue, with text that stays readable.",
    ],
    ["file-upload", "File Upload", "Choose or drop images and preview them."],
    [
      "temperature-converter",
      "Temperature Converter",
      "Three linked fields that update each other.",
    ],
    [
      "searchable-dropdown",
      "Searchable Dropdown",
      "A reusable select with search, quick with 5,000 options.",
    ],
  ],
  "Data and Lists": [
    ["data-table", "Data Table", "Search rows and sort by any column."],
    [
      "transfer-list",
      "Transfer List",
      "Move selected items between two lists.",
    ],
    [
      "product-filter",
      "Product Filter",
      "Combine category, price and sort order.",
    ],
    [
      "bulk-select",
      "Bulk Select",
      "Select all, or hold Shift to select a range.",
    ],
    ["bar-chart", "Bar Chart", "A chart drawn with plain elements."],
    [
      "activity-heatmap",
      "Activity Heatmap",
      "A grid of days shaded by how busy they were.",
    ],
    [
      "text-highlighter",
      "Text Highlighter",
      "Mark every match of a search in a passage.",
    ],
    ["json-viewer", "JSON Viewer", "Paste JSON and explore it as a tree."],
    [
      "csv-table",
      "CSV Table",
      "Turn CSV into a table, quoted commas included.",
    ],
    [
      "markdown-preview",
      "Markdown Preview",
      "A small Markdown parser with a live preview.",
    ],
  ],
  "Custom Hooks": [
    [
      "use-local-storage",
      "useLocalStorage",
      "State that survives a page reload.",
    ],
    [
      "use-click-outside",
      "useClickOutside",
      "Close a panel when the user clicks elsewhere.",
    ],
    [
      "use-window-size",
      "useWindowSize",
      "Track the size of the browser window.",
    ],
    ["use-previous", "usePrevious", "Compare a value with the one before it."],
    [
      "use-interval",
      "useInterval",
      "An interval that can pause and change speed.",
    ],
    ["use-key-press", "useKeyPress", "Know whether a key is held down."],
    [
      "use-media-query",
      "useMediaQuery",
      "Respond to a CSS media query in JavaScript.",
    ],
    [
      "use-online-status",
      "useOnlineStatus",
      "Tell the user when the connection drops.",
    ],
    ["use-idle", "useIdle", "Notice when the user has stopped doing anything."],
  ],
  HTML: [
    [
      "semantic-layout",
      "Semantic Layout",
      "Replace a page full of divs with meaningful elements.",
    ],
    [
      "accessible-form",
      "Accessible Form",
      "Labels, grouping and validation from the browser.",
    ],
    [
      "html-data-table",
      "Accessible Table",
      "Headings that make sense for every number.",
    ],
    [
      "native-dialog",
      "Native Dialog",
      "Confirm an action with the dialog element.",
    ],
    [
      "html-faq",
      "FAQ without JavaScript",
      "Questions that open one at a time.",
    ],
  ],
  "JavaScript Questions": [
    [
      "promise-polyfills",
      "Promise Polyfills",
      "Write Promise.all, allSettled, any and race.",
    ],
    [
      "retry-promise",
      "Retry a Promise",
      "Try a failing request again, waiting longer each time.",
    ],
    [
      "promise-pool",
      "Promise Pool",
      "Run many async tasks with a limit on how many run at once.",
    ],
    [
      "batch-requests",
      "Batch Requests",
      "Combine many lookups into a single API call.",
    ],
    [
      "debounce-and-throttle",
      "Debounce and Throttle",
      "Write both functions from scratch.",
    ],
    [
      "flatten-array",
      "Flatten an Array",
      "Unpack nested arrays to a given depth.",
    ],
    [
      "deep-clone",
      "Deep Clone",
      "Copy nested data, including objects that contain themselves.",
    ],
    ["memoize", "Memoize", "Remember results for any kind of argument."],
    ["curry", "Curry", "Take arguments one at a time or in groups."],
    ["array-polyfills", "Array Polyfills", "Write map, filter and reduce."],
    [
      "call-apply-bind",
      "Call, Apply and Bind",
      "Control what this means without the built-in methods.",
    ],
    [
      "event-emitter",
      "Event Emitter",
      "Subscribe, unsubscribe, listen once and emit.",
    ],
    ["rename-keys", "Rename Keys", "Rename a key everywhere in nested data."],
    ["spiral-matrix", "Spiral Matrix", "Read a grid from the outside in."],
    ["lru-cache", "LRU Cache", "A cache that drops what was used longest ago."],
    [
      "group-by",
      "Group By",
      "Sort items into groups by a property or function.",
    ],
    [
      "deep-equal",
      "Deep Equal",
      "Check whether two values have the same contents.",
    ],
    ["get-by-path", "Get by Path", "Read nested data safely, with a fallback."],
    [
      "flatten-object",
      "Flatten an Object",
      "Turn nested data into flat keys for an export.",
    ],
    [
      "array-to-tree",
      "Array to Tree",
      "Nest a flat list of comments into threads.",
    ],
    [
      "merge-intervals",
      "Merge Intervals",
      "Join overlapping meetings into busy blocks.",
    ],
    [
      "parse-query-string",
      "Parse a Query String",
      "Read filters from a URL into an object.",
    ],
    ["object-diff", "Object Diff", "List what was added, removed or changed."],
    [
      "share-requests",
      "Share Requests",
      "Send one request when many callers want the same data.",
    ],
  ],
  "Interview Practice": [
    [
      "searchable-list",
      "Searchable List",
      "Filter a list of items in real time based on user search input.",
    ],
    [
      "paginated-list",
      "Paginated List",
      "Search users with debounced server-side filtering and limit/skip pagination.",
    ],
    [
      "undo-redo",
      "Undo / Redo",
      "Track state history stacks to step backward and forward through changes.",
    ],
    [
      "task-board",
      "Task Board",
      "Load tasks, group them by user and filter them.",
    ],
    [
      "live-orders",
      "Live Orders",
      "Check for new orders and highlight them for a moment.",
    ],
    [
      "editable-notes",
      "Editable Notes",
      "Edit one note at a time, with save and cancel.",
    ],
    ["code-review", "Code Review", "Find and fix the security holes and bugs."],
    [
      "parcel-stations",
      "Parcel Stations",
      "Find the busy stations that lead to a scanner.",
    ],
    [
      "trail-walk",
      "Trail Walk",
      "Follow the forks to an exit, or notice a loop.",
    ],
    [
      "quick-questions",
      "Quick Questions",
      "Short answers to common front-end theory questions.",
    ],
    [
      "output-questions",
      "What Does It Print?",
      "Guess the output of 12 short pieces of JavaScript.",
    ],
    [
      "react-bugs",
      "React Bug Hunt",
      "Find the mistake in eight pieces of React code.",
    ],
    [
      "nested-comments",
      "Nested Comments",
      "Reply to any comment, at any depth.",
    ],
    [
      "infinite-scroll",
      "Infinite Scroll",
      "Load more as the reader gets near the end.",
    ],
    [
      "tic-tac-toe",
      "Tic-Tac-Toe",
      "A two-player game with undo.",
    ],
    [
      "feature-flags",
      "Feature Flags",
      "Turn parts of a page on and off.",
    ],
    [
      "valid-brackets",
      "Valid Brackets",
      "Check that every bracket is closed in order.",
    ],
    [
      "top-words",
      "Top Words",
      "Count the most used words in a text.",
    ],
    [
      "longest-unique-text",
      "Longest Unique Text",
      "Find the longest part without a repeated character.",
    ],
  ],
  Games: [
    ["memory-game", "Memory Game", "Find every matching pair of cards."],
    ["connect-four", "Connect Four", "Drop discs and line up four."],
    ["snake", "Snake", "Eat, grow, and avoid the walls and yourself."],
    ["game-2048", "2048", "Slide and merge tiles to reach 2048."],
    ["minesweeper", "Minesweeper", "Clear the board without hitting a mine."],
    [
      "sliding-puzzle",
      "Sliding Puzzle",
      "Put the numbers in order using one empty space.",
    ],
    ["simon-says", "Simon Says", "Repeat a color sequence that keeps growing."],
    ["word-guess", "Word Guess", "Find a five-letter word in six tries."],
    ["hangman", "Hangman", "Guess the word one letter at a time."],
    [
      "rock-paper-scissors",
      "Rock Paper Scissors",
      "First to five against the computer.",
    ],
    [
      "whack-a-mole",
      "Whack a Mole",
      "Hit as many moles as you can in 20 seconds.",
    ],
    ["typing-test", "Typing Test", "Measure typing speed and accuracy."],
  ],
  Apps: [
    [
      "expense-tracker",
      "Expense Tracker",
      "Record income and expenses with a running balance.",
    ],
    [
      "bill-splitter",
      "Bill Splitter",
      "Add a tip and share the bill to the last paisa.",
    ],
    ["seat-booking", "Seat Booking", "Choose cinema seats and see the price."],
    ["poll", "Poll", "Vote once and see the results as bars."],
    ["chat", "Chat", "Send messages to a bot that takes a moment to reply."],
    ["pomodoro", "Pomodoro Timer", "Switch between focus and break sessions."],
    [
      "habit-tracker",
      "Habit Tracker",
      "Tick off a week of habits and count streaks.",
    ],
    ["flashcards", "Flashcards", "Flip cards and repeat the ones you missed."],
    [
      "drawing-pad",
      "Drawing Pad",
      "Draw on a canvas with a mouse, pen or finger.",
    ],
    [
      "food-ordering",
      "Food Ordering",
      "Filter and sort restaurants, with a cart that updates live.",
    ],
    [
      "feedback-reviews",
      "Feedback and Reviews",
      "Rate, filter and vote on reviews, with an average score.",
    ],
    [
      "login-and-profile",
      "Login and Profile",
      "Log in, edit a profile and log out again.",
    ],
  ],
};

export const challenges = Object.entries(catalog).flatMap(([category, items]) =>
  items.map(([slug, title, description]) => ({
    slug,
    title,
    description,
    category,
  })),
);

export const findChallenge = (slug) =>
  challenges.find((item) => item.slug === slug);

export const groupByCategory = (items) =>
  Object.keys(catalog)
    .map((category) => ({
      category,
      items: items.filter((item) => item.category === category),
    }))
    .filter((group) => group.items.length > 0);
