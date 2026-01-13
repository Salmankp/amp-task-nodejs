// generate-stories-players.js
const fs = require('fs');
const path = require('path');
const data = require('./collections.json'); // your JSON

const outputDir = path.join(__dirname, 'stories');
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

// Template for a collection story player (all stories inside one amp-story)
function collectionTemplate(collection) {
  return `<!doctype html>
<html ⚡>
<head>
  <meta charset="utf-8">
  <title>${collection.name}</title>
  <link rel="canonical" href="collection-${collection.id}.html">
  <meta name="viewport" content="width=device-width,minimum-scale=1,initial-scale=1">
  <script async src="https://cdn.ampproject.org/v0.js"></script>
  <script async custom-element="amp-story" src="https://cdn.ampproject.org/v0/amp-story-1.0.js"></script>
  <style amp-boilerplate>body{visibility:hidden}</style>
  <noscript><style amp-boilerplate>body{visibility:visible}</style></noscript>
</head>
<body>
  <amp-story standalone
             title="${collection.name}"
             publisher="${collection.name}"
             publisher-logo-src="logo.png"
             poster-portrait-src="poster.jpg"
             >

    ${collection.stories.map((story) => `
    <amp-story-page id="page-${story.id}">
      <amp-story-grid-layer template="fill">
        <amp-video autoplay loop layout="responsive" width="360" height="640" src="${story.url}" poster="${story.url}"></amp-video>
      </amp-story-grid-layer>
      <amp-story-grid-layer template="vertical">
        <h2>${story.title}</h2>
      </amp-story-grid-layer>
    </amp-story-page>
    `).join('')}

  </amp-story>
</body>
</html>`;
}

// Generate one HTML per collection
data.collections.forEach((collection) => {
  const filePath = path.join(outputDir, `collection-${collection.id}.html`);
  fs.writeFileSync(filePath, collectionTemplate(collection));
  console.log(`Generated ${filePath}`);
});

