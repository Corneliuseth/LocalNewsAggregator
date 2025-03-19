from flask import Flask, render_template, request, jsonify
import feedparser
import requests
from datetime import datetime

app = Flask(__name__)

# Sample RSS feeds for local news
RSS_FEEDS = [
    'http://feeds.bbci.co.uk/news/rss.xml',
    'https://rss.cnn.com/rss/edition.rss',
    'https://feeds.npr.org/1001/rss.xml'
]

def parse_feed(feed_url):
    try:
        feed = feedparser.parse(feed_url)
        articles = []
        for entry in feed.entries[:5]:  # Get first 5 articles
            articles.append({
                'title': entry.title,
                'link': entry.link,
                'description': entry.get('description', ''),
                'published': entry.get('published', ''),
                'source': feed.feed.get('title', 'Unknown')
            })
        return articles
    except:
        return []

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/news')
def get_news():
    all_articles = []
    for feed_url in RSS_FEEDS:
        articles = parse_feed(feed_url)
        all_articles.extend(articles)

    return jsonify(all_articles[:15])  # Return top 15 articles

if __name__ == '__main__':
    app.run(debug=True)