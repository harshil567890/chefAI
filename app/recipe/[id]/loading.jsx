import LoadingSkeleton from '../../../components/LoadingSkeleton';

export default function Loading() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <LoadingSkeleton />
    </div>
  );
}
