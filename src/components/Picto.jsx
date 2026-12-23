import { pictos } from '../data/pictos.js';
/** The drawings come from our own data file, never from what someone typed. */
export default function Picto({ id, size = 64 }) { return <svg className="picto" viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" dangerouslySetInnerHTML={{ __html: pictos[id].d }} />; }
