React Query
├── Boards API
├── Cards API
├── Tasks API
└── Cache + invalidate

Context API
└── AuthProvider
    ├── user
    ├── token
    └── login/logout

Redux Toolkit
├── recentBoards
├── pinnedBoards
├── app ui
└── toast/global loading

Zustand
└── Cards screen UI
    ├── open modal
    ├── drag-drop temp state
    ├── add card input
    ├── editing card
    └── optimistic board UI




flow redux 

UI Button Click
      │
      ▼
dispatch(action)
      │
      ▼
slice reducer chạy
      │
      ▼
state update
      │
      ▼
component re-render