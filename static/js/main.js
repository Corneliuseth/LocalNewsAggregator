let allNews = [];

function searchNews() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filteredNews = allNews.filter(article =>
        article.title.toLowerCase().includes(searchTerm) ||
        article.description.toLowerCase().includes(searchTerm)
    );
    displayNews(filteredNews);
}

function displayNews(articles) {
    const container = document.getElementById('newsContainer');

    if (articles.length === 0) {
        container.innerHTML = '<p>No news found.</p>';
        return;
    }

    let html = '';
    articles.forEach(article => {
        html += `
            <div class="news-item">
                <h3><a href="${article.link}" target="_blank">${article.title}</a></h3>
                <p class="news-meta">Source: ${article.source} | ${article.published}</p>
                <p class="news-description">${article.description}</p>
            </div>
        `;
    });

    container.innerHTML = html;
}

async function loadNews() {
    const container = document.getElementById('newsContainer');
    const refreshBtn = document.getElementById('refreshBtn');
    const lastUpdated = document.getElementById('lastUpdated');

    container.innerHTML = '<div class="loading">Loading news...</div>';
    refreshBtn.disabled = true;
    refreshBtn.textContent = 'Loading...';

    try {
        const response = await fetch('/api/news');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        allNews = await response.json();
        displayNews(allNews);

        const now = new Date().toLocaleString();
        lastUpdated.textContent = `Last updated: ${now}`;
    } catch (error) {
        container.innerHTML = '<div class="error">Failed to load news. Please try again later.</div>';
        console.error('Error:', error);
    } finally {
        refreshBtn.disabled = false;
        refreshBtn.textContent = 'Refresh';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    loadNews();
});