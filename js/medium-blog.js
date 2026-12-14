// The feed refresh runs outside the browser. Visitors only fetch articles.json.
(function ($) {
  'use strict';

  var MAX_ARTICLES = 6;

  function escapeHtml(text) {
    var map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return String(text).replace(/[&<>"']/g, function (m) { return map[m]; });
  }

  function formatDate(iso) {
    var date = new Date(iso);
    if (isNaN(date)) return '';
    return date.toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  }

  // Medium's post IDs are stable even if a title changes.
  var topics = {
    b55d3f7ca20c: 'Engineering',
    '14f3becdf73a': 'Finance',
    '255d8597f5f6': 'Engineering'
  };

  function articleHTML(article) {
    var id = article.link.split('-').pop();
    var topic = article.topic || (Object.hasOwn(topics, id) ? topics[id] : 'Random');
    var meta = [formatDate(article.pubDate), escapeHtml(topic)];
    if (typeof article.substack === 'string' && article.substack.startsWith('https://chemicalstan.substack.com/p/')) {
      meta.push('<a href="' + escapeHtml(article.substack) +
        '" target="_blank" rel="noopener noreferrer">Substack</a>');
    }
    if (typeof article.discussion === 'string' && article.discussion.startsWith('https://www.linkedin.com/posts/')) {
      meta.push('<a href="' + escapeHtml(article.discussion) +
        '" target="_blank" rel="noopener noreferrer" aria-label="Discussion on LinkedIn">Discussion</a>');
    }
    return (
      '<li data-topic="' + escapeHtml(topic) + '">' +
        '<div class="blog-post-meta">' + meta.join(' · ') + '</div>' +
        '<h3><a href="' + escapeHtml(article.link) + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(article.title) + ' <i class="fa fa-external-link" aria-hidden="true"></i></a></h3>' +
      '</li>'
    );
  }

  function showFallback(container) {
    container.innerHTML = '<li>Unable to load articles right now. Please try again later.</li>';
  }

  function loadBlogPosts() {
    var container = document.getElementById('blog-posts');
    if (!container) return;

    $.ajax({ url: '/articles.json', dataType: 'json', timeout: 5000 })
      .done(function (data) {
        var articles = Array.isArray(data && data.articles) ? data.articles : [];
        articles = articles.filter(function (article) {
          return article && typeof article.title === 'string' &&
            typeof article.link === 'string' &&
            (article.link.startsWith('https://medium.com/@chemicalstan15/') ||
              article.link.startsWith('https://chemicalstan.substack.com/p/'));
        });
        if (!articles.length) { showFallback(container); return; }

        container.innerHTML = articles
          .slice(0, MAX_ARTICLES)
          .map(articleHTML)
          .join('');
        $(container).trigger('articlesloaded');
      })
      .fail(function () { showFallback(container); });
  }

  loadBlogPosts();
})(jQuery);
