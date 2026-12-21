import { lazy } from 'react';
import Invitation from './Invitation';

// Order here is the order she opens them. Chapters 2–7 load on demand.
const lazyChapter = (title, load) => ({ title, load, Component: lazy(load) });

export const CHAPTERS = [
  { title: 'The Invitation', load: () => Promise.resolve(), Component: Invitation },
  lazyChapter('Happy Birthday, My Love', () => import('./Birthday')),
  lazyChapter('Our Beautiful Memories', () => import('./Memories')),
  lazyChapter('Our Story', () => import('./Story')),
  lazyChapter('Things I Love About You', () => import('./LoveNotes')),
  lazyChapter('A Letter from My Heart', () => import('./Letter')),
  lazyChapter('Forever and Always', () => import('./Forever')),
];
