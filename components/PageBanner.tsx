import { ROUTES } from '@/lib/routes';

/**
 * The breadcrumb "page-title" banner shown at the top of every inner page.
 * Markup is identical across pages — only the heading and the trailing
 * breadcrumb label change.
 */
export default function PageBanner({
  title,
  current,
  background = '/images/background/page-title.jpg',
}: {
  title: string;
  current: string;
  background?: string;
}) {
  return (
    <section className="page-title" style={{ backgroundImage: `url(${background})` }}>
      <div className="auto-container">
        <div className="title-outer text-center">
          <h1 className="title">{title}</h1>
          <ul className="page-breadcrumb">
            <li>
              <a href={ROUTES.home}>Home</a>
            </li>
            <li>{current}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
