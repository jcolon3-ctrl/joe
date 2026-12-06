import AdminApp from './AdminApp';

export const metadata = { title: 'Admin — Joe’s Mission Trips', robots: { index: false, follow: false } };

export default function AdminPage() {
  return <main className="adminWrap"><AdminApp /></main>;
}
