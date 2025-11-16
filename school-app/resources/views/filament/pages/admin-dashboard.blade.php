<x-filament-panels::page>
	<div class="filament-page-heading">
		<h1 class="text-2xl font-semibold">Admin Dashboard</h1>
		<p class="text-sm text-gray-600">Welcome to the admin panel. Use the navigation to manage the application.</p>
	</div>

	<div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
		<div class="p-4 bg-white shadow rounded">Users: {{ \App\Models\User::count() }}</div>
		<div class="p-4 bg-white shadow rounded">Teachers: {{ \App\Models\Teacher::count() }}</div>
		<div class="p-4 bg-white shadow rounded">Students: {{ \App\Models\Student::count() }}</div>
	</div>
</x-filament-panels::page>
