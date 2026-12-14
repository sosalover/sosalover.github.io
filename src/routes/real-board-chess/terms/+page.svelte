<script lang="ts">
	// The app may be renamed: change its name here only.
	const APP_NAME = 'Dumb Board';
</script>

<svelte:head>
	<title>{APP_NAME} — Terms of Service</title>
</svelte:head>

<div class="pt-24 pb-20 px-8 max-w-3xl mx-auto text-[var(--ink)]">
	<h1 class="text-4xl font-extrabold tracking-wide mb-2">{APP_NAME}</h1>
	<p class="text-[var(--ink-soft)] text-sm mb-10">Terms of Service — Last updated December 2026</p>

	<section class="mb-8">
		<p class="text-[var(--ink-soft)] leading-relaxed">
			{APP_NAME} (called Real Board Chess before version 1.1) reads your moves from an ordinary chess
			set with your phone's camera and speaks your opponent's moves. It's made by Thomas Moh, an individual.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">Licence</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			The app is licensed to you under
			<a
				href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
				class="text-[var(--sun-red)] underline"
				target="_blank"
				rel="noopener noreferrer">Apple's standard licence agreement</a
			>. These terms add to it.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">Fair Play</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			In online games, only play your own moves. Don't use chess engines or any other outside help.
			The app gives no help in online games.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">Other Services</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			Connecting Lichess is optional. Lichess has its own
			<a
				href="https://lichess.org/terms-of-service"
				class="text-[var(--sun-red)] underline"
				target="_blank"
				rel="noopener noreferrer">terms of service</a
			>, and it can change or stop. You're responsible for your account there. {APP_NAME} isn't affiliated
			with or endorsed by Lichess.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">Check Your Moves</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			The camera can misread a move, so check the moves the app makes.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">No Guarantees</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			The app is provided as is, without promises that it will always work. As far as the law
			allows, we aren't responsible for lost games, lost rating points or actions other services
			take on your account. Nothing here limits rights you have by law.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">Price</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			The app is free now. If paid features are added, you'll see the price before you buy, and
			Apple will handle the payment.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">Privacy</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			The <a href="/real-board-chess/privacy" class="text-[var(--sun-red)] underline"
				>privacy policy</a
			> explains what the app does with your data.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">Changes</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			If these terms change, we'll update this page and the date above.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">Contact</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			<a href="mailto:thomasmoh314@gmail.com" class="text-[var(--sun-red)] underline"
				>thomasmoh314@gmail.com</a
			>
		</p>
	</section>
</div>
