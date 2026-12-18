import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUp, ArrowDown, Star, Trash2, Upload } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { propertyFormSchema } from '@/validators/propertySchemas';
import { SAMPLE_PROPERTIES } from '@/data/sampleProperties';
import { AHMEDABAD_LOCALITIES } from '@/data/sampleLocalities';
import { useToast } from '@/context/ToastContext';

export default function ConsolePropertyFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const existing = id ? SAMPLE_PROPERTIES.find((p) => p._id === id) : null;

  const [gallery, setGallery] = useState(
    existing?.images || [
      {
        id: 'preview-1',
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
        alt: 'Architectural cover preview',
      },
    ]
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(propertyFormSchema),
    defaultValues: existing
      ? {
          title: existing.title,
          segment: existing.segment,
          propertyType: existing.propertyType,
          transactionType: existing.transactionType,
          locality: existing.locality,
          address: existing.address,
          price: existing.price || existing.rent || 0,
          carpetArea: existing.carpetArea,
          builtUpArea: existing.builtUpArea || 0,
          areaUnit: existing.areaUnit || 'sqft',
          bedrooms: existing.bedrooms || 0,
          bathrooms: existing.bathrooms || 0,
          furnishing: existing.furnishing,
          possessionStatus: existing.possessionStatus,
          listingStatus: existing.listingStatus,
          description: existing.description,
          reraNumber: existing.reraNumber || '',
        }
      : {
          segment: 'residential',
          propertyType: 'apartment',
          transactionType: 'buy',
          locality: 'Bodakdev',
          areaUnit: 'sqft',
          furnishing: 'semi_furnished',
          possessionStatus: 'ready_to_move',
          listingStatus: 'draft',
        },
  });

  const moveImage = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= gallery.length) return;
    const next = [...gallery];
    const [removed] = next.splice(idx, 1);
    next.splice(target, 0, removed);
    setGallery(next);
  };

  const setAsCover = (idx) => {
    if (idx === 0) return;
    const next = [...gallery];
    const [chosen] = next.splice(idx, 1);
    next.unshift(chosen);
    setGallery(next);
  };

  const handleLocalFilePreview = (e) => {
    const files = Array.from(e.target.files || []);
    const added = files.map((file, i) => ({
      id: `local-${Date.now()}-${i}`,
      url: URL.createObjectURL(file),
      alt: file.name,
    }));
    setGallery((prev) => [...prev, ...added]);
  };

  const onSubmit = (data) => {
    addToast({
      title: existing ? 'Listing Updated (Preview)' : `Listing Saved as ${data.listingStatus.toUpperCase()}`,
      description: `${data.title} — Cloudinary & MongoDB persistence connects in Phase 4.`,
      variant: 'success',
    });
    navigate('/console/properties');
  };

  return (
    <>
      <SEOHead title={existing ? 'Edit Property' : 'New Property'} noIndex />
      <div className="max-w-4xl space-y-6">
        <div>
          <p className="eyebrow-light">Listing Editor</p>
          <h1 className="mt-1 font-display text-h2 font-medium text-navy-900">
            {existing ? 'Edit Property Listing' : 'Create Property Listing'}
          </h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
          <div className="rounded-sm border border-ivory-200 bg-white p-6 space-y-5">
            <h2 className="font-display text-h4 font-medium text-navy-900">Core Details</h2>
            <Input
              label="Listing Title"
              required
              error={errors.title?.message}
              {...register('title')}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Select
                label="Segment"
                options={[
                  { value: 'residential', label: 'Residential' },
                  { value: 'commercial', label: 'Commercial' },
                ]}
                {...register('segment')}
              />
              <Select
                label="Transaction"
                options={[
                  { value: 'buy', label: 'Sale / Buy' },
                  { value: 'rent', label: 'Residential Rent' },
                  { value: 'lease', label: 'Commercial Lease' },
                ]}
                {...register('transactionType')}
              />
              <Select
                label="Property Type"
                options={[
                  { value: 'apartment', label: 'Apartment / Flat' },
                  { value: 'villa', label: 'Villa' },
                  { value: 'independent_house', label: 'Independent House' },
                  { value: 'residential_plot', label: 'Residential Plot' },
                  { value: 'new_project', label: 'New Project' },
                  { value: 'office', label: 'Commercial Office' },
                  { value: 'showroom', label: 'Showroom / Shop' },
                  { value: 'commercial_plot', label: 'Commercial Plot' },
                ]}
                {...register('propertyType')}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Select
                label="Ahmedabad Locality"
                options={AHMEDABAD_LOCALITIES.map((l) => ({ value: l.name, label: l.name }))}
                {...register('locality')}
              />
              <Input
                label="Precinct / Full Address"
                required
                error={errors.address?.message}
                {...register('address')}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Input
                label="Asking Price / Monthly Rent (₹)"
                type="number"
                required
                error={errors.price?.message}
                {...register('price')}
              />
              <Input
                label="Carpet Area"
                type="number"
                required
                error={errors.carpetArea?.message}
                {...register('carpetArea')}
              />
              <Select
                label="Area Unit"
                options={[
                  { value: 'sqft', label: 'sq. ft.' },
                  { value: 'sqyd', label: 'sq. yd.' },
                ]}
                {...register('areaUnit')}
              />
              <Input label="Built-Up Area" type="number" {...register('builtUpArea')} />
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Input label="Bedrooms" type="number" {...register('bedrooms')} />
              <Input label="Bathrooms" type="number" {...register('bathrooms')} />
              <Select
                label="Furnishing"
                options={[
                  { value: 'unfurnished', label: 'Unfurnished' },
                  { value: 'semi_furnished', label: 'Semi-Furnished' },
                  { value: 'fully_furnished', label: 'Fully Furnished' },
                ]}
                {...register('furnishing')}
              />
              <Select
                label="Possession"
                options={[
                  { value: 'ready_to_move', label: 'Ready to Move' },
                  { value: 'under_construction', label: 'Under Construction' },
                  { value: 'resale', label: 'Resale' },
                ]}
                {...register('possessionStatus')}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="RERA Registration Number (Optional)"
                helperText="Enter only verified official Gujarat RERA registration numbers."
                {...register('reraNumber')}
              />
              <Select
                label="Workflow Status"
                options={[
                  { value: 'draft', label: 'Draft (Internal Only)' },
                  { value: 'published', label: 'Published (Live)' },
                  { value: 'archived', label: 'Archived' },
                ]}
                {...register('listingStatus')}
              />
            </div>

            <Textarea
              label="Editorial Description"
              required
              rows={4}
              error={errors.description?.message}
              {...register('description')}
            />
          </div>

          {/* Media Manager */}
          <div className="rounded-sm border border-ivory-200 bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-h4 font-medium text-navy-900">
                  Photography &amp; Order
                </h2>
                <p className="text-xs text-charcoal-600">
                  Select cover image and arrange gallery sequence (first image serves as cover).
                </p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-navy-900/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy-900 hover:border-navy-900">
                <Upload className="h-3.5 w-3.5" />
                Add Images
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handleLocalFilePreview}
                  className="hidden"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {gallery.map((img, idx) => (
                <div
                  key={img.id}
                  className="overflow-hidden rounded-sm border border-ivory-200 bg-ivory-50"
                >
                  <div className="relative aspect-[4/3]">
                    <img src={img.url} alt={img.alt} className="h-full w-full object-cover" />
                    {idx === 0 && (
                      <span className="absolute left-2 top-2">
                        <Badge variant="navy">Cover Photo</Badge>
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between p-2.5 text-xs">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveImage(idx, -1)}
                        disabled={idx === 0}
                        aria-label="Move earlier"
                        className="rounded p-1 hover:bg-white disabled:opacity-30"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveImage(idx, 1)}
                        disabled={idx === gallery.length - 1}
                        aria-label="Move later"
                        className="rounded p-1 hover:bg-white disabled:opacity-30"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      {idx !== 0 && (
                        <button
                          type="button"
                          onClick={() => setAsCover(idx)}
                          className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-semibold text-gold-700 hover:bg-white"
                        >
                          <Star className="h-3 w-3" /> Cover
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setGallery((g) => g.filter((_, i) => i !== idx))}
                        aria-label="Remove image"
                        className="rounded p-1 text-charcoal-600 hover:bg-white hover:text-navy-900"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button type="submit" variant="primary">
              Save Listing
            </Button>
            <Button variant="secondary" onClick={() => navigate('/console/properties')}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}
