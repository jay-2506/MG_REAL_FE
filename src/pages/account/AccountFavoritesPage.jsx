import { useNavigate } from 'react-router-dom';
import SEOHead from '@/components/common/SEOHead';
import EmptyState from '@/components/ui/EmptyState';
import PropertyCard from '@/components/property/PropertyCard';
import { useFavorites } from '@/context/FavoritesContext';
import { SAMPLE_PROPERTIES } from '@/data/sampleProperties';

export default function AccountFavoritesPage() {
  const { favoriteIds } = useFavorites();
  const navigate = useNavigate();

  const savedProperties = SAMPLE_PROPERTIES.filter((p) => favoriteIds.includes(p._id));

  return (
    <>
      <SEOHead title="Saved Properties" noIndex canonicalPath="/account/favorites" />
      <div className="space-y-6">
        <div className="rounded-sm border border-ivory-200 bg-white p-6">
          <h2 className="font-display text-h3 font-medium text-navy-900">Saved Properties</h2>
          <p className="mt-1 text-sm text-charcoal-600">
            Your private shortlist ({savedProperties.length} saved).
          </p>
        </div>

        {savedProperties.length === 0 ? (
          <EmptyState
            title="Your shortlist is currently empty"
            description="Save residential or commercial properties while browsing to compare specifications and arrange viewings."
            actionLabel="Explore Properties"
            onAction={() => navigate('/properties')}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {savedProperties.map((prop) => (
              <PropertyCard key={prop._id} property={prop} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
