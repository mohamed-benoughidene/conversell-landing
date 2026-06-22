import NotifyForm from '../components/NotifyForm';
import SweepShape from '../components/SweepShape';
import copy from '../data/copy';

export default function CTASection() {
  return (
    <section id="cta" className="cta-section">
      <div className="cta-card">
        <div className="cta-gradient-hero">
          <SweepShape className="cta-sweep" />
          <div className="cta-content">
            <h2 className="cta-title">{copy.cta.h2}</h2>
            <p className="cta-subhead">{copy.cta.subhead}</p>
            <div id="notify-form">
              <NotifyForm />
            </div>
            <a href="https://wordpress.org/plugins/conversell/" target="_blank" rel="noopener noreferrer" className="cta-download-link">
              {copy.cta.ctaPrimary} &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
