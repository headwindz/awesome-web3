# Awesome web3 📚

A comprehensive web3 educational platform featuring a complete timeline of cryptocurrency and blockchain history, an extensive glossary of web3 terms, and curated learning resources.

## 🌟 Features

### Learn

- 32 lessons for readers learning Web3 concepts, with interactive demonstrations, knowledge checks, and optional references
- Open `/learn` to browse the course

### 📅 Interactive timeline

- Comprehensive chronological timeline of web3 history
- Filter events by year with an intuitive interface
- Detailed descriptions with links to primary sources

### 📖 Web3 glossary

- Extensive dictionary of web3, blockchain, and cryptocurrency terms
- Search across term names, aliases, and definitions
- Clear, concise definitions for beginners and experts alike
- Topic navigation and shareable pages for individual terms
- Examples, related terms, and further reading on each entry page, with diagrams for selected workflows

### 🔗 Curated resources

- Categorized collection of web3 learning materials
- Links to tools, documentation, tutorials, and educational content
- Filter resources by category for easy discovery

## 🚀 Getting started - Local development

### Prerequisites

- Node.js 18+
- pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/awesome-web3.git

# Navigate to the project directory
cd awesome-web3

# Install dependencies
pnpm install

# Run the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🛠️ Tech stack

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI primitives
- **Content:** MDX for event descriptions

## 📁 Project structure

```
awesome-web3/
├── app/                   # Next.js app directory
│   ├── page.tsx           # Timeline homepage
│   ├── glossary/          # Glossary feature
│   └── resources/         # Resources section
├── components/            # Reusable React components
├── data/                  # Data files
│   ├── events/            # MDX files for timeline events
│   └── glossary.json      # Glossary definitions
├── lib/                   # Utility functions and helpers
└── public/                # Static assets
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Add historical events:** Submit new significant web3 events with proper documentation
2. **Expand the glossary:** Add new terms or improve existing definitions
3. **Share resources:** Suggest valuable learning resources and tools
4. **Improve documentation:** Help make the content more accessible

### Editing a Learn lesson

Edit the chapter module in `data/learn/lessons/` and add new lesson IDs to `data/learn/curriculum.ts` in teaching order. Keep existing IDs stable for `#lesson/<id>` links. Define references in `data/learn/sources.ts`. The original wallet lesson uses `data/learn/sections.json`, `data/learn/wallet.json`, and `data/learn/flows.ts`.

Reusable lesson interfaces live in `components/learn/`. The wallet and demonstration calculations live in `lib/learn/`. Run `npm run test:learn` with Node.js 22.18 or later to validate routes, lesson data, and simulations.

### Adding a new event

Create a new MDX file in the appropriate year/month directory:

```bash
data/events/YYYY/MM/event-name.mdx
```

### Adding a new glossary term

Add an entry to `data/glossary.json` using one of the topic IDs in `app/glossary/constant.ts`. The term name generates the entry URL, so changing the name can change its URL.

Keep the definition short for the index and use `detail` for an example, mechanism, or caveat. Give each entry at least two relevant further-reading links. List related entries by their exact term names. Use optional `aliases` for alternate search terms and optional `flow` steps for a process diagram.

```json
{
  "term": "New Term",
  "topic": "blockchain-basics",
  "definition": "Definition of the new term.",
  "detail": "An example that shows how the term is used.",
  "sources": [
    { "title": "Primary reference", "url": "https://example.com/specification" },
    { "title": "Further explanation", "url": "https://example.com/guide" }
  ],
  "related": ["Blockchain"]
}
```

### Adding a new resource

Add a new entry in the `data/resources.json` file:

```json
{
  "title": "Resource Title",
  "url": "https://resource-link.com",
  "category": "Category Name",
  "description": "Brief description of the resource."
}
```

## 📝 License

This project is open source and available under the MIT License.

Built with ❤️ for the Web3 community
