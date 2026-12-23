import { Link } from 'react-router-dom';
import { PageHead, useTitle } from '../components/ui.jsx';

export default function NotFound() { useTitle('Page not found'); return <PageHead title="There is no such room"><p>The address may be old or mistyped.</p><p><Link className="btn lamp big" to="/courses">See all courses</Link></p></PageHead>; }
