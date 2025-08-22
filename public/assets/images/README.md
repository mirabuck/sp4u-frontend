# Image Assets for Hero Section

## Required Image Files

To complete the video background implementation, add these image files to this directory:

### Hero Images
- **hero-poster.jpg**: Poster image displayed while the video loads (1920x1080 recommended)
- **hero-fallback.jpg**: Fallback image for browsers that don't support video or when video fails to load (1920x1080 recommended)

## Image Guidelines

The images should:
- Be high quality and emotionally compelling
- Show Ukrainian refugees, humanitarian aid, or related content
- Have good contrast for text overlay readability
- Be optimized for web (compressed but maintain quality)
- Match the overall tone and branding of Safe Passage 4 Ukraine

## Technical Specifications

- **Format**: JPEG or WebP
- **Resolution**: 1920x1080 (16:9 aspect ratio)
- **File size**: Under 500KB each for optimal loading
- **Color space**: sRGB
- **Compression**: Optimize for web delivery

## Temporary Solution

Until you add the actual images, the component will:
1. Show a dark blue background color as fallback
2. Display the video overlay gradient
3. Maintain all text readability and functionality

The video background will work once you add:
- `hero-background.mp4` to the `/videos/` directory
- These poster and fallback images to this directory