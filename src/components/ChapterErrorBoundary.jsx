import { Component } from 'react';
import { clearProgress } from '../lib/progress';
import { Divider } from './Ornaments';

const startAgain = () => {
  clearProgress();
  window.location.reload();
};

// If one chapter fails (a dropped network request, a redeploy while her tab is open, a typo in the
// content file) she sees a gentle note instead of a blank page; the chapter bar stays usable.
export default class ChapterErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section className="flex min-h-dvh flex-col items-center justify-center px-6 pb-40 pt-20 text-center">
        <h1 id="chapter-heading" tabIndex={-1} className="font-serif text-3xl italic text-cocoa outline-none sm:text-4xl">
          This page didn&rsquo;t open as planned
        </h1>
        <Divider className="mx-auto mt-5" />
        <p className="mt-4 max-w-sm text-cocoa-soft">Please check your connection and try again.</p>
        <button type="button" className="btn-primary mt-8" onClick={this.props.onReset ?? startAgain}>
          Start again
        </button>
      </section>
    );
  }
}
