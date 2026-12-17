import { legacyRedirect } from '../src/api/http';

export const onRequest: PagesFunction = ({ request, next }) => legacyRedirect(request) ?? next();
