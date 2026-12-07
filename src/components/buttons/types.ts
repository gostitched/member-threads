/**
 * Contract every Start Order concept follows.
 * - size 'header': compact, sits at the right of the fixed header.
 * - size 'hero': the large call to action in a section.
 * - demo: the playground. Play the full hover and click animation but never
 *   leave the page; reset to the resting state a moment after the click
 *   animation ends so it can be tried again.
 */
export type ConceptProps = {
  label?: string;
  size?: 'header' | 'hero';
  demo?: boolean;
};
