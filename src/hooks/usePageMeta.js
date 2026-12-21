import { useEffect } from 'react';

export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    const metas = [
      ['name', 'description', description],
      ['property', 'og:title', title],
      ['property', 'og:description', description],
      ['name', 'twitter:title', title],
      ['name', 'twitter:description', description],
    ];
    metas.forEach(([attribute, key, content]) => {
      const element = document.querySelector(`meta[${attribute}="${key}"]`);
      if (element) element.setAttribute('content', content);
    });
  }, [title, description]);
}
