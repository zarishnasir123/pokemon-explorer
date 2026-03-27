# 🎮 Pokemon Project

A React application for exploring and discovering Pokémon! Browse through 200+ Pokémon with detailed stats, abilities, and characteristics using the [PokéAPI](https://pokeapi.co/).

## Features

- ✨ **Browse Pokémon**: View up to 200 Pokémon with beautiful card layouts
- 🔍 **Search Functionality**: Quickly find Pokémon by name
- 📊 **Detailed Stats**: View comprehensive information including:
  - Height & Weight
  - Speed & Attack stats
  - Type classification
  - Abilities
  - Base experience
- ⚡ **Fast & Responsive**: Built with React and Vite for optimal performance
- 🎨 **Clean UI**: Modern interface with icon support via react-icons

## Tech Stack

- **React 19.1+**: UI library
- **Vite 7+**: Build tool and dev server
- **PokéAPI**: Pokemon data source
- **react-icons**: Icon library
- **ESLint**: Code quality

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or navigate to the project directory:
```bash
cd pokemon_react
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint Code

```bash
npm run lint
```

## Project Structure

```
src/
├── App.jsx           # Main App component
├── Pokemon.jsx       # Pokemon list and search logic
├── PokemonCards.jsx  # Individual Pokemon card component
├── main.jsx          # Entry point
├── index.css         # Global styles
└── App.css           # App styles
```

## How It Works

1. The app fetches up to 200 Pokémon from the [PokéAPI](https://pokeapi.co/api/v2/pokemon)
2. For each Pokémon, it retrieves detailed information including sprites, stats, and abilities
3. Users can search through the list to filter Pokémon by name
4. Each Pokémon displays stats in an attractive card format

## API Reference

This project uses the free [PokéAPI](https://pokeapi.co/):
- Base URL: `https://pokeapi.co/api/v2/`
- Endpoints: `/pokemon` (list), `/pokemon/{id-or-name}` (details)

## Future Enhancements

- Add pagination for more Pokémon
- Filter by type
- Comparison feature
- Favorites/bookmarking
- Detailed view modal
- Evolution chains

## License

This project is open source and available under the MIT License.
