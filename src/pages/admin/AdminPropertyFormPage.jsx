import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link2, Upload, Star, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import SEOHead from '@/components/common/SEOHead';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { propertyFormSchema } from '@/validators/propertySchemas';
import { AHMEDABAD_LOCALITIES } from '@/data/sampleLocalities';
import {
  fetchAdminPropertyById,
  createProperty,
  updateProperty,
  uploadOrLinkPropertyImages,
  deletePropertyImage,
} from '@/services/propertyService';
import { formatIndianPrice } from '@/utils/formatCurrency';
import { resolveMediaUrl } from '@/utils/resolveMediaUrl';
import { useToast } from '@/context/ToastContext';

export default function AdminPropertyFormPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [loadingInitial, setLoadingInitial] = useState(isEditing);
  const [imageMode, setImageMode] = useState('link'); // 'link' | 'upload'
  const [linkInput, setLinkInput] = useState('');
  const [linkAltInput, setLinkAltInput] = useState('');
  const [linkError, setLinkError] = useState('');

  // Unified gallery items:
  // saved: { _id, url, altText, sourceType, isCover, kind: 'saved' }
  // pendingLink: { tempId, url, altText, kind: 'link' }
  // pendingFile: { tempId, url (objectURL), file, altText, kind: 'file' }
  const [gallery, setGallery] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(propertyFormSchema),
    defaultValues: {
      segment: 'residential',
      transactionType: 'buy',
      propertyType: 'apartment',
      locality: 'Bodakdev',
      areaUnit: 'sqft',
      furnishing: 'semi_furnished',
      possessionStatus: 'ready_to_move',
      listingStatus: 'published',
      price: '',
      carpetArea: '',
      bedrooms: 3,
      bathrooms: 3,
    },
  });

  const watchedPrice = watch('price');
  const watchedTransaction = watch('transactionType');

  useEffect(() => {
    if (!isEditing) return;
    let active = true;
    async function load() {
      try {
        const prop = await fetchAdminPropertyById(id);
        if (!active || !prop) return;
        reset({
          title: prop.title,
          segment: prop.segment,
          propertyType: prop.propertyType,
          transactionType: prop.transactionType,
          locality: prop.locality,
          address: prop.address,
          price: prop.transactionType === 'buy' ? prop.price : prop.rent,
          carpetArea: prop.carpetArea,
          builtUpArea: prop.builtUpArea || 0,
          areaUnit: prop.areaUnit || 'sqft',
          bedrooms: prop.bedrooms || 0,
          bathrooms: prop.bathrooms || 0,
          furnishing: prop.furnishing || 'unfurnished',
          possessionStatus: prop.possessionStatus || 'ready_to_move',
          listingStatus: prop.listingStatus || 'published',
          description: prop.description,
          reraNumber: prop.reraNumber || '',
        });
        setGallery(
          (prop.images || []).map((img) => ({
            _id: img._id,
            url: img.url,
            altText: img.altText || prop.title,
            sourceType: img.sourceType,
            isCover: String(prop.coverImage?._id || prop.coverImage) === String(img._id),
            kind: 'saved',
          }))
        );
      } catch (err) {
        addToast({
          title: 'Failed to load property',
          description: err.response?.data?.message || 'Property unavailable.',
          variant: 'error',
        });
      } finally {
        if (active) setLoadingInitial(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [id, isEditing, reset, addToast]);

  const handleAddImageLink = () => {
    setLinkError('');
    const trimmed = linkInput.trim();
    if (!trimmed) {
      setLinkError('Please paste an image URL.');
      return;
    }
    let parsed;
    try {
      parsed = new URL(trimmed);
    } catch {
      setLinkError('Enter a valid URL starting with https:// or http://');
      return;
    }
    if (!['https:', 'http:'].includes(parsed.protocol)) {
      setLinkError('Only http:// or https:// image links are allowed.');
      return;
    }

    setGallery((prev) => [
      ...prev,
      {
        tempId: `link-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        url: parsed.toString(),
        altText: linkAltInput.trim(),
        sourceType: 'link',
        kind: 'link',
      },
    ]);
    setLinkInput('');
    setLinkAltInput('');
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files || []);
    const valid = files.filter((f) => {
      const type = String(f.type || '').toLowerCase();
      const name = String(f.name || '').toLowerCase();
      if (type === 'image/svg+xml' || name.endsWith('.svg')) return false;
      return type.startsWith('image/') || /\.(jpg|jpeg|png|webp|avif|gif|bmp|tif|tiff|heic|heif)$/i.test(name);
    });
    if (valid.length !== files.length) {
      addToast({
        title: 'Unsupported file skipped',
        description: 'Only raster picture files (JPG, PNG, WebP, AVIF, HEIC, BMP, TIFF, GIF) are accepted.',
        variant: 'error',
      });
    }
    const nextItems = valid.map((file) => ({
      tempId: `file-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      url: URL.createObjectURL(file),
      file,
      altText: file.name,
      sourceType: 'upload',
      kind: 'file',
    }));
    setGallery((prev) => [...prev, ...nextItems]);
    e.target.value = '';
  };

  const handleRemoveImage = async (item, index) => {
    if (item.kind === 'saved' && isEditing) {
      try {
        await deletePropertyImage(id, item._id);
        addToast({ title: 'Image removed' });
      } catch (err) {
        addToast({
          title: 'Failed to remove image',
          description: err.response?.data?.message || 'Try again.',
          variant: 'error',
        });
        return;
      }
    }
    setGallery((prev) => prev.filter((_, i) => i !== index));
  };

  const moveImage = (index, delta) => {
    const target = index + delta;
    if (target < 0 || target >= gallery.length) return;
    setGallery((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const setAsCover = (index) => {
    if (index === 0) return;
    setGallery((prev) => {
      const next = [...prev];
      const [chosen] = next.splice(index, 1);
      next.unshift(chosen);
      return next;
    });
  };

  const onSubmit = async (values) => {
    try {
      const isRentOrLease = values.transactionType === 'rent' || values.transactionType === 'lease';
      const payload = {
        title: values.title,
        segment: values.segment,
        propertyType: values.propertyType,
        transactionType: values.transactionType,
        locality: values.locality,
        address: values.address,
        price: isRentOrLease ? 0 : Number(values.price || 0),
        rent: isRentOrLease ? Number(values.price || 0) : 0,
        carpetArea: Number(values.carpetArea),
        builtUpArea: Number(values.builtUpArea || 0),
        areaUnit: values.areaUnit,
        bedrooms: Number(values.bedrooms || 0),
        bathrooms: Number(values.bathrooms || 0),
        furnishing: values.furnishing,
        possessionStatus: values.possessionStatus,
        listingStatus: values.listingStatus,
        description: values.description,
        reraNumber: values.reraNumber || null,
      };

      const pendingLinks = gallery
        .filter((g) => g.kind === 'link')
        .map((g) => ({ url: g.url, altText: g.altText || values.title }));
      const pendingFiles = gallery.filter((g) => g.kind === 'file').map((g) => g.file);

      let savedProperty;
      if (isEditing) {
        savedProperty = await updateProperty(id, payload);
      } else {
        savedProperty = await createProperty({
          ...payload,
          imageLinks: pendingLinks,
        });
      }

      const savedIdsOrder = gallery.filter((g) => g.kind === 'saved').map((g) => g._id);
      const firstSavedCover = gallery[0]?.kind === 'saved' ? gallery[0]._id : undefined;

      if (
        (isEditing && (pendingLinks.length > 0 || savedIdsOrder.length > 0)) ||
        pendingFiles.length > 0
      ) {
        await uploadOrLinkPropertyImages(savedProperty._id, {
          files: pendingFiles,
          imageLinks: isEditing ? pendingLinks : [],
          coverImageId: firstSavedCover,
          order: isEditing && pendingFiles.length === 0 && pendingLinks.length === 0 ? savedIdsOrder : undefined,
        });
      }

      addToast({
        title: isEditing ? 'Property Updated' : 'Property Published',
        description: values.title,
        variant: 'success',
      });
      navigate('/admin/properties');
    } catch (err) {
      addToast({
        title: 'Save Failed',
        description: err.response?.data?.message || 'Check all required fields and try again.',
        variant: 'error',
      });
    }
  };

  if (loadingInitial) {
    return (
      <div className="max-w-4xl space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <>
      <SEOHead title={isEditing ? 'Edit Property' : 'Add Property'} noIndex />
      <div className="max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              to="/admin/properties"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-700 hover:text-navy-900"
            >
              &larr; Back to Properties
            </Link>
            <h1 className="mt-2 font-display text-h2 font-medium text-navy-900">
              {isEditing ? 'Edit Property Listing' : 'Add New Property'}
            </h1>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
          {/* Property Details & Pricing */}
          <div className="rounded-sm border border-ivory-200 bg-white p-6 space-y-5">
            <h2 className="font-display text-h4 font-medium text-navy-900">
              Property Details &amp; Pricing
            </h2>

            <Input
              label="Property Title"
              required
              placeholder="e.g. 4 BHK Corner Residence in Bodakdev"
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
                  { value: 'buy', label: 'For Sale (Buy)' },
                  { value: 'rent', label: 'For Rent' },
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
                  { value: 'shop', label: 'Retail Shop' },
                  { value: 'showroom', label: 'Showroom' },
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
                label="Precinct / Address"
                required
                placeholder="e.g. Sindhu Bhavan Road Precinct, Bodakdev"
                error={errors.address?.message}
                {...register('address')}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
              <div className="sm:col-span-2">
                <Input
                  label={
                    watchedTransaction === 'rent' || watchedTransaction === 'lease'
                      ? 'Monthly Rent (₹)'
                      : 'Asking Price (₹)'
                  }
                  type="number"
                  required
                  placeholder="e.g. 25000000"
                  helperText={
                    watchedPrice > 0
                      ? `Formatted preview: ${formatIndianPrice(watchedPrice, {
                          compact: watchedTransaction === 'buy',
                        })}`
                      : 'Enter full amount in Rupees (e.g. 15000000 for ₹ 1.5 Crore)'
                  }
                  error={errors.price?.message}
                  {...register('price')}
                />
              </div>
              <Input
                label="Carpet Area"
                type="number"
                required
                placeholder="e.g. 2400"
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
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Input label="Built-Up Area" type="number" {...register('builtUpArea')} />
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
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Select
                label="Possession Status"
                options={[
                  { value: 'ready_to_move', label: 'Ready to Move' },
                  { value: 'under_construction', label: 'Under Construction' },
                  { value: 'resale', label: 'Resale' },
                ]}
                {...register('possessionStatus')}
              />
              <Input
                label="RERA Registration (Optional)"
                placeholder="Verified RERA ID if applicable"
                {...register('reraNumber')}
              />
              <Select
                label="Listing Visibility"
                options={[
                  { value: 'published', label: 'Published (Live on Website)' },
                  { value: 'draft', label: 'Draft (Hidden)' },
                ]}
                {...register('listingStatus')}
              />
            </div>

            <Textarea
              label="Property Description"
              required
              rows={4}
              placeholder="Describe layout, natural light, floorplate, and neighbourhood context..."
              error={errors.description?.message}
              {...register('description')}
            />
          </div>

          {/* Dual Image Section: Add Link OR Upload JPG Photo */}
          <div className="rounded-sm border border-ivory-200 bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory-200 pb-4">
              <div>
                <h2 className="font-display text-h4 font-medium text-navy-900">
                  Property Images
                </h2>
                <p className="text-xs text-charcoal-600">
                  Add an image URL link or upload HD photos in any picture format from your device.
                </p>
              </div>

              {/* Dual Mode Tabs */}
              <div className="inline-flex flex-wrap rounded-sm border border-ivory-200 bg-ivory-50 p-1">
                <button
                  type="button"
                  onClick={() => setImageMode('link')}
                  className={`inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    imageMode === 'link'
                      ? 'bg-navy-900 text-ivory-50'
                      : 'text-charcoal-700 hover:text-navy-900'
                  }`}
                >
                  <Link2 className="h-3.5 w-3.5" />
                  Add Image Link
                </button>
                <button
                  type="button"
                  onClick={() => setImageMode('upload')}
                  className={`inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    imageMode === 'upload'
                      ? 'bg-navy-900 text-ivory-50'
                      : 'text-charcoal-700 hover:text-navy-900'
                  }`}
                >
                  <Upload className="h-3.5 w-3.5" />
                  Upload HD Photo
                </button>
              </div>
            </div>

            {imageMode === 'link' ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end rounded-sm border border-ivory-200 bg-ivory-50/70 p-4">
                <div className="sm:col-span-6">
                  <Input
                    label="Image URL (https://...)"
                    type="url"
                    placeholder="https://example.com/property-living-room.jpg"
                    value={linkInput}
                    onChange={(e) => setLinkInput(e.target.value)}
                    error={linkError}
                  />
                </div>
                <div className="sm:col-span-4">
                  <Input
                    label="Caption / Alt Text (Optional)"
                    placeholder="e.g. Living Salon"
                    value={linkAltInput}
                    onChange={(e) => setLinkAltInput(e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleAddImageLink}
                    className="w-full"
                  >
                    Add Link
                  </Button>
                </div>
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-sm border border-dashed border-navy-900/35 bg-ivory-50/70 px-6 py-8 text-center transition-colors hover:border-navy-900">
                <Upload className="mb-2 h-6 w-6 text-gold-700" strokeWidth={1.5} />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-900">
                  Select HD Photos (Any Picture Format)
                </span>
                <span className="mt-1 text-xs text-charcoal-600">
                  JPG, PNG, WebP, AVIF, HEIC, BMP, TIFF, GIF · Up to 20 MB per photo
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </label>
            )}

            {/* Gallery Preview Grid */}
            {gallery.length > 0 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {gallery.map((img, idx) => (
                  <div
                    key={img._id || img.tempId}
                    className="overflow-hidden rounded-sm border border-ivory-200 bg-ivory-50"
                  >
                    <div className="relative aspect-[4/3]">
                      <img
                        src={resolveMediaUrl(img.url)}
                        alt={img.altText || 'Property photo'}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute left-2 top-2 flex gap-1">
                        {idx === 0 && <Badge variant="navy">Cover</Badge>}
                        <Badge variant="ivory">
                          {img.sourceType === 'link' ? 'Link' : 'JPG/Upload'}
                        </Badge>
                      </div>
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
                          onClick={() => handleRemoveImage(img, idx)}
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
            )}
          </div>

          <div className="flex items-center gap-3">
            <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting}>
              {isEditing ? 'Update Property' : 'Save & Publish Property'}
            </Button>
            <Button variant="secondary" onClick={() => navigate('/admin/properties')}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}
