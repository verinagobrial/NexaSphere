# setup-tailwind.ps1 - Complete Tailwind setup

Write-Host "🚀 Setting up Tailwind CSS..." -ForegroundColor Yellow

# Check if package.json exists
if (!(Test-Path "package.json")) {
    Write-Host "❌ package.json not found. Are you in a React project?" -ForegroundColor Red
    exit 1
}

# Install Tailwind dependencies
Write-Host "Installing Tailwind CSS..." -ForegroundColor Cyan
npm install -D tailwindcss@latest postcss@latest autoprefixer@latest

# Check if npx is available
Write-Host "Checking npx..." -ForegroundColor Cyan
if (Get-Command npx -ErrorAction SilentlyContinue) {
    Write-Host "Using npx to initialize Tailwind..." -ForegroundColor Green
    npx tailwindcss init -p
} else {
    Write-Host "npx not found, creating config files manually..." -ForegroundColor Yellow
    
    # Create tailwind.config.js manually
    @"
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
"@ | Out-File -FilePath "tailwind.config.js" -Encoding UTF8
    
    # Create postcss.config.js manually
    @"
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
"@ | Out-File -FilePath "postcss.config.js" -Encoding UTF8
}

# Update index.css
Write-Host "Updating index.css..." -ForegroundColor Cyan
@"
@tailwind base;
@tailwind components;
@tailwind utilities;
"@ | Out-File -FilePath "src\index.css" -Encoding UTF8

# Create test App.js
Write-Host "Creating test App.js..." -ForegroundColor Cyan
@"
import React from 'react';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-green-600 mb-4">
          ✅ Tailwind CSS Installed!
        </h1>
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <p className="text-gray-700 mb-4">
            If you see green text and styled elements, Tailwind is working!
          </p>
          <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            Test Button
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
"@ | Out-File -FilePath "src\App.js" -Encoding UTF8

Write-Host "✅ Tailwind CSS setup complete!" -ForegroundColor Green
Write-Host "`n🎉 Run: npm start" -ForegroundColor Green