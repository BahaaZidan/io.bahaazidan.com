<script lang="ts">
	import { MagnifyingGlassIcon, XIcon } from 'phosphor-svelte';
	import { onMount } from 'svelte';

	import { importWithoutVite } from '#lib/util.ts';

	type SearchResult = {
		url: string;
		excerpt: string;
		meta: { title?: string };
	};
	type Pagefind = {
		init(): Promise<void>;
		debouncedSearch(
			query: string
		): Promise<{ results: { data(): Promise<SearchResult> }[] } | null>;
	};

	let pagefind: Pagefind;

	onMount(async () => {
		pagefind = await importWithoutVite('/pagefind/pagefind.js');
		pagefind.init();
	});

	async function fetchSearchResults(val: string) {
		const search = await pagefind?.debouncedSearch(val);

		return Promise.all((search?.results ?? []).map((result) => result.data()));
	}

	let searchValue = $state('');
	let searchResults = $derived(fetchSearchResults(searchValue));

	let dialog: HTMLDialogElement;
	let input: HTMLInputElement;

	function showAndFocus() {
		dialog.showModal();
		setTimeout(() => {
			input.value = '';
			input.focus();
		}, 50);
	}
</script>

<svelte:document
	onkeypress={(e) => {
		if (e.key === '/') {
			showAndFocus();
		}
	}}
/>

<!-- svelte-ignore a11y_interactive_supports_focus -->
<!-- svelte-ignore a11y_click_events_have_key_events -->
<div class="input hidden hover:cursor-text md:inline-flex" role="button" onclick={showAndFocus}>
	<MagnifyingGlassIcon />
	<div class="grow">Search</div>
	<kbd class="kbd">/</kbd>
</div>
<button class="btn md:hidden" onclick={showAndFocus}><MagnifyingGlassIcon /></button>
<dialog bind:this={dialog} class="modal">
	<div class="modal-box h-144 w-88 border border-base-300 md:w-xl">
		<div class="flex flex-col gap-4">
			<div class="join">
				<input
					type="text"
					placeholder="Search..."
					class="input-bordered input join-item grow input-lg"
					bind:value={searchValue}
					bind:this={input}
				/>
				<form method="dialog">
					<button class="btn join-item btn-lg"><XIcon /></button>
				</form>
			</div>

			{#await searchResults}
				<div>loading...</div>
			{:then results}
				{#each results as result (result.url)}
					<div class="flex flex-col gap-1 bg-base-300 p-4">
						<a
							data-sveltekit-reload
							href={result.url.replace('.html', '')}
							class="text-sm font-bold wrap-anywhere link-hover"
						>
							{result.meta.title}
						</a>
						<div class="text-xs">{@html result.excerpt}</div>
					</div>
				{/each}
			{/await}
		</div>
	</div>
	<form method="dialog" class="modal-backdrop">
		<button>close</button>
	</form>
</dialog>
