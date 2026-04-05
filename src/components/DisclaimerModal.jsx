function DisclaimerModal({ firmName, onAgree, onDisagree, isBlocked }) {
  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="disclaimer-title">
      <div className="modal-card">
        <h2 id="disclaimer-title">Disclaimer</h2>

        {!isBlocked ? (
          <>
            <p>
              Current rules of the Bar Council of India impose restrictions on maintaining a web page and
              do not permit lawyers to provide information concerning their areas of practice. {firmName}
              {' '}is, therefore, constrained from providing any further information on this web page.
            </p>
            <p>
              The rules of the Bar Council of India prohibit law firms from soliciting work or advertising
              in any manner. By clicking on “I Agree”, the user acknowledges that:
            </p>
            <p>
              The user wishes to gain more information about {firmName}, its practice areas and its
              attorneys, for his or her own information and use.
            </p>
            <p>
              The information is made available to the user only on the user&apos;s specific request and any
              information obtained or material downloaded from this website is completely at the user&apos;s
              volition and any transmission, receipt or use of this site is not intended to, and will not,
              create any lawyer-client relationship.
            </p>
            <p>
              None of the information contained on the website is in the nature of a legal opinion or
              otherwise amounts to any legal advice.
            </p>
            <p>
              {firmName} is not liable for any consequence of any action taken by the user relying on
              material or information provided under this website. In cases where the user has any legal
              issues, he or she must in all cases seek independent legal advice.
            </p>

            <div className="modal-actions">
              <button className="btn btn-primary" onClick={onAgree}>
                I Agree
              </button>
              <button className="btn btn-outline" onClick={onDisagree}>
                I Disagree
              </button>
            </div>
          </>
        ) : (
          <>
            <p>
              Access to the website content is restricted unless the disclaimer is accepted.
            </p>
            <div className="modal-actions">
              <button className="btn btn-primary" onClick={onAgree}>
                Go Back and Agree
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default DisclaimerModal;
