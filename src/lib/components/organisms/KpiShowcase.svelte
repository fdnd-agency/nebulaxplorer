<script>
	import { Heading, Paragraph, TextAccent, StatCounter } from '$lib/components/atoms'
</script>

<section class="prose">
	<div class="prose">
		<Heading theme="dark" subheading="Mission performance">
			What the instrument must deliver, and <TextAccent theme="dark"
				>what we aim for</TextAccent
			>
		</Heading>

		<Paragraph theme="dark">
			NEBULA-Xplorer is designed to meet five key requirements, while our
			goals push the performance even further.
		</Paragraph>
	</div>
	<div class="table-container">
		<table>
			<caption class="visually-hidden">
				Key Performance Indicators
			</caption>
			<thead>
				<tr>
					<th scope="col" class="visually-hidden">Type</th>
					<th scope="col">Energy bandpass</th>
					<th scope="col">Energy resolution</th>
					<th scope="col">Spatial resolution</th>
					<th scope="col">Time-tagging resolution</th>
					<th scope="col">Effective area</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<th scope="row" class="visually-hidden">Requirement</th>
					<td><StatCounter numbers={[0.5]} /> – <StatCounter numbers={[10]} /> <span class="unit">keV</span></td>
					<td>
						<StatCounter numbers={[100]} /> <span class="unit">eV @ 1 keV</span><br />
						<StatCounter numbers={[150]} /> <span class="unit">eV @ 6 keV</span>
					</td>
					<td><StatCounter numbers={[5]} /> <span class="unit">arcmin diameter</span></td>
					<td><StatCounter numbers={[10]} /> <span class="unit">µs</span></td>
					<td>
						<StatCounter numbers={[50]} /> <span class="unit">cm² @ 1 keV</span><br />
						<StatCounter numbers={[15]} /> <span class="unit">cm² @ 6 keV</span>
					</td>
				</tr>
				<tr class="goal">
					<th scope="row" class="visually-hidden">Goal</th>
					<td><StatCounter numbers={[0.2]} /> – <StatCounter numbers={[15]} /> <span class="unit">keV</span></td>
					<td>-</td>
					<td>-</td>
					<td>1 <span class="unit">µs</span></td>
					<td>200 <span class="unit">cm² / 60 cm²</span></td>
				</tr>
			</tbody>
		</table>
	</div>
</section>



<section class="prose">
	<div class="prose">
		<Heading theme="dark" subheading="Mission performance">
			What the instrument must deliver, and <TextAccent theme="dark"
				>what we aim for</TextAccent
			>
		</Heading>

		<Paragraph theme="dark">
			NEBULA-Xplorer is designed to meet five key requirements, while our
			goals push the performance even further.
		</Paragraph>
	</div>
	<div class="table-container">
		<table>
			<caption class="visually-hidden">
				Key Performance Indicators
			</caption>
			<thead>
				<tr>
					<th scope="col" class="visually-hidden">Type</th>
					<th scope="col">Energy bandpass</th>
					<th scope="col">Energy resolution</th>
					<th scope="col">Spatial resolution</th>
					<th scope="col">Time-tagging resolution</th>
					<th scope="col">Effective area</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<th scope="row" class="visually-hidden">Requirement</th>
					<td>0.5 – 10 <span class="unit">keV</span></td>
					<td>
						100 <span class="unit">eV @ 1 keV</span><br />
						150 <span class="unit">eV @ 6 keV</span>
					</td>
					<td>5 <span class="unit">arcmin diameter</span></td>
					<td>10<span class="unit">µs</span></td>
					<td>
					    50 <span class="unit">cm² @ 1 keV</span><br />
						15 <span class="unit">cm² @ 6 keV</span>
					</td>
				</tr>
				<tr class="goal">
					<th scope="row" class="visually-hidden">Goal</th>
					<td>0.2 – 15 <span class="unit">keV</span></td>
					<td>-</td>
					<td>-</td>
					<td>1 <span class="unit">µs</span></td>
					<td>200 <span class="unit">cm² / 60 cm²</span></td>
				</tr>
			</tbody>
		</table>
	</div>
