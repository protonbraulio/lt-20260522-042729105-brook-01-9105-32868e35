import rss from '@astrojs/rss';
import { getPublishedPosts } from '../lib/content/getPublishedPosts';

export async function GET(context) {
  
  // Sort posts by date (most recent first)
  const sortedPosts = await getPublishedPosts('posts', { dateField: 'date' });
  
  return rss({
    title: 'Brook Load Test 01 20260522-042729105',
    description: 'Real staging load test batch 20260522-042729105 for Brook.',
    site: context.site,
    items: sortedPosts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.excerpt,
      link: `/posts/${post.id}/`,
    })),
    customData: `<language>en-us</language>`,
  });
}
