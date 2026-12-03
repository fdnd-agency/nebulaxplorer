<!--
    Props:
    - theme    "auto"  "light"  "dark"
    - classes  string - extra classes
-->

<script>
	let { 
        theme = 'auto', 
        classes,
        children 
    } = $props()
</script>

<p class={[classes, 'paragraph', theme]}>
	{@render children?.()}
</p>

<style>
	.paragraph {
		--paragraph-text: light-dark(
			var(--color-brand-darkest),
			var(--color-neutral-lightest)
		);
		color: var(--paragraph-text);

		&.light {
			color-scheme: light;
		}
		&.dark {
			color-scheme: dark;
		}
	}
</style>
