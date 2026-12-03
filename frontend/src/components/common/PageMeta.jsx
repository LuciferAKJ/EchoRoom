import { useEffect } from 'react';

const BASE_URL = 'https://echoroom.vercel.app';

/**
 * Lightweight client-side metadata helper for document title, description,
 * robots directives, and canonical URLs.
 */
export const PageMeta = ({
  title = 'EchoRoom | Anonymous Thoughts & Empathy',
  description = 'EchoRoom is a calm, anonymous space to share thoughts, receive genuine empathy, and connect safely without revealing who you are.',
  canonicalPath,
  noIndex = false,
}) => {
  useEffect(() => {
    document.title = title;

    const setMetaTag = (name, content) => {
      if (!content) return;
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMetaTag('description', description);
    setMetaTag('robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalPath && !noIndex) {
      const normalized = canonicalPath === '/' ? '/' : canonicalPath.replace(/\/+$/, '');
      const href = `${BASE_URL}${normalized}`;
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', href);
    } else if (canonicalLink && noIndex) {
      canonicalLink.remove();
    }
  }, [title, description, canonicalPath, noIndex]);

  return null;
};

export default PageMeta;
