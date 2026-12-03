<script>  
  let { technology } = $props();
  let imageOrientation = $state('');

  function checkImage(event) {
    const img = event.currentTarget;

    if (img.naturalWidth > img.naturalHeight) {
        imageOrientation = 'landscape';
    } else {
        imageOrientation = 'portrait';
    }
  }
</script>

<article>
    <nav>
        <ul class="breadcrumbs">
            <li><a href="/technology">3D Satelite</a></li>
            <li class="active">{technology.name}</li>
        </ul>
    </nav>

    <h2>{technology.name}</h2>

    <div class={technology.image ? imageOrientation : 'no-image'}>
        <p>{technology.description}</p>

        {#if technology.image}
            <figure>
                <img
                    src={technology.image}
                    alt={technology.name}
                    onload={checkImage}
                    class={imageOrientation}
                />

                {#if technology.imageCredit}
                    <figcaption>
                    {technology.imageCredit}
                    </figcaption>
                {/if}
            </figure>
        {/if}
    </div>
</article>

<style>
    /* even voor het testen */
    article {
        padding-top: 15rem;
        margin-bottom: var(--spacing-xl)
    }

    /* https://www.youtube.com/watch?v=LuiDzpHH35E */
    .breadcrumbs {
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
        list-style: none;
        padding: 0;
        margin-bottom: var(--spacing-lg);

        a {
            color: var(--color-neutral-light);
            text-decoration: none;

            &:hover {
                text-decoration: underline;
            }
            
        }
    }
    .breadcrumbs li:not(:last-child)::after {
        content: ">";
        margin-left: var(--spacing-sm);
        color: var(--color-neutral-light);
    }

    .breadcrumbs li.active {
        color: var(--color-accent-dark);
    }

    .text :global(p) {
        max-width: 90ch;
    }

    .short-description {
        font-weight: bold;
    }

    .description {
        margin-top: 1.5rem;
    }   
    .landscape {
        img {
            width: 50%;
            max-height: 500px;
            object-fit: contain;
            margin-block: var(--spacing-lg);
        }
    }
    .portrait {
        display: flex;
        justify-content: space-between;
        img {
            display: block;
            width: 100%;
            max-height: 800px;
            object-fit: contain;
        }
    }
</style>