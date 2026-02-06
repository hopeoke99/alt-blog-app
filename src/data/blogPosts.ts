import type { BlogPost } from './../types/blog';

// Mock blog data
export const blogPosts: BlogPost[] = [
  {
    id: '101',
    title: 'Teen Adolescence and Identity',
    excerpt: 'Exploring how teens form identity during adolescence.',
    content: `Adolescence is a critical stage where teens begin shaping their sense of self. 
  Peer influence, family dynamics, and social media all play roles in identity formation. 
  Encouraging open dialogue and providing safe spaces for self-expression helps teens 
  navigate this journey. Building resilience through mentorship, healthy routines, and 
  positive reinforcement ensures they grow into confident adults.`,
    date: '2024-03-01',
    author: 'Emily Carter',
    tags: ['Adolescence', 'Teen Growth', 'Identity'],
  },
  {
    id: '102',
    title: 'Church Growth Through Community Engagement',
    excerpt: 'How churches can thrive by connecting with their communities.',
    content: `Church growth is not just about numbers—it’s about impact. 
  Congregations that thrive often focus on outreach programs, small groups, and 
  digital presence. Hosting community events, offering support services, and 
  embracing technology like livestreams can expand reach. Growth happens when 
  churches live authentically, disciple intentionally, and serve compassionately.`,
    date: '2024-03-02',
    author: 'David Johnson',
    tags: ['Church Growth', 'Community', 'Faith'],
  },
  {
    id: '103',
    title: 'Investment Basics for Beginners',
    excerpt: 'A simple guide to starting your investment journey.',
    content: `Investing is a powerful way to build wealth, but beginners should start 
  with clear goals. Options include stocks, bonds, ETFs, and mutual funds. 
  Diversification reduces risk, while consistent contributions build long-term 
  stability. Avoid emotional decisions—patience and discipline are key. 
  Start small, learn continuously, and let compounding work in your favor.`,
    date: '2024-03-03',
    author: 'Sophia Lee',
    tags: ['Investment', 'Finance', 'Wealth Building'],
  },
  {
    id: '104',
    title: 'Stock Market Insights for 2024',
    excerpt: 'Key lessons from the stock market this year.',
    content: `The 2024 stock market was shaped by inflation, interest rates, and 
  geopolitical shifts. Tech and energy sectors showed resilience, while investors 
  learned the importance of diversification. Staying calm during volatility and 
  focusing on fundamentals proved effective. Looking ahead, monitoring global 
  economic trends will help identify opportunities in 2025.`,
    date: '2024-03-04',
    author: 'Michael Brown',
    tags: ['Stocks', 'Market Trends', 'Finance'],
  },
  {
    id: '105',
    title: 'Forex Trading Strategies for Beginners',
    excerpt: 'Simple strategies to start trading forex safely.',
    content: `Forex trading offers opportunities but requires discipline. 
  Beginners can start with trend-following, breakout trading, or moving average 
  crossovers. Risk management is crucial—set stop-loss orders and never risk more 
  than a small percentage of capital. With practice and patience, these strategies 
  help build confidence while minimizing losses.`,
    date: '2024-03-05',
    author: 'Rachel Adams',
    tags: ['Forex', 'Trading', 'Finance'],
  },
  {
    id: '1',
    title: 'Getting Started with React',
    excerpt:
      'Learn the basics of React and how to create your first component.',
    content: `React is a JavaScript library for building user interfaces. It lets you compose complex UIs from small, isolated pieces of code called "components".

## What is React?
React is declarative, component-based, and learn-once-write-anywhere. With React, you can build encapsulated components that manage their own state, then compose them to make complex UIs.

## Key Concepts
- **Components**: The building blocks of React applications
- **JSX**: Syntax extension for JavaScript
- **Props**: Read-only data passed to components
- **State**: Mutable data managed within components
- **Hooks**: Functions that let you use state and other React features

Start your React journey today!`,
    date: '2024-01-15',
    author: 'John Doe',
    tags: ['React', 'JavaScript', 'Frontend'],
  },
  {
    id: '2',
    title: 'Mastering React Hooks',
    excerpt: 'Deep dive into React Hooks and how to use them effectively.',
    content: `React Hooks revolutionized how we write React components by allowing us to use state and lifecycle features in function components.

## useState Hook
The useState hook lets you add state to function components:

\`\`\`javascript
const [count, setCount] = useState(0);
\`\`\`

## useEffect Hook
Use useEffect for side effects in function components:

\`\`\`javascript
useEffect(() => {
  document.title = \`Count: \${count}\`;
}, [count]);
\`\`\`

## Custom Hooks
You can build your own hooks to extract component logic into reusable functions:

\`\`\`javascript
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.log(error);
    }
  };

  return [storedValue, setValue];
}
\`\`\`

Master these hooks to write cleaner, more maintainable React code!`,
    date: '2024-01-20',
    author: 'Jane Smith',
    tags: ['React', 'Hooks', 'TypeScript'],
  },
  {
    id: '3',
    title: 'React Router v6 Guide',
    excerpt:
      'Complete guide to routing in React applications with React Router v6.',
    content: `React Router v6 introduces several improvements and simplifications over previous versions.

## Key Changes in v6
- **Routes instead of Switch**: The \`<Switch>\` component is replaced with \`<Routes>\`
- **Relative routing**: Routes and links are relative by default
- **Nested routes**: Simplified nested route configuration
- **Object-based routes**: New \`useRoutes()\` hook for object-based routing

## Basic Setup
\`\`\`jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users/:id" element={<UserProfile />} />
      </Routes>
    </BrowserRouter>
  );
}
\`\`\`

## Data Loading
React Router v6.4+ introduces data APIs:

\`\`\`jsx
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    loader: () => fetchData(),
  },
]);
\`\`\`

Upgrade to v6 for a better developer experience!`,
    date: '2024-01-25',
    author: 'Mike Johnson',
    tags: ['Routing', 'React Router', 'SPA'],
  },
  {
    id: '4',
    title: 'TypeScript with React',
    excerpt: 'Type-safe React development with TypeScript.',
    content: `TypeScript brings static typing to React, catching errors at compile time and improving developer experience.

## Typing Props
\`\`\`typescript
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ label, onClick, disabled = false, variant = 'primary' }) => {
  return (
    <button onClick={onClick} disabled={disabled} className={\`btn btn-\${variant}\`}>
      {label}
    </button>
  );
};
\`\`\`

## Typing Hooks
\`\`\`typescript
const [user, setUser] = useState<User | null>(null);
const [loading, setLoading] = useState<boolean>(true);
const ref = useRef<HTMLInputElement>(null);
\`\`\`

## Generic Components
\`\`\`typescript
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

function List<T>({ items, renderItem }: ListProps<T>) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}
\`\`\`

TypeScript makes your React code more robust and maintainable!`,
    date: '2024-02-01',
    author: 'Sarah Williams',
    tags: ['TypeScript', 'React', 'Type Safety'],
  },
];
