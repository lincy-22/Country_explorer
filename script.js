let allCountries = [];

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded');
  
  // Get all DOM elements we need
  const searchInput = document.getElementById('searchInput');
  const countriesGrid = document.getElementById('countries');
  const loadingSpinner = document.getElementById('loadingSpinner');
  const resultsInfo = document.getElementById('resultsInfo');
  const resultCount = document.getElementById('resultCount');
  
  console.log('Elements found:', {
    searchInput: !!searchInput,
    countriesGrid: !!countriesGrid,
    loadingSpinner: !!loadingSpinner
  });

  // Fetch countries from local file
  console.log('Fetching countries...');
  fetch('countries.json')
    .then(response => {
      console.log('Response status:', response.status);
      if (!response.ok) {
        throw new Error('Failed to load countries file');
      }
      return response.json();
    })
    .then(data => {
      console.log('Received', data.length, 'countries');
      if (!Array.isArray(data)) {
        throw new Error('Data is not an array');
      }
      allCountries = data;
      
      // Display all countries
      displayAll(data);
      
      // Hide loading spinner
      if (loadingSpinner) {
        loadingSpinner.style.display = 'none';
      }
    })
    .catch(error => {
      console.error('Error fetching:', error);
      if (countriesGrid) {
        countriesGrid.innerHTML = '<div class="col-12"><p class="text-danger"><strong>Error:</strong> ' + error.message + '</p></div>';
      }
      if (loadingSpinner) {
        loadingSpinner.style.display = 'none';
      }
    });

  // Search function
  window.searchCountry = function() {
    const query = searchInput.value.toLowerCase().trim();
    console.log('Search for:', query);
    
    if (!query) {
      displayAll(allCountries);
      return;
    }

    const results = allCountries.filter(country => {
      const name = (country.name?.common || '').toLowerCase();
      const code = (country.cca2 || '').toLowerCase();
      const capital = (country.capital || '').toLowerCase();
      const region = (country.region || '').toLowerCase();
      
      return name.includes(query) || code.includes(query) || capital.includes(query) || region.includes(query);
    });

    console.log('Found', results.length, 'matches');
    displayAll(results);
  };

  // Display function
  function displayAll(countries) {
    countriesGrid.innerHTML = '';

    if (!countries || countries.length === 0) {
      countriesGrid.innerHTML = '<div class="col-12"><p class="text-center text-muted">No countries found</p></div>';
      resultsInfo.style.display = 'none';
      return;
    }

    countries.forEach(country => {
      const codeLower = (country.cca2 || '').toLowerCase();
      const flagUrl = country.flags?.svg || `https://flagcdn.com/w320/${codeLower}.png`;
      const name = country.name?.common || 'N/A';
      const code = country.cca2 || 'N/A';
      const capital = country.capital || 'N/A';
      const region = country.region || 'N/A';
      const population = country.population ? country.population.toLocaleString() : 'N/A';

      const html = `
        <div class="col-lg-3 col-md-4 col-sm-6">
          <div class="card h-100 shadow-sm border-0 overflow-hidden transition-card">
            <a href="${flagUrl}" target="_blank" rel="noopener noreferrer">
              <img src="${flagUrl}" class="card-img-top" style="height: 150px; object-fit: cover;" alt="${name} flag">
            </a>
            <div class="card-body">
              <h5 class="card-title fw-bold">${name}</h5>
              <p class="mb-1"><strong>Code:</strong> ${code}</p>
              <p class="mb-1"><strong>Capital:</strong> ${capital}</p>
              <p class="mb-1"><strong>Region:</strong> ${region}</p>
              <p class="mb-0"><strong>Population:</strong> ${population}</p>
            </div>
          </div>
        </div>
      `;
      countriesGrid.innerHTML += html;
    });

    resultCount.textContent = countries.length;
    resultsInfo.style.display = 'block';
  }

  // Reset function
  window.resetSearch = function() {
    searchInput.value = '';
    displayAll(allCountries);
  };

  // Filter function
  window.filterByType = function(type, btn) {
    document.querySelectorAll('[data-filter]').forEach(b => {
      b.classList.remove('active');
    });
    btn.classList.add('active');
    searchCountry();
  };

  // Attach event listeners
  searchInput.addEventListener('keyup', searchCountry);
  searchInput.addEventListener('input', searchCountry);
  
  console.log('Event listeners attached');

  // Theme toggle: preserve preference in localStorage
  const themeToggle = document.getElementById('themeToggle');
  function applyTheme(isDark) {
    if (isDark) {
      document.documentElement.classList.add('dark-mode');
      if (themeToggle) themeToggle.textContent = '🌐 Light Mode';
      if (themeToggle) themeToggle.classList.add('theme-active');
    } else {
      document.documentElement.classList.remove('dark-mode');
      if (themeToggle) themeToggle.textContent = '🌐 Dark Mode';
      if (themeToggle) themeToggle.classList.remove('theme-active');
    }
  }

  // Initialize theme from localStorage
  const saved = localStorage.getItem('theme');
  const isDark = saved === 'dark';
  applyTheme(isDark);

  // Hook up toggle button
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const dark = document.documentElement.classList.toggle('dark-mode');
      localStorage.setItem('theme', dark ? 'dark' : 'light');
      applyTheme(dark);
    });
  }
});

// Function to show country details in modal
window.showCountryDetails = function(name, code, capital, region, population, flagUrl) {
  document.getElementById('modalName').textContent = name;
  document.getElementById('modalCode').textContent = code;
  document.getElementById('modalCapital').textContent = capital;
  document.getElementById('modalRegion').textContent = region;
  document.getElementById('modalPopulation').textContent = population;
  document.getElementById('modalFlag').src = flagUrl;
  
  // Show the modal
  const modal = new bootstrap.Modal(document.getElementById('countryModal'));
  modal.show();
};