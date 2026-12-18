import { z } from 'zod';

export const propertyFormSchema = z.object({
  title: z.string().trim().min(5, 'Property title must be at least 5 characters.').max(140),
  segment: z.enum(['residential', 'commercial']),
  propertyType: z.string().min(1, 'Select a property type.'),
  transactionType: z.enum(['buy', 'rent', 'lease']),
  locality: z.string().min(1, 'Select or enter a locality in Ahmedabad.'),
  address: z.string().trim().min(5, 'Address or sector reference is required.'),
  price: z.coerce.number().min(0, 'Price cannot be negative.'),
  carpetArea: z.coerce.number().positive('Carpet area must be greater than zero.'),
  builtUpArea: z.coerce.number().min(0).optional(),
  areaUnit: z.enum(['sqft', 'sqyd']).default('sqft'),
  bedrooms: z.coerce.number().min(0).optional(),
  bathrooms: z.coerce.number().min(0).optional(),
  furnishing: z.enum(['unfurnished', 'semi_furnished', 'fully_furnished']),
  possessionStatus: z.enum(['ready_to_move', 'under_construction', 'resale']),
  listingStatus: z.enum(['draft', 'published', 'archived']),
  description: z.string().trim().min(20, 'Provide a clear property description.'),
  reraNumber: z.string().trim().optional(),
});
