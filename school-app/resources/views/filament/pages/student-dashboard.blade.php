<x-filament-panels::page>
	<div class="filament-page-heading">
		<h1 class="text-2xl font-semibold">Student Dashboard</h1>
		<p class="text-sm text-gray-600">Your current courses and latest grades.</p>
	</div>

	<div class="mt-6">
		<div class="p-4 bg-white shadow rounded">Enrolled courses: {{ \App\Models\Enrollment::where('student_id', auth()->id())->count() }}</div>
	</div>
</x-filament-panels::page>
