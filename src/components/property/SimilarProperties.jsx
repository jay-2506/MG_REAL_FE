import PropertyCard from './PropertyCard';

export default function SimilarProperties({ properties = [] }) {
  if (properties.length === 0) return null;

  return (
    <section className="mt-16 border-t border-ivory-200 pt-14">
      <p className="eyebrow-light">Curated Alternatives</p>
      <h2 className="mt-2 font-display text-h2 font-medium text-navy-900">
        Similar Properties in Ahmedabad
      </h2>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {properties.map((item) => (
          <PropertyCard key={item._id} property={item} />
        ))}
      </div>
    </section>
  );
}
