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
    try {
        const response = await fetch('/api/news');
        allNews = await response.json();
        displayNews(allNews);
    } catch (error) {
        document.getElementById('newsContainer').innerHTML = '<p>Error loading news.</p>';
        console.error('Error:', error);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    loadNews();
});