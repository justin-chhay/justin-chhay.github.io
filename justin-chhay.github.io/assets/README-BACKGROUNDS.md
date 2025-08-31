# Background Images Instructions

## Required Images

Place your custom background images in this `/assets/` folder:

### 1. Day Background (Light Mode)
- **Filename:** `cityscape-day.png` 
- **Recommended size:** 1920x1080 or higher
- **Style:** Bright, daytime cityscape or landscape
- **Color palette:** Light, warm colors work best

### 2. Night Background (Dark Mode)  
- **Filename:** `cityscape-night.png`
- **Recommended size:** 1920x1080 or higher  
- **Style:** Dark, nighttime cityscape or landscape
- **Color palette:** Dark, cool colors work best

## Image Guidelines

- **Format:** PNG preferred (supports transparency), JPG also works
- **Quality:** High resolution for crisp display on all devices
- **Style:** Pixelated art style recommended to match your theme
- **Opacity:** Images will be displayed at 10-15% opacity, so contrast is important

## Current Setup

The CSS automatically handles:
- ✅ Image swapping based on light/dark mode
- ✅ Smooth transitions between modes
- ✅ Responsive scaling across all devices
- ✅ Fixed background positioning
- ✅ Overlay to ensure text readability

## How It Works

1. **Light Mode:** Shows `cityscape-day.png` at 10% opacity
2. **Dark Mode:** Shows `cityscape-night.png` at 15% opacity  
3. **Overlay:** Semi-transparent layer ensures your content remains readable
4. **Transition:** Smooth 0.3s animation when switching modes

Replace the placeholder filenames in this folder with your custom artwork!
