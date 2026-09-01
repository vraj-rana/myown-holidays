export function formatVisaLabel(country: string, rawVisaType?: string): string {
  const normCountry = country.trim();
  
  // Special case for Europe / Schengen Hub
  if (normCountry.toLowerCase() === "europe" || normCountry.toLowerCase() === "schengen") {
    return "Schengen Visa";
  }

  // If rawVisaType is not provided, default to Tourist Visa
  if (!rawVisaType) {
    return `${normCountry} Tourist Visa`;
  }

  // Remove parentheses like (V-1 / W-1), (Type C), (C-3-9), (B1/B2), etc.
  let cleaned = rawVisaType.replace(/\s*\([^)]*\)/g, "").trim();

  // If cleaned is empty, default
  if (!cleaned) {
    return `${normCountry} Tourist Visa`;
  }

  // Handle specific known patterns
  if (cleaned.toLowerCase().includes("b1/b2")) {
    cleaned = "Tourist Visa";
  }

  // Ensure it includes "Visa" if not already present
  if (!cleaned.toLowerCase().includes("visa")) {
    cleaned = `${cleaned} Visa`;
  }

  // If cleaned already starts with the country name, don't duplicate
  if (cleaned.toLowerCase().startsWith(normCountry.toLowerCase())) {
    return cleaned;
  }

  return `${normCountry} ${cleaned}`;
}

export function getWhatsAppUrl(country: string, visaType?: string): string {
  const label = formatVisaLabel(country, visaType);
  const message = `Hi! I'd like to start my ${label} application. Please share the next steps and required documents.`;
  return `https://wa.me/919924918000?text=${encodeURIComponent(message)}`;
}

export function openWhatsAppChat(country: string, visaType?: string): void {
  const url = getWhatsAppUrl(country, visaType);
  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}
