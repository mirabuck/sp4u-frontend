<script>
  export let title;
  export let description;
  export let buttonText = "Learn More";
  export let onClick = () => {};
</script>

<style>
  .card { 
    position: relative; 
    overflow: hidden; 
    height: 100%; 
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    background: var(--safe-ukraine-blue, #0057b7);
  }
  
  .card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15);
  }
  
  .content { 
    position: relative; 
    z-index: 1; 
    padding: 1.5rem; 
    color: var(--color-white, #ffffff); 
    display: flex;
    flex-direction: column;
    height: 100%;
  }
  
  h5 {
    font-family: var(--font-primary, 'Montserrat', sans-serif);
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 1rem;
    color: var(--color-white, #ffffff);
  }
  
  p {
    font-family: var(--font-primary, 'Montserrat', sans-serif);
    font-size: 1rem;
    margin-bottom: 1.5rem;
    flex-grow: 1;
  }
  
  button {
    background: var(--color-white, #ffffff);
    color: var(--safe-ukraine-blue, #0057b7);
    padding: .75rem 1.5rem;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-family: var(--font-primary, 'Montserrat', sans-serif);
    font-weight: 600;
    font-size: 1rem;
    transition: background-color 0.3s ease;
    align-self: flex-start;
  }
  
  button:hover {
    background-color: #f0f0f0;
  }

  .brand-svg {
    position: absolute;
    top: 0;
    right: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    opacity: 0.1;
  }

  .brand-svg :global(path) {
    fill: var(--color-white, #ffffff);
  }
</style>

<div class="card">
  <div class="brand-svg">
    <img src="/assets/brand/brand-letter-safe.svg" alt="" aria-hidden="true" />
  </div>
  <div class="content">
    <h5>{title}</h5>
    <p>{description}</p>
    <button on:click={onClick}>{buttonText}</button>
  </div>
</div>
