/**
 * Video Background Utility
 * Handles video loading, fallbacks, and performance optimizations
 */

export class VideoBackgroundManager {
  constructor(videoElement) {
    this.video = videoElement;
    this.hasLoaded = false;
    this.init();
  }

  init() {
    if (!this.video) return;

    // Handle video loading states
    this.video.addEventListener('loadstart', () => {
      console.log('Video loading started');
    });

    this.video.addEventListener('canplay', () => {
      this.hasLoaded = true;
      this.video.style.opacity = '1';
      console.log('Video ready to play');
    });

    this.video.addEventListener('error', (e) => {
      console.warn('Video failed to load:', e);
      this.handleVideoError();
    });

    // Optimize for mobile
    if (this.isMobile()) {
      this.optimizeForMobile();
    }

    // Handle reduced motion preference
    if (this.prefersReducedMotion()) {
      this.handleReducedMotion();
    }

    // Handle visibility changes (pause when tab is hidden)
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.video.pause();
      } else if (this.hasLoaded) {
        this.video.play().catch(() => {
          // Autoplay might be blocked, that's okay
        });
      }
    });
  }

  handleVideoError() {
    // Hide video and show fallback image
    this.video.style.display = 'none';
    
    // Add fallback background to parent
    const parent = this.video.parentElement;
    if (parent) {
      parent.style.backgroundImage = 'url(/assets/images/hero-fallback.jpg)';
      parent.style.backgroundSize = 'cover';
      parent.style.backgroundPosition = 'center';
    }
  }

  isMobile() {
    return window.innerWidth <= 768 || 
           /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }

  prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  optimizeForMobile() {
    // On mobile, we might want to pause the video to save bandwidth
    if (this.video) {
      this.video.preload = 'metadata'; // Only load metadata, not the full video
    }
  }

  handleReducedMotion() {
    if (this.video) {
      this.video.pause();
      this.video.currentTime = 0; // Show first frame
    }
  }

  // Public methods for external control
  play() {
    if (this.video && this.hasLoaded) {
      return this.video.play();
    }
  }

  pause() {
    if (this.video) {
      this.video.pause();
    }
  }

  setVolume(volume) {
    if (this.video) {
      this.video.volume = Math.max(0, Math.min(1, volume));
    }
  }
}

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const heroVideo = document.querySelector('.hero-video');
  if (heroVideo) {
    new VideoBackgroundManager(heroVideo);
  }
});