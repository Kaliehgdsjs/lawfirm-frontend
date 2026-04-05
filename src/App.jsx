import { useEffect, useMemo, useState } from 'react';
import DisclaimerModal from './components/DisclaimerModal';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const defaultConfig = {
  firmName: 'Your Law Firm',
  headline: 'Clear legal guidance for individuals, families, and businesses.',
  shortDescription:
    'We help clients with practical, focused legal support across key practice areas through a clean, responsive, professional platform.',
  whatsappNumber: '918977294695',
  googleReviewUrl: 'https://search.google.com/local/writereview?placeid=YOUR_GOOGLE_PLACE_ID',
  contactEmail: 'allurukali@gmail.com',
  phoneNumber: '+91 8977294695',
  address: 'Your Office Address, City, State, India',
  practiceAreas: [
    'Corporate Law',
    'Civil Litigation',
    'Criminal Law',
    'Family Law',
    'Property Law',
    'Employment Law',
    'Arbitration',
    'Taxation'
  ],
  seoKeywords: [
    'law firm website',
    'advocate near me',
    'corporate lawyer',
    'civil lawyer',
    'family lawyer',
    'property lawyer',
    'legal consultation'
  ]
};

const whyChooseUs = [
  'Client-focused approach with practical legal solutions',
  'Responsive consultation process through mobile-friendly contact flow',
  'Professional one-page experience with fast loading design',
  'Clear service categories for faster visitor decision making'
];