</section>



<section class="prose">
	<div class="prose">
		<Heading theme="dark" subheading="Mission performance">
			What the instrument must deliver, and <TextAccent theme="dark"
				>what we aim for</TextAccent
			>
		</Heading>

		<Paragraph theme="dark">
			NEBULA-Xplorer is designed to meet five key requirements, while our
			goals push the performance even further.
		</Paragraph>
	</div>
	<div class="table-container">
		<table>
			<caption class="visually-hidden">
				Key Performance Indicators
			</caption>
			<thead>
				<tr>
					<th scope="col" class="visually-hidden">Type</th>
					<th scope="col">Energy bandpass</th>
					<th scope="col">Energy resolution</th>
					<th scope="col">Spatial resolution</th>
					<th scope="col">Time-tagging resolution</th>
					<th scope="col">Effective area</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<th scope="row" class="visually-hidden">Requirement</th>
					<td>0.5 – 10 <span class="unit">keV</span></td>
					<td>
						100 <span class="unit">eV @ 1 keV</span><br />
						150 <span class="unit">eV @ 6 keV</span>
					</td>
					<td>5 <span class="unit">arcmin diameter</span></td>
					<td>10<span class="unit">µs</span></td>
					<td>
					    50 <span class="unit">cm² @ 1 keV</span><br />
						15 <span class="unit">cm² @ 6 keV</span>
					</td>
				</tr>
				<tr class="goal">
					<th scope="row" class="visually-hidden">Goal</th>
					<td>0.2 – 15 <span class="unit">keV</span></td>
					<td>-</td>
					<td>-</td>
					<td>1 <span class="unit">µs</span></td>
					<td>200 <span class="unit">cm² / 60 cm²</span></td>
				</tr>
			</tbody>
		</table>
	</div>
</section>

<style>
	.table-container {
		overflow-x: auto;
	}
	section {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding: var(--spacing-lg);
		background-color: var(--color-brand-darkest);
	}

	table {
		border-left: 0.95rem solid var(--color-accent-dark);
		border-collapse: collapse;
		color: var(--color-neutral-lightest);
	}

	th,
	td {
		padding: 1rem 1.5rem;
		text-align: start;
		vertical-align: top;
	}

    /* Add a left border to every column except the row header */
	thead th:not(:first-child),
	td {
		border-left: 1px solid
			hsl(
				var(--neutral-h) var(--neutral-s) var(--neutral-lightest-l) /
					60%
			);
	}

    /* Remove the border from the first data column (the one next to the row header) */
	thead th:nth-child(2),
	tbody th + td {
		border-left: 0;
	}

	thead th {
		font-family: var(--font-caption);
		font-size: var(--font-size-body-xs);
		font-weight: 400;
		letter-spacing: var(--letter-spacing-wider);
		text-transform: uppercase;
	}

	td {
		font-family: var(--font-caption);
		font-size: var(--font-size-body-xl);
		line-height: 1.5;
	}

	.unit {
		font-family: var(--font-body);
		font-size: 0.5em;
		color: var(--color-neutral-light);
	}

	.goal td {
		position: relative;
		font-size: var(--font-size-body-lg);
		color: var(--color-accent-mid);

		&::before {
			content: '';
			position: absolute;
			inset-block-start: 0;
			inset-inline: 1.5rem;
			border-block-start: 1px solid
				hsl(
					var(--neutral-h) var(--neutral-s)
						var(--neutral-lightest-l) / 15%
				);
		}

		&::after {
			content: 'Goal' / '';
			display: block;
			margin-block-start: 0.25rem;
			font-family: var(--font-caption);
			font-size: 0.7rem;
			letter-spacing: 0.05em;
			text-transform: uppercase;
		}

		& .unit {
			color: inherit;
		}
	}
</style>
