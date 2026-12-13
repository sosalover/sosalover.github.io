<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';

	// This repo is public, so the video in it is encrypted. The key is only in the link.
	let video = $state('');
	let failed = $state(false);

	const open = async (key: string) => {
		const raw = Uint8Array.from(atob(key.replace(/-/g, '+').replace(/_/g, '/')), (c) =>
			c.charCodeAt(0)
		);
		const aes = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
		const response = await fetch('/real-board-chess/demo.bin');
		if (!response.ok) throw new Error(`demo.bin: ${response.status}`);
		const file = await response.arrayBuffer();
		const clear = await crypto.subtle.decrypt(
			{ name: 'AES-GCM', iv: file.slice(0, 12) },
			aes,
			file.slice(12)
		);
		return URL.createObjectURL(new Blob([clear], { type: 'video/mp4' }));
	};

	onMount(() => {
		open(page.params.key ?? '').then(
			(url) => (video = url),
			() => (failed = true)
		);
		return () => URL.revokeObjectURL(video);
	});
</script>

<svelte:head>
	<title>Real Board Chess — Demo</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="pt-24 pb-20 px-8 max-w-xl mx-auto text-[var(--ink)]">
	<h1 class="text-4xl font-extrabold tracking-wide mb-2">Real Board Chess</h1>
	<p class="text-[var(--ink-soft)] leading-relaxed mb-8">
		A game against Lichess's computer on an ordinary board. The phone's camera reads the player's
		moves and the app speaks the replies. Turn the sound on.
	</p>
	{#if video}
		<!-- svelte-ignore a11y_media_has_caption -->
		<video src={video} controls playsinline class="w-full rounded-lg"></video>
	{:else if failed}
		<p>The video couldn't be opened. Check that you have the whole link.</p>
	{:else}
		<p>Loading the video…</p>
	{/if}
</div>
