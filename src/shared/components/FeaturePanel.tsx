import type { ReactNode } from 'react';

interface FeaturePanelProps {
  children: ReactNode;
  eyebrow: string;
  title: string;
}

export function FeaturePanel({ children, eyebrow, title }: FeaturePanelProps) {
  return (
    <section className="feature-panel">
      <p className="feature-panel__eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <div className="feature-panel__body">{children}</div>
    </section>
  );
}
