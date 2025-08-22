# Video Assets for Hero Section

## Required Video Files

To complete the video background implementation, you need to add the following video files to this directory:

### Primary Video File
- **Filename**: `hero-background.mp4`
- **Recommended specs**:
  - Format: MP4 (H.264 codec)
  - Resolution: 1920x1080 (Full HD) minimum
  - Duration: 30-60 seconds (will loop automatically)
  - File size: Under 10MB for optimal loading
  - Frame rate: 30fps
  - Audio: None (video will be muted)

### Fallback Images
Add these files to `../images/`:
- **hero-poster.jpg**: Poster image shown while video loads
- **hero-fallback.jpg**: Fallback image for browsers that don't support video

## Video Content Guidelines

The video should:
- Be emotionally compelling but appropriate for all audiences
- Show Ukrainian refugees, humanitarian aid, or related content
- Have good contrast for text overlay readability
- Be optimized for web delivery (compressed but high quality)

## Technical Notes

- The video will autoplay, loop, and be muted by default
- It's responsive and will scale to fit the hero section
- A gradient overlay is applied for better text readability
- Mobile users get performance optimizations
- Users with reduced motion preferences won't see autoplay

## Alternative Implementation

If you prefer to use a static image instead of video, you can:
1. Comment out the `<video>` element in the HeroSection component
2. Add a background image to the `.hero-background` CSS class
3. Keep the existing overlay for text readability