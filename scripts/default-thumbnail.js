/**
 * 默认文章封面
 *
 * 作用：所有没有写 thumbnail 的文章，自动使用同一张默认封面，
 *       这样每篇文章的 front-matter 里都不用再单独指定。
 *
 * 覆盖方式：
 *   1. 想换默认图 -> 在 _config.yml 里加一行 default_thumbnail: /images/xxx.webp
 *   2. 单篇文章想用自己的图 -> 照常写 thumbnail: '...'
 *   3. 单篇文章不要封面 -> 写 thumbnail: false
 */
'use strict';

const FALLBACK = '/images/default.webp';

hexo.extend.filter.register('before_post_render', function (data) {
  // 只处理文章，不动独立页面
  if (data.layout && data.layout !== 'post') return data;

  const thumb = data.thumbnail;
  const isEmpty = thumb === undefined || thumb === null || thumb === '' || thumb === true;

  if (isEmpty) {
    data.thumbnail = hexo.config.default_thumbnail || FALLBACK;
  }

  return data;
});
