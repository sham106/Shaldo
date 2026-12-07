import { Component, type ErrorInfo, type ReactNode } from 'react';
import { withTranslation, type WithTranslation } from 'react-i18next';
import { SITE_CONFIG } from '@/src/data/site';

interface ErrorBoundaryProps extends WithTranslation {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundaryInner extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Shaldo application boundary caught an error:', error, info);
  }

  private handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    const { hasError } = this.state;
    const { children, t } = this.props;

    if (!hasError) {
      return children;
    }

    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 py-16 text-center">
        <div className="mb-6 p-4">
          <img
            src={SITE_CONFIG.logos.navy}
            alt={t('common.brandAlt')}
            width={80}
            height={80}
            className="h-20 w-20 object-contain"
          />
        </div>
        <h1 className="max-w-lg font-serif text-3xl font-semibold text-navy sm:text-4xl">
          {t('errorBoundary.heading')}
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted">
          {t('errorBoundary.body')}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={this.handleReset}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            {t('errorBoundary.retry')}
          </button>
          <a
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-hairline bg-surface px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-muted"
          >
            {t('common.returnHome')}
          </a>
        </div>
      </div>
    );
  }
}

export const ErrorBoundary = withTranslation()(ErrorBoundaryInner);