function App() {
  const [siteConfig, setSiteConfig] = useState(defaultConfig);
  const [showDisclaimer, setShowDisclaimer] = useState(true);
  const [isBlocked, setIsBlocked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    areaOfLaw: '',
    acceptPrivacy: false,
    acceptTerms: false
  });

  useEffect(() => {
    document.title = `${defaultConfig.firmName} | Legal Services`;

    const controller = new AbortController();

    fetch(`${API_BASE_URL}/api/site-config`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error('Failed to load site configuration.');
        }
        return response.json();
      })
      .then((data) => {
        setSiteConfig(data);
        document.title = `${data.firmName} | Legal Services`;
      })
      .catch(() => {
        setSiteConfig(defaultConfig);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    document.body.style.overflow = showDisclaimer ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showDisclaimer]);

  const areaOptions = useMemo(() => siteConfig.practiceAreas || defaultConfig.practiceAreas, [siteConfig]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setSubmitMessage('');

    if (!formData.acceptPrivacy || !formData.acceptTerms) {
      setErrorMessage('Please accept the Privacy Policy and Terms & Conditions before continuing.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/inquiries/whatsapp-link`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          phoneNumber: formData.phoneNumber,
          areaOfLaw: formData.areaOfLaw
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to process your request right now.');
      }

      setSubmitMessage('Redirecting to WhatsApp...');
      window.open(data.whatsappUrl, '_blank', 'noopener,noreferrer');
      setFormData({
        name: '',
        phoneNumber: '',
        areaOfLaw: '',
        acceptPrivacy: false,
        acceptTerms: false
      });
    } catch (error) {
      setErrorMessage(error.message || 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAgree = () => {
    setIsBlocked(false);
    setShowDisclaimer(false);
  };

  const handleDisagree = () => {
    setIsBlocked(true);
  };

  return (
    <>
      {showDisclaimer && (
        <DisclaimerModal
          firmName={siteConfig.firmName}
          onAgree={handleAgree}
          onDisagree={handleDisagree}
          isBlocked={isBlocked}
        />
      )}

      <div className="app-shell">
        <header className="hero-section" id="top">
          <div className="container hero-grid">
            <div>
              <span className="eyebrow">Trusted Legal Support</span>
              <h1>{siteConfig.firmName}</h1>
              <p className="hero-copy">{siteConfig.headline}</p>
              <p className="hero-description">{siteConfig.shortDescription}</p>
              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary">
                  Enquire Now
                </a>
                <a href="#services" className="btn btn-secondary">
                  Explore Practice Areas
                </a>
              </div>
            </div>

            <div className="hero-card card">
              <h2>Firm Details</h2>
              <ul className="detail-list">
                <li>
                  <strong>Address:</strong> {siteConfig.address}
                </li>
                <li>
                  <strong>Phone:</strong>{' '}
                  <a href={`tel:${siteConfig.phoneNumber.replace(/\s+/g, '')}`}>{siteConfig.phoneNumber}</a>
                </li>
                <li>
                  <strong>Email:</strong> <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
                </li>
                <li>
                  <strong>WhatsApp:</strong>{' '}
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Start Chat
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </header>

        <main>
          <section className="section" id="services">
            <div className="container">
              <div className="section-heading">
                <span className="eyebrow">Practice Areas</span>
                <h2>Legal services your clients can identify quickly</h2>
                <p>
                  This one-page layout is designed to present services clearly, support client trust,
                  and improve mobile engagement.
                </p>
              </div>
              <div className="service-grid">
                {areaOptions.map((area) => (
                  <article className="card service-card" key={area}>
                    <h3>{area}</h3>
                    <p>
                      Focused guidance and representation tailored to matters related to {area.toLowerCase()}.
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section section-alt" id="why-us">
            <div className="container why-us-grid">
              <div>
                <span className="eyebrow">Why this build works</span>
                <h2>Built for credibility, speed, and easy lead capture</h2>
                <ul className="check-list">
                  {whyChooseUs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <aside className="card seo-card">
                <h3>Suggested basic SEO keywords</h3>
                <div className="tag-list">
                  {siteConfig.seoKeywords.map((keyword) => (
                    <span className="tag" key={keyword}>
                      {keyword}
                    </span>
                  ))}
                </div>
                <p className="helper-text">
                  These can be refined later city-wise or practice-area-wise during ongoing SEO work.
                </p>
              </aside>
            </div>
          </section>

          <section className="section" id="reviews">
            <div className="container review-panel card">
              <div>
                <span className="eyebrow">Google Reviews</span>
                <h2>Make it easy for clients to leave feedback</h2>
                <p>
                  Add your Google review link here so users can submit reviews in one click.
                </p>
              </div>
              <a
                className="btn btn-primary"
                href={siteConfig.googleReviewUrl}
                target="_blank"
                rel="noreferrer"
              >
                Leave a Google Review
              </a>
            </div>
          </section>

          <section className="section section-alt" id="contact">
            <div className="container contact-grid">
              <div>
                <span className="eyebrow">Client Query Form</span>
                <h2>Capture enquiries and push them directly to WhatsApp</h2>
                <p>
                  The form keeps friction low by asking only for name, phone number, and area of law.
                </p>
                <p className="helper-text">
                  Current behavior: the backend generates a WhatsApp message link and the frontend opens it.
                </p>
              </div>

              <form className="card contact-form" onSubmit={handleSubmit}>
                <label>
                  Name
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Phone Number
                  <input
                    type="tel"
                    name="phoneNumber"
                    placeholder="Enter phone number"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Area of Law
                  <select
                    name="areaOfLaw"
                    value={formData.areaOfLaw}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select legal query</option>
                    {areaOptions.map((area) => (
                      <option value={area} key={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    name="acceptPrivacy"
                    checked={formData.acceptPrivacy}
                    onChange={handleChange}
                  />
                  <span>I agree to the Privacy Policy.</span>
                </label>

                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    name="acceptTerms"
                    checked={formData.acceptTerms}
                    onChange={handleChange}
                  />
                  <span>I agree to the Terms &amp; Conditions.</span>
                </label>

                {errorMessage && <p className="form-error">{errorMessage}</p>}
                {submitMessage && <p className="form-success">{submitMessage}</p>}

                <button type="submit" className="btn btn-primary full-width" disabled={submitting}>
                  {submitting ? 'Processing...' : 'Send to WhatsApp'}
                </button>
              </form>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="container footer-content">
            <div>
              <h3>{siteConfig.firmName}</h3>
              <p>{siteConfig.address}</p>
            </div>
            <div className="footer-links">
              <a href="#top">Back to top</a>
              <a href={`tel:${siteConfig.phoneNumber.replace(/\s+/g, '')}`}>{siteConfig.phoneNumber}</a>
              <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
