import { MapPin, ExternalLink } from 'lucide-react';

export default function PropertyMap({
  locality,
  city = 'Ahmedabad',
  coordinates,
  titleLabel,
  badgeText = 'Approximate precinct',
  mapQueryOverride,
}) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const query =
    mapQueryOverride ||
    (coordinates?.lat && coordinates?.lng
      ? `${coordinates.lat},${coordinates.lng}`
      : `${locality}, ${city}, Gujarat, India`);

  const embedSrc = apiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
        apiKey
      )}&q=${encodeURIComponent(query)}&zoom=15`
    : `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  const externalMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    query
  )}`;

  return (
    <div className="overflow-hidden rounded-sm border border-ivory-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ivory-200 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 shrink-0 text-gold-700" strokeWidth={1.6} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-900">
            {titleLabel || `${locality}, ${city}`}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-charcoal-500">{badgeText}</span>
          <a
            href={externalMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-700 hover:text-navy-900"
          >
            Open Map
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      <iframe
        title={`Google Map — ${titleLabel || `${locality}, ${city}`}`}
        width="100%"
        height="320"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={embedSrc}
        className="block w-full border-0"
      />
    </div>
  );
}
