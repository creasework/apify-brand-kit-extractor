# Brand Logo, Color Palette & Font Extractor

Enrich any list of **company domains or B2B emails** (`stripe.com`, `ceo@linear.app`) with structured brand assets in seconds — ideal for CRM enrichment (HubSpot, Salesforce, Clay), SaaS onboarding auto-theming, and competitive research.

## What it extracts per domain
- **Logos & icons:** High-resolution SVG/PNG logos, Apple touch icons & favicons
- **CSS Color Palette:** Primary, accent & surface hex colors parsed from live rendered CSS
- **Typography:** Active Google Fonts & CSS font families
- **Social Links & Metadata:** LinkedIn, X/Twitter, GitHub, YouTube, company title & description

## Example Input
```json
{
  "domains": ["stripe.com", "linear.app", "vercel.com"]
}
```

## Example Output
```json
{
  "domain": "stripe.com",
  "name": "Stripe",
  "logo": "https://...",
  "colors": ["#635bff", "#0a2540", "#ffffff"],
  "fonts": ["sohne-var", "Inter"],
  "socials": { "twitter": "https://twitter.com/stripe" }
}
```

Powered by [Shotmint Brand API](https://shotmint.creasework.com/brand-api).

## Trademarks & Responsible Use

- This Actor extracts publicly accessible technical metadata (HTML/Open Graph tags, CSS color values, font families, and public links) on demand for domains supplied by the user. When a business email is supplied, only the domain portion is analyzed; email addresses are never stored.
- All company names, logos, and trademarks belong exclusively to their respective owners. This Actor does not grant any license to third-party trademarks.
- Users are solely responsible for ensuring their downstream use of extracted assets complies with applicable trademark, copyright, privacy laws, and third-party terms of service.
