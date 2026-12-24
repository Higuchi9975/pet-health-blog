import { getCollection } from 'astro:content';

export async function getPublishedPosts() {
  // 下書き(draft: true)は、手元の確認用サーバー(npm run dev)と、
  // Cloudflareの確認用URL（main以外のブランチ。例：preview.pet-health-blog.pages.dev）でだけ表示する。
  // 本番（mainブランチ）のビルドには含めない
  const branch = process.env.CF_PAGES_BRANCH;
  const showDrafts = import.meta.env.DEV || (branch !== undefined && branch !== 'main');
  const posts = await getCollection('blog', ({ data }) => showDrafts || !data.draft);
  return posts.sort((a, b) =>
    b.data.publishDate.localeCompare(a.data.publishDate) || a.slug.localeCompare(b.slug),
  );
}
