<script>
  import { onMount, onDestroy } from 'svelte';

  export let startValue = 0;
  export let endValue = 100;
  export let duration = 2000; // milliseconds
  export let prefix = '';
  export let suffix = '';

  let currentValue = startValue;
  let element; // For bind:this
  let observer;
  let animationFrameId;
  let hasAnimated = false; // Ensure animation runs only once

  function animateCount(timestamp) {
    if (startTime === undefined) {
      startTime = timestamp;
    }
    const elapsed = timestamp - startTime;

    if (elapsed < duration) {
      currentValue = Math.floor(startValue + (elapsed / duration) * (endValue - startValue));
      animationFrameId = requestAnimationFrame(animateCount);
    } else {
      currentValue = endValue;
    }
  }

  let startTime;

  function handleIntersect(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true; // Mark as animated
        startTime = undefined; // Reset start time for animation
        animationFrameId = requestAnimationFrame(animateCount);
        if (observer && element) { // Unobserve after animation starts
          observer.unobserve(element);
        }
      }
    });
  }

  onMount(() => {
    // Ensure IntersectionObserver is available (it is in modern browsers)
    if (typeof IntersectionObserver !== 'undefined' && element) {
      observer = new IntersectionObserver(handleIntersect, {
        threshold: 0.1, // Trigger when 10% of the element is visible
      });
      observer.observe(element);
    } else {
      // Fallback for older browsers or if element is not found (should not happen with bind:this)
      currentValue = endValue; // Just show the end value
      console.warn('IntersectionObserver not supported or element not found for ImpactCounter.');
    }
  });

  onDestroy(() => {
    if (observer && element) {
      observer.unobserve(element);
    }
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
    }
  });
</script>

<span bind:this={element}>{prefix}{currentValue}{suffix}</span>
