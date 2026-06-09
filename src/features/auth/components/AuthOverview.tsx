import { FeaturePanel } from '../../../shared/components/FeaturePanel';

export function AuthOverview() {
  return (
    <FeaturePanel eyebrow="Module 1" title="Dang nhap va bao ve phien">
      <ul>
        <li>US-01: Dang nhap lop 2 bang email va mat khau noi bo.</li>
        <li>US-02: Khoi phuc session va chan route trai phep.</li>
      </ul>
    </FeaturePanel>
  );
}
