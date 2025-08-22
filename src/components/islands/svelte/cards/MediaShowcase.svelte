<script>
  import { onMount } from 'svelte';
  
  const logos = [
    { src: '/assets/brand/logos/logo-lbb.png', alt: 'Little Black Book' },
    { src: '/assets/brand/logos/logo-reuters.png', alt: 'Reuters' },
    { src: '/assets/brand/logos/logo-nyt.png', alt: 'The New York Times' },
    { src: '/assets/brand/logos/logo-wsn.png', alt: 'WSN' },
    { src: '/assets/brand/logos/logo-rsau.png', alt: 'RSAU' }
  ];
  
  let currentPage = 0;
  let itemsPerPage = 4;
  let totalPages = Math.ceil(logos.length / itemsPerPage);
  
  function next() {
    currentPage = (currentPage + 1) % totalPages;
  }
  
  function prev() {
    currentPage = (currentPage - 1 + totalPages) % totalPages;
  }
  
  $: visibleLogos = logos.slice(
    currentPage * itemsPerPage, 
    Math.min((currentPage + 1) * itemsPerPage, logos.length)
  );
  
  onMount(() => {
    const interval = setInterval(next, 8000);
    return () => clearInterval(interval);
  });
</script>

<section class="media-showcase">
  <div class="container">
    <h2>AS FEATURED IN</h2>
    
    <div class="logos-container">
      <button class="nav-button prev" on:click={prev} aria-label="Previous logos">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>
      
      <div class="logos-grid">
        {#each visibleLogos as logo}
          <div class="logo-item">
            <img src={logo.src} alt={logo.alt} />
          </div>
        {/each}
      </div>
      
      <button class="nav-button next" on:click={next} aria-label="Next logos">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>
    </div>
  </div>
</section>

<style>
  .media-showcase {
    padding: 80px 0;
    background-color: var(--color-white);
  }
  
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    text-align: center;
  }
  
  h2 {
    font-size: 2rem;
    margin-bottom: 50px;
    color: var(--color-ukraine-blue);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-family: var(--font-primary);
  }
  
  .logos-container {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }
  
  .logos-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 40px;
    width: 100%;
    max-width: 1000px;
  }
  
  .logo-item {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100px;
  }
  
  .logo-item img {
    max-width: 100%;
    max-height: 80px;
    object-fit: contain;
    filter: grayscale(100%);
    opacity: 0.8;
    transition: filter 0.3s ease, opacity 0.3s ease;
  }
  
  .logo-item:hover img {
    filter: grayscale(0%);
    opacity: 1;
  }
  
  .nav-button {
    background-color: transparent;
    border: 2px solid var(--color-ukraine-blue);
    color: var(--color-ukraine-blue);
    width: 50px;
    height: 50px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background-color 0.3s ease, color 0.3s ease;
    margin: 0 20px;
  }
  
  .nav-button:hover {
    background-color: var(--color-ukraine-blue);
    color: var(--color-white);
  }
  
  .nav-button svg {
    width: 24px;
    height: 24px;
  }
  
  @media (max-width: 992px) {
    .logos-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 30px;
    }
  }
  
  @media (max-width: 576px) {
    .media-showcase {
      padding: 60px 0;
    }
    
    h2 {
      font-size: 1.8rem;
      margin-bottom: 40px;
    }
    
    .logos-grid {
      grid-template-columns: 1fr;
      gap: 20px;
    }
    
    .logo-item {
      height: 80px;
    }
    
    .logo-item img {
      max-height: 60px;
    }
    
    .nav-button {
      width: 40px;
      height: 40px;
      margin: 0 10px;
    }
    
    .nav-button svg {
      width: 20px;
      height: 20px;
    }
  }
</style>
