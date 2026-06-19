const contentMap = [
  { id: 'sec-home', title: '首页', tags: ['v体育', '首页推荐', '热门'], url: 'https://cns-vsport.com' },
  { id: 'sec-news', title: '新闻中心', tags: ['v体育', '赛事', '新闻', '资讯'], url: 'https://cns-vsport.com/news' },
  { id: 'sec-live', title: '直播', tags: ['v体育', '直播', '实时', '比分'], url: 'https://cns-vsport.com/live' },
  { id: 'sec-video', title: '精彩视频', tags: ['v体育', '视频', '集锦', '回放'], url: 'https://cns-vsport.com/video' },
  { id: 'sec-community', title: '社区', tags: ['v体育', '社区', '讨论', '互动'], url: 'https://cns-vsport.com/community' }
];

const tagIndex = {};
contentMap.forEach((section) => {
  section.tags.forEach((tag) => {
    if (!tagIndex[tag]) tagIndex[tag] = [];
    tagIndex[tag].push(section.id);
  });
});

function searchContent(query) {
  const results = [];
  const lowerQuery = query.toLowerCase();
  contentMap.forEach((section) => {
    const matchTitle = section.title.toLowerCase().includes(lowerQuery);
    const matchTags = section.tags.some((t) => t.toLowerCase().includes(lowerQuery));
    const matchUrl = section.url.toLowerCase().includes(lowerQuery);
    if (matchTitle || matchTags || matchUrl) {
      results.push(section);
    }
  });
  return results;
}

function filterByTag(tag) {
  const ids = tagIndex[tag] || [];
  return contentMap.filter((s) => ids.includes(s.id));
}

function listSectionTitles() {
  return contentMap.map((s) => s.title);
}

function getSectionById(id) {
  return contentMap.find((s) => s.id === id) || null;
}

function getAllTags() {
  return Object.keys(tagIndex);
}

export { contentMap, tagIndex, searchContent, filterByTag, listSectionTitles, getSectionById, getAllTags };