/**
 * Illustrative crops from SOUZA-DEPIERI---THUMBS-BLOG.
 * Each set has three files. Callers rotate full → claro-lateral → escuro-lateral
 * so repeated posts of the same set never share one picture.
 */
const BLOG = "/refs/images/blog";

function crops(folder: string, stem: string) {
  return (["full", "claro-lateral", "escuro-lateral"] as const).map(
    (variant) => `${BLOG}/${folder}/${stem}_${variant}.png`,
  );
}

export const blogImageSets = {
  "Direito e Negócios": crops("direito-e-negocios", "blog-fundo_direito-e-negocios"),
  "Estratégia e Decisão": crops("estrategia-e-decisao", "blog-fundo_estrategia-e-decisao"),
  "Perspectivas Globais": crops("perspectivas-globais", "blog-fundo_perspectivas-globais"),
  Podcast: crops("podcast", "blog-fundo_podcast"),
  "Livros e revistas": crops("livros-e-revistas", "blog-fundo_livros-revistas"),
} as const;

export type BlogImageSet = keyof typeof blogImageSets;

/** Next crop for a set, advancing each time that set is used. */
export function takeBlogImage(set: BlogImageSet, cursor: Partial<Record<BlogImageSet, number>>) {
  const index = cursor[set] ?? 0;
  cursor[set] = index + 1;
  const files = blogImageSets[set];
  return files[index % files.length];
}
