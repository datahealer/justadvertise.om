import { FAQS, Faq } from '@/lib/data/site';

function FaqItem({ faq, open }: { faq: Faq; open?: boolean }) {
  return (
    <div className={open ? 'faq-block-one active' : 'faq-block-one'}>
      <div className="title-box">
        <div className="content">
          <h5 className="title">{faq.question}</h5>
        </div>
        <span className="icon"><i className="fa-sharp fa-solid fa-plus"></i></span>
      </div>
      <div className={open ? 'content-box show' : 'content-box'}>
        <div className="inner">
          <div className="text">{faq.answer}</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Two columns of accordion questions (the template's "faq-block-one").
 * Pass `faqs` for a page-specific set; defaults to the agency-wide list.
 */
export default function FaqColumns({ faqs = FAQS, limit }: { faqs?: Faq[]; limit?: number }) {
  const list = limit ? faqs.slice(0, limit) : faqs;
  const half = Math.ceil(list.length / 2);
  const columns = [list.slice(0, half), list.slice(half)];
  return (
    <div className="row g-4">
      {columns.map((column, c) => (
        <div key={c} className="col-lg-6 wow fadeInUp" data-wow-delay={c === 0 ? '.3s' : '.5s'}>
          {column.map((faq, i) => (
            <FaqItem key={faq.question} faq={faq} open={c === 0 && i === 0} />
          ))}
        </div>
      ))}
    </div>
  );
}
