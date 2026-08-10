import Link from "next/link";
import { ArrowLeft, FlaskConical } from "lucide-react";

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-page__graphic" aria-hidden="true">
        <span>404</span>
        <div>
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="not-found-page__copy">
        <p className="page-label">Unresolved reference / 404</p>
        <h1>This path does not resolve to a known experiment.</h1>
        <p>
          The resource may have moved, or the hypothesis was never added to the
          index. Return to the portfolio or continue in the interactive lab.
        </p>
        <div>
          <Link className="text-link text-link--accent" href="/">
            <ArrowLeft size={17} aria-hidden="true" />
            Return home
          </Link>
          <Link className="text-link" href="/lab">
            <FlaskConical size={16} aria-hidden="true" />
            Open the lab
          </Link>
        </div>
      </div>
    </div>
  );
}
