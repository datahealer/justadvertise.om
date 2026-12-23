import { ReactNode } from 'react';
import Preloader from './Preloader';
import Cursor from './Cursor';
import Header, { HeaderVariant } from './Header';
import Footer from './footer/Footer';

/**
 * The page chrome shared by every content page: preloader,
 * custom cursor, header, the GSAP smooth-scroll wrapper, and the footer.
 * Page content is rendered inside `#smooth-content`, above the footer, exactly
 * as in the original markup. The 404 page renders standalone and does not use
 * this shell.
 */
export default function SiteShell({
  headerVariant = 'two',
  children,
}: {
  headerVariant?: HeaderVariant;
  children: ReactNode;
}) {
  return (
    <div className="page-wrapper">
      <Preloader />
      <Cursor />
      <Header variant={headerVariant} />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          {children}
          <Footer />
        </div>
      </div>
    </div>
  );
}
