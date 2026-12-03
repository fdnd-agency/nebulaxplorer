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

    <div class={technology.cover_image ? imageOrientation : 'no-image'}>
        <div class="text">
            <div class="short-description">{@html technology.short_description}</div>
            {#each technology.description as description}
                <div class="description">
                    {@html description.body}
                </div>
            {/each}
        </div>
        
        {#if technology.cover_image}
            <figure>
                <img
                    src={technology.cover_image}
                    alt={technology.name}
                    onload={checkImage}
                />

                {#if technology.cover_image_credits}
                    <figcaption>
                    {technology.cover_image_credits}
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
        margin-bottom: var(--spacing-xl);
        container-type: inline-size;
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
        gap: var(--spacing-xl);
        img {
            display: block;
            width: 100%;
            max-height: 800px;
            object-fit: contain;
        }

        @container (width < 768px) {
            flex-direction: column;
        }
    }
</style>