import { useEffect } from 'react';
import { matchPath, useLocation } from 'react-router-dom';

// Browser-tab title per page, e.g. "Sign in · Schooling". Order matters: first match wins.
const TITLES: [pattern: string, title: string][] = [
  ['/login', 'Sign in'],
  ['/reset-password', 'Reset password'],
  ['/privacy', 'Privacy'],
  ['/admin', 'Admin'],
  ['/', 'Home'],
  ['/classes', 'Classes'],
  ['/classroom/:id', 'Class'],
  ['/assignments', 'Assignments'],
  ['/assignments/:id', 'Assignment'],
  ['/materials', 'Materials'],
  ['/timetable', 'Timetable'],
  ['/calendar', 'Calendar'],
  ['/activities', 'Activities'],
  ['/messages', 'Messages'],
  ['/messages/:userId', 'Messages'],
  ['/attendance', 'Attendance'],
  ['/reports', 'Reports'],
  ['/merits', 'Merits'],
  ['/profile', 'Profile'],
  ['/more', 'More'],
];

export function pageTitle(pathname: string): string {
  const hit = TITLES.find(([pattern]) => matchPath(pattern, pathname));
  return `${hit ? hit[1] : 'Page not found'} · Schooling`;
}

export function useDocumentTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = pageTitle(pathname);
  }, [pathname]);
}
