module.exports = {
  content: [
    './resources/**/*.blade.php',
    './app/Livewire/FilterJobs.php',
    './resources/**/*.js',
    './resources/**/*.vue',
    './resources/css/filament/dashboard/theme.css',
    // Add other paths as needed
  ],
  theme: {
    extend: {},
  },
  plugins: [
      require('daisyui'),
      require('@tailwindcss/typography'),
  ],
};
