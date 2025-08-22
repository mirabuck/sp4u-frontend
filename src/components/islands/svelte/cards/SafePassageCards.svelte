<script>
  import BlueYellowCard    from './BlueYellowCard.svelte';
  import DarkNavyCard      from './DarkNavyCard.svelte';
  import BlueCurvedCard    from './BlueCurvedCard.svelte';
  import YellowBlueCard    from './YellowBlueCard.svelte';
  import PurpleCard        from './PurpleCard.svelte';
  import WhiteAirplaneCard from './WhiteAirplaneCard.svelte';

  export let selected = [
    'blue-yellow',
    'dark-navy',
    'blue-curved',
    'yellow-blue',
    'purple',
    'white-airplane'
  ];

  const all = {
    'blue-yellow':    BlueYellowCard,
    'dark-navy':      DarkNavyCard,
    'blue-curved':    BlueCurvedCard,
    'yellow-blue':    YellowBlueCard,
    'purple':         PurpleCard,
    'white-airplane': WhiteAirplaneCard
  };

  const data = {
    'blue-yellow':    { title: "Support Ukraine",   description: "Help provide essential supplies and resources to those affected by the conflict in Ukraine." },
    'dark-navy':      { title: "Emergency Relief",  description: "Provide emergency relief including food, water, and medical supplies to families in crisis." },
    'blue-curved':    { title: "Medical Aid",       description: "Support medical teams delivering critical care to wounded civilians and frontline heroes." },
    'yellow-blue':    { title: "Family Support",    description: "Help reunite families separated by conflict and provide safe passage to secure locations." },
    'purple':         { title: "Winter Supplies",   description: "Provide warm clothing, heating, and shelter to vulnerable communities during harsh winter months." },
    'white-airplane': { title: "Safe Passage",      description: "Help provide safe transportation and evacuation for those fleeing conflict zones." }
  };

  function handleClick(id) {
    console.log(id + ' clicked');
  }
</script>

<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    margin: 2rem 0;
  }
  
  .card-wrapper {
    height: 100%;
    min-height: 250px;
  }
  
  h2 {
    font-family: var(--font-primary, 'Montserrat', sans-serif);
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    color: var(--safe-ukraine-blue, #0057b7);
    text-align: center;
  }
  
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }
  
  section {
    padding: 3rem 0;
    background-color: var(--color-light-gray, #f8f9fa);
  }
  
  @media (max-width: 768px) {
    .grid {
      grid-template-columns: 1fr;
    }
    
    h2 {
      font-size: 1.75rem;
    }
  }
</style>

<section>
  <div class="container">
    <h2>How You Can Help</h2>
    
    <div class="grid">
      {#each selected as id}
        {#if all[id] && data[id]}
          <div class="card-wrapper">
            <svelte:component
              this={all[id]}
              title={data[id].title}
              description={data[id].description}
              buttonText="Learn More"
              onClick={() => handleClick(id)}
            />
          </div>
        {/if}
      {/each}
    </div>
  </div>
</section>