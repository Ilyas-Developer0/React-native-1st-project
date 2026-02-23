# Font Setup Instructions

Your project is now configured with font family support via Tailwind CSS and expo-font.

## Adding Custom Fonts

### Option 1: Use Downloaded Font Files (Recommended)

1. Download font files (TTF or OTF format) from Google Fonts or another source:
   - [Google Fonts](https://fonts.google.com)
   - Place files in `assets/fonts/` folder

2. Update `App.tsx` with your font files:

```tsx
import { useFonts } from 'expo-font'

const App = () => {
  const [fontsLoaded] = useFonts({
    'Inter-Regular': require('./assets/fonts/Inter-Regular.ttf'),
    'Inter-Bold': require('./assets/fonts/Inter-Bold.ttf'),
    'Merriweather-Regular': require('./assets/fonts/Merriweather-Regular.ttf'),
    // Add more fonts as needed
  })

  if (!fontsLoaded) {
    return <Text>Loading...</Text>
  }

  return (
    <View className="flex-1">
      <HomeScreen />
    </View>
  )
}
```

### Option 2: Use System Fonts (Current Setup)

The project is configured to use system fonts as fallback. Update any component with:

```tsx
<Text className="font-sans text-2xl font-bold">Heading</Text>
<Text className="font-serif text-base">Serif text</Text>
<Text className="font-mono text-sm">Monospace</Text>
```

## Available Font Families

From `tailwind.config.js`:
- **font-sans** - Sans serif (default: Inter, system-ui, sans-serif)
- **font-serif** - Serif (default: Merriweather, serif)
- **font-mono** - Monospace (default: Courier New, monospace)

## Font Sizes

- text-xs: 12px
- text-sm: 14px  
- text-base: 16px
- text-lg: 18px
- text-xl: 20px
- text-2xl: 24px
- text-3xl: 30px
- text-4xl: 36px

## Example Usage in Components

```tsx
<Text className="font-sans text-3xl font-bold">Main Title</Text>
<Text className="font-serif text-lg">Subtitle</Text>
<Text className="font-mono text-sm">Code</Text>
```
