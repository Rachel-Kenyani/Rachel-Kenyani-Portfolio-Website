import { Component } from "react";

import { reportError } from "../lib/errorTracking.js";
import { EMAIL } from "./soft.jsx";

export default class ErrorBoundary extends Component {
  state = { failed: false, reference: null };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  async componentDidCatch(error) {
    const id = await reportError(error);
    if (id) this.setState({ reference: id.slice(0, 8) });
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="page-error" role="alert">
        <h1>This page didn't load</h1>
        <p>Something went wrong on the site, not with anything you did. Reloading usually fixes it.</p>
        <div className="page-error__links">
          <button type="button" className="btn btn--primary" onClick={() => window.location.reload()}>
            Reload the page
          </button>
          <a href="/" className="btn btn--soft">
            Go to the home page
          </a>
        </div>
        <p>
          Still stuck? Email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          {this.state.reference && ` and mention reference ${this.state.reference}`}.
        </p>
      </main>
    );
  }
}
