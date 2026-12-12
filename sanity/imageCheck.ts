import type {ImageRule} from 'sanity'

// Sanity serves every image resized and as AVIF or WebP, so visitors never download the original.
// Very large originals still slow the Studio and fill the media library, so editors get a warning
// (not a block) before they publish. 3200 px is twice the widest size the site shows.
const MAX_MB = 2
const MAX_SIDE = 3200

export const largeImageWarning = (rule: ImageRule) =>
  rule
    .custom(async (value, context) => {
      const ref = value?.asset?._ref
      if (!ref) return true
      const asset = await context
        .getClient({apiVersion: '2026-12-01'})
        .fetch<{size?: number; width?: number; height?: number} | null>(
          `*[_id == $ref][0]{size, "width": metadata.dimensions.width, "height": metadata.dimensions.height}`,
          {ref},
        )
      if (!asset) return true
      const problems = []
      if ((asset.size ?? 0) > MAX_MB * 1024 * 1024) problems.push(`${((asset.size ?? 0) / 1024 / 1024).toFixed(1)} MB`)
      if (Math.max(asset.width ?? 0, asset.height ?? 0) > MAX_SIDE) problems.push(`${asset.width} × ${asset.height} px`)
      if (!problems.length) return true
      return `Large image (${problems.join(', ')}). Visitors still get a small AVIF or WebP copy, but please resize to ${MAX_SIDE} px or less and keep it under ${MAX_MB} MB before uploading.`
    })
    .warning()
