import { useEffect } from 'react';

const SITE_NAME = 'Book Lending';

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = `${title} · ${SITE_NAME}`;
  }, [title]);
}