// Generate dynamic index.html
const indexTemplate = `<!doctype html>
<html ⚡ lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,minimum-scale=1,initial-scale=1">
<title>Brand Collection | Stories</title>
<meta name="description" content="Explore collections and stories from your favorite brands">

<link rel="canonical" href="index.html">
<script async src="https://cdn.ampproject.org/v0.js"></script>

<!-- AMP Components -->
<script async custom-element="amp-bind" src="https://cdn.ampproject.org/v0/amp-bind-0.1.js"></script>
<script async custom-element="amp-selector" src="https://cdn.ampproject.org/v0/amp-selector-0.1.js"></script>
<script async custom-element="amp-lightbox" src="https://cdn.ampproject.org/v0/amp-lightbox-0.1.js"></script>
<script async custom-element="amp-video" src="https://cdn.ampproject.org/v0/amp-video-0.1.js"></script>
<script async custom-element="amp-list" src="https://cdn.ampproject.org/v0/amp-list-0.1.js"></script>
<script async custom-template="amp-mustache" src="https://cdn.ampproject.org/v0/amp-mustache-0.2.js"></script>
<script async custom-element="amp-story-player" src="https://cdn.ampproject.org/v0/amp-story-player-0.1.js"></script>

<style amp-custom>
amp-story-player { border: 1px solid #ccc; width: 360px; height: 640px; }
.stories-section { max-width: 1500px; margin: 0 auto; padding: 20px; }
.stories-header { margin-bottom: 20px; }
.story-grid-wrapper { max-height: 600px; overflow-y: auto; }
.story-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 20px; }
.story-card amp-video { width: 100%; height: 150px; object-fit: cover; border-radius: 8px; }
.story-title { position: absolute; bottom: 8px; left: 8px; color: #fff; background: rgba(0,0,0,0.5); padding: 2px 6px; border-radius: 4px; font-size: 14px; }
</style>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>
<body>

<!-- State for filtering -->
<amp-state id="appState">
<script type="application/json">
{
  "filter": "All",
  "selectedStory": {"url":"","collectionName":"","storyTitle":""}
}
</script>
</amp-state>

<!-- Collections Data -->
<amp-state id="collectionsData" src="collections.json"></amp-state>

<!-- Banner -->
<header class="banner">
  <amp-img src="https://t4.ftcdn.net/jpg/02/79/67/37/360_F_279673798_itmQUSrwFy7mldM3eqyZ5McwhHaNSds0.jpg" alt="Banner" layout="fill" object-fit="cover"></amp-img>
</header>

<!-- Profile Section -->
<section class="profile-section">
  <div class="profile-content">
    <div class="avatar-wrapper">
      <amp-img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_IQneRIupp8lCXj1BIidmpM0h31h6BJnFng&s" alt="TestMe" layout="fill" object-fit="cover"></amp-img>
    </div>
    <div class="profile-info">
      <div>
        <h1 class="profile-name">Test User</h1>
        <p class="profile-description">Stories Collection</p>
      </div>
      <a href="#" class="btn-primary">Button</a>
    </div>
  </div>
</section>

<!-- Collections Section -->
<section class="stories-section">
  <div class="stories-header" style="max-width:1500px;">
    <h2 class="stories-title">Collections</h2>
    <div style="padding:20px; display:flex; flex-wrap:wrap; gap:20px; justify-content:center;">
      ${data.collections.map((col) => `
        <amp-story-player width="300" height="580" layout="fixed">
          <a href="stories/collection-${col.id}.html" title="${col.name}">${col.name}</a>
        </amp-story-player>
      `).join('')}
    </div>
  </div>
</section>

<!-- Stories Grid Section -->
<section class="stories-section">
  <div class="stories-header">
    <h2 class="stories-title">Stories</h2>
    <amp-selector class="topic-filters" on="select:AMP.setState({appState:{filter:event.targetOption}})" name="topic-filter">
      <div class="topic-pill" option="All" selected>All</div>
      ${data.collections.map(c => `<div class="topic-pill" option="${c.name}">${c.name}</div>`).join('')}
    </amp-selector>
  </div>

  <div class="story-grid-wrapper">
    <amp-list layout="fixed-height" height="600" src="collections.json" binding="refresh" items="allStories" class="story-grid">
      <template type="amp-mustache">
        <div class="story-card" data-collection="{{collectionName}}" 
          [hidden]="appState.filter != 'All' && appState.filter != '{{collectionName}}'"
          on="tap:AMP.setState({appState:{selectedStory:{url:'{{url}}',collectionName:'{{collectionName}}',storyTitle:'{{title}}'}}}),{{playerId}}.open"
          role="button" tabindex="0">
          <amp-video src="{{url}}" layout="responsive" width="300" height="150" object-fit="cover" muted noaudio></amp-video>
          <div class="story-overlay"></div>
          <h3 class="story-title">{{collectionName}} - {{title}}</h3>
        </div>
      </template>
      <div overflow role="button" aria-label="Show more" class="show-more-btn">Show more</div>
      <div fallback><p>Loading stories...</p></div>
    </amp-list>
  </div>
</section>

<!-- Lightboxes for each collection -->
${data.collections.map((col, i) => `
<amp-lightbox id="player-${i+1}" layout="nodisplay" scrollable>
  <div class="player-container">
    <button class="close-btn" on="tap:player-${i+1}.close" aria-label="Close">
      <svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>
    <div class="story-counter" [text]="appState.selectedStory.collectionName || '${col.name}'"></div>
    <div class="player-wrapper">
      <amp-video id="video-${i+1}" 
        [src]="appState.selectedStory.url || '${col.stories[0].url}'"
        layout="responsive" width="360" height="640"
        controls autoplay loop></amp-video>
    </div>
  </div>
</amp-lightbox>
`).join('')}

<!-- Footer -->
<footer class="footer">
  <div class="footer-content">
    <span class="footer-logo">○</span>
    <span>Made with JS</span>
  </div>
</footer>

</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, 'index.html'), indexTemplate);
console.log('Generated index.html with Collections, Stories grid, and lightboxes');
