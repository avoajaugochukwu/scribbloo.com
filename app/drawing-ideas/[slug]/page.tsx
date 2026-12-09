import { docRoute } from '@/lib/doc-route';

export const dynamic = 'force-static';

// Unknown slugs 404 without a request-time render (MDX can't compile on Workers).
export const dynamicParams = false;

const route = docRoute({ namespace: 'drawing-ideas', label: 'Drawing Ideas', notFoundTitle: 'Not Found' });

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
