import { ApiPlayground } from 'docs-kit';
import { docsConfig } from '../../../docs.config';

export default function ApiReferencePage() {
  return <ApiPlayground specUrl={docsConfig.apiReference?.specUrl ?? '/openapi.yaml'} />;
}
