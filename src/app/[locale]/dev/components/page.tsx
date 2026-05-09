import { notFound } from 'next/navigation';
import ComponentPlayground from './ComponentPlayground';

export default function DevComponentsPage() {
  if (process.env.NODE_ENV !== 'development') notFound();
  return <ComponentPlayground />;
}
