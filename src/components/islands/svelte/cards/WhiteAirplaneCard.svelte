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
    background: #ffffff;
  }
  
  .card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15);
  }
  
  .content { 
    position: relative; 
    z-index: 1; 
    padding: 1.5rem; 
    color: #041234; 
    display: flex;
    flex-direction: column;
    height: 100%;
  }
  
  h5 {
    font-family: var(--font-primary, 'Montserrat', sans-serif);
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 1rem;
    color: #0057B7; /* Ukraine blue */
  }
  
  p {
    font-family: var(--font-primary, 'Montserrat', sans-serif);
    font-size: 1rem;
    margin-bottom: 1.5rem;
    flex-grow: 1;
  }
  
  button {
    background: #0057B7; /* Ukraine blue */
    color: #ffffff;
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
    background-color: #004494;
  }

  .airplane-trail {
    position: absolute;
    top: 0;
    right: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    opacity: 0.2;
  }

  .airplane-trail path {
    fill: none;
    stroke: #0057B7; /* Ukraine blue */
    stroke-width: 2;
  }

  .airplane {
    position: absolute;
    top: 20px;
    right: 20px;
    width: 24px;
    height: 24px;
    fill: #0057B7; /* Ukraine blue */
    opacity: 0.2;
  }
</style>

<div class="card">
  <svg class="airplane-trail" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <path d="M50,150 Q150,150 200,100 T350,50" />
  </svg>
  <svg class="airplane" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M21,16c-0.6,0-1.1-0.2-1.5-0.6L16,12v2l1,3h-4l-1-3h-2l-1,3H5l1-3V9L2.4,7.6C2.2,7.4,2,7.2,2,7c0-0.6,0.4-1,1-1
      c0.2,0,0.4,0.1,0.6,0.2L8,8h4l4-7h2l-2,7l3.2,2.7c0.6,0.5,0.9,1.2,0.9,2c0,0.2,0,0.4-0.1,0.6C22,15.6,21.8,16,21,16z"/>
  </svg>
  <div class="content">
    <h5>{title}</h5>
    <p>{description}</p>
    <button on:click={onClick}>{buttonText}</button>
  </div>
</div>
