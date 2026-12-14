<script lang="ts">
	// The app may be renamed: change its name here only.
	const APP_NAME = 'Dumb Board';
</script>

<svelte:head>
	<title>{APP_NAME} — Privacy Policy</title>
</svelte:head>

<div class="pt-24 pb-20 px-8 max-w-3xl mx-auto text-[var(--ink)]">
	<h1 class="text-4xl font-extrabold tracking-wide mb-2">{APP_NAME}</h1>
	<p class="text-[var(--ink-soft)] text-sm mb-10">Privacy Policy — Last updated December 2026</p>

	<section class="mb-8">
		<p class="text-[var(--ink-soft)] leading-relaxed">
			{APP_NAME} (called Real Board Chess before version 1.1) lets you play chess on a real board. Your
			phone's camera reads your moves, and the app speaks your opponent's moves.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">What We Collect: Nothing</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			We don't run a server for {APP_NAME}, so we receive no data from the app. There's no account
			with us, no analytics, no ads and no tracking.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">Camera</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			The app uses your phone's camera to see the board. Pictures are processed on your phone to
			find the pieces. The app doesn't save them or send them anywhere, and that includes the camera
			test. The app doesn't use the microphone.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">What's Stored on Your Phone</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			Your settings, the game in progress, which puzzles you've solved and, if you connect Lichess,
			the access token that lets the app play for you. These are stored only on your phone, and
			deleting the app removes them.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">Playing the Computer</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			Games against the computer work entirely on your phone.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">Lichess (Optional)</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			You can connect a Lichess account to play online. You log in on Lichess's own page, so the app
			never sees your password.
		</p>
		<p class="text-[var(--ink-soft)] leading-relaxed mt-3">
			Once connected, the app talks directly to lichess.org. It sends your access token, your game
			requests (opponent type, time control, colour, and rated or not) and your moves, and it
			receives your opponent's moves. Like any site you connect to, Lichess sees your IP address.
		</p>
		<p class="text-[var(--ink-soft)] leading-relaxed mt-3">
			Your Lichess games are covered by <a
				href="https://lichess.org/privacy"
				class="text-[var(--sun-red)] underline"
				target="_blank"
				rel="noopener noreferrer">Lichess's privacy policy</a
			>. You can revoke the app's access at any time in your Lichess account settings.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">Children</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			{APP_NAME} is not directed at children under 13.
		</p>
	</section>

	<section class="mb-8">
		<h2 class="text-xl font-bold mb-3 text-[var(--sun-red)]">Changes</h2>
		<p class="text-[var(--ink-soft)] leading-relaxed">
			If any of this changes, we'll update this page and the date above before the change ships.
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
