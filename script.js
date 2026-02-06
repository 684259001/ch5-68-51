const API_URL = 'https://www.melivecode.com/api/attractions';

async function fetchAttractions() {
    const grid = document.getElementById('attractions-grid');
    const loading = document.getElementById('loading');
    const errorMsg = document.getElementById('error-message');

    // Reset UI state
    loading.style.display = 'block';
    grid.style.display = 'none';
    errorMsg.style.display = 'none';
    grid.innerHTML = '';

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        // Hide loading, show grid
        loading.style.display = 'none';
        grid.style.display = 'grid';

        renderAttractions(data);

    } catch (error) {
        console.error('Error fetching attractions:', error);
        loading.style.display = 'none';
        errorMsg.style.display = 'block';
    }
}

function renderAttractions(attractions) {
    const grid = document.getElementById('attractions-grid');

    attractions.forEach(place => {
        const card = document.createElement('article');
        card.className = 'card';

        // Format coordinates for display if needed, or just specific details
        // Note: The API returns fields: id, name, detail, coverimage, latitude, longitude, createdAt

        card.innerHTML = `
            <div class="badge">Must Visit</div>
            <div class="card-image-wrapper">
                <img src="${place.coverimage}" alt="${place.name}" class="card-image" loading="lazy">
            </div>
            <div class="card-content">
                <h2 class="card-title">${place.name}</h2>
                <p class="card-detail" title="${place.detail}">${place.detail}</p>
                <div class="card-footer">
                    <span>Lat: ${place.latitude.toFixed(2)}</span>
                    <span>Lon: ${place.longitude.toFixed(2)}</span>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

// Initial fetch when DOM is loaded
document.addEventListener('DOMContentLoaded', fetchAttractions);
