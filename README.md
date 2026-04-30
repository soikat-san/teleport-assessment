# ✈️ Flight Schedule Management System

A high-performance, feature-rich flight management interface built with modern frontend architecture.
Designed to handle large datasets efficiently while maintaining a smooth and responsive user experience.

---

## 🚀 Live Features

- 🔍 Advanced filtering (Search, Date Range, Days, Status, Body Type)
- ✏️ Inline editing with validation and error handling
- 🗑️ Single & bulk deletion with async simulation
- ⚡ Virtualized table rendering for performance (`react-window`)
- 📱 Fully responsive (desktop + mobile accordion filters)
- 🎯 Optimistic UI updates for better UX
- 🧠 Smart state management using custom hooks
- 🎨 Clean UI using Tailwind + MUI hybrid approach

---

## 🧱 Tech Stack

| Layer          | Tech                           |
| -------------- | ------------------------------ |
| Framework      | React (Vite)                   |
| Language       | TypeScript                     |
| UI             | Tailwind CSS + Material UI     |
| Virtualization | react-window                   |
| State Logic    | Custom Hooks                   |
| Testing        | Vitest + React Testing Library |
| Date Handling  | dayjs                          |

---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── filters/        # Sidebar filters (accordion on mobile)
│   ├── layout/         # Header + Footer layout
│   └── table/
│       ├── cells/      # Individual cell components
│       ├── row/        # Virtualized row renderer
│       ├── header/     # Table header
│       └── index.tsx   # VirtualizedTable
│
├── hooks/
│   ├── flights.hook.ts         # Core business logic
│   └── flights-filter.hook.ts  # Filtering logic
│
├── types/    # Strongly typed models
├── data/     # Mock flight data
├── ui/       # Reusable MUI wrappers
├── util/     # Cell rendering + helpers
└── test/     # Test setup
```

---

## ⚡ Performance Optimizations

### 1. Virtualization

- Uses `react-window` to render only visible rows
- Handles large datasets efficiently

### 2. Memoized Row Rendering

- Prevents unnecessary re-renders
- Keeps scroll smooth even with updates

### 3. Lazy Loading

- Heavy components (MUI, icons) are lazy-loaded
- Reduces initial bundle size

---

## 🧠 State Management

Handled via a custom hook:

```ts
useFlights();
```

**Responsibilities:**

- Flight CRUD operations
- Selection state
- Editing state
- Async simulation (saving/deleting)
- Error handling

---

## ✏️ Editing Flow

1. Click **Edit**
2. Inline fields become editable
3. Save triggers async operation
4. **Success** → updates state  
   **Failure** → shows error + retry UI

---

## 🔍 Filtering System

**Supports:**

- Text Search (flight no, origin, destination)
- Date Range (with validation: end ≥ start)
- Days of Operation
- Status
- Body Type

Filtering is computed using:

```ts
useVisibleFlights();
```

---

## 📱 Responsive Design

### Desktop

- Sidebar filters always visible
- Full table layout

### Mobile

- Filters collapse into accordion
- Optimized spacing & touch targets

---

## 🧪 Testing

**Unit tests for:**

- Cells
- Row rendering
- Hooks (core logic)

**Built with:**

- [Vitest](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/)

**Run tests:**

```bash
npm run test < relative_file_path >
```

---

## 🛠️ Setup & Run

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Run tests
npm run test

# Build for production
npm run build

# View in production
npm run preview
```

---

## 🎯 Key Design Decisions

**Why `react-window`?**  
Efficient rendering for large datasets without DOM overload.

**Why custom hooks?**  
Encapsulates business logic cleanly and keeps components declarative.

**Why hybrid UI (Tailwind + MUI)?**

- **Tailwind** → layout & styling speed
- **MUI** → complex components (`DatePicker`, `TimePickers`)

---

## ⚠️ Edge Cases Handled

- Disabled interactions during async operations
- Prevention of invalid date ranges
- Editing conflicts
- Partial failures (error state per row)

---

## 🚀 Future Improvements

- [ ] Server-side pagination
- [ ] Column sorting
- [ ] Sticky columns
- [ ] Drag-and-drop column reordering
- [ ] Real API integration
- [ ] Dark mode 🌙

---

## 👨‍💻 Author

**Soikat Chakrabarty**

- 💼 Senior Software Engineer
- ⚛️ React / React Native / Next.js
- ☁️ AWS | Micro-frontends | Performance optimization

---

## ⭐ Final Thoughts

This project focuses on real-world frontend engineering practices:

- Performance-first rendering
- Clean architecture
- Scalable state management
- Strong TypeScript usage
- Production-like UX patterns

---

> Built as part of a frontend engineering assessment, but designed to reflect production-grade quality.
