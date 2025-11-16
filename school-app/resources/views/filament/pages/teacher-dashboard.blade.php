<x-filament-panels::page>
	<div class="filament-page-heading">
		<h1 class="text-2xl font-semibold">Teacher Dashboard</h1>
		<p class="text-sm text-gray-600">Overview of your classes and recent activity.</p>
	</div>

	<div class="mt-6">
		<div class="p-4 bg-white shadow rounded">Your classes: {{ \App\Models\Classes::where('teacher_id', auth()->id())->count() }}</div>
	</div>
</x-filament-panels::page>
