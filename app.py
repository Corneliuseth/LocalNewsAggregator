from flask import Flask, render_template, request, jsonify
import feedparser
import requests
from datetime import datetime
from config import RSS_FEEDS, APP_CONFIG

app = Flask(__name__)
app.config.update(APP_CONFIG)

def parse_feed(feed_info):
    try:
        feed = feedparser.parse(feed_info['url'])
        articles = []
        max_articles = app.config['MAX_ARTICLES_PER_FEED']
        for entry in feed.entries[:max_articles]:
            articles.append({
                'title': entry.title,
                'link': entry.link,
                'description': entry.get('description', ''),
                'published': entry.get('published', ''),
                'source': feed_info.get('name', feed.feed.get('title', 'Unknown'))
            })
        return articles
    except Exception as e:
        print(f"Error parsing feed {feed_info['url']}: {e}")
        return []

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/news')
def get_news():
    all_articles = []
    for feed_info in RSS_FEEDS:
        articles = parse_feed(feed_info)
        all_articles.extend(articles)

    limit = app.config['TOTAL_ARTICLES_LIMIT']
    return jsonify(all_articles[:limit])

if __name__ == '__main__':
    app.run(debug=True)