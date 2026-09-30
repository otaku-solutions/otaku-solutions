import {
  parsePhoneNumberFromString,
  AsYouType,
  type CountryCode,
} from "libphonenumber-js";

export interface PhoneValidationResult {
  isValid: boolean;
  formatted: string; // Display format: (555) 123-4567
  e164: string; // API format: +15551234567
  national: string; // National format: 555-123-4567
  error?: string;
}

/**
 * Format phone number as user types
 * Returns formatted string for display
 */
export function formatPhoneAsYouType(
  value: string,
  countryCode: CountryCode = "US"
): string {
  const formatter = new AsYouType(countryCode);
  return formatter.input(value);
}

/**
 * Validate a complete phone number
 * Returns validation result with multiple formats
 */
export function validatePhoneNumber(
  value: string,
  countryCode: CountryCode = "US"
): PhoneValidationResult {
  const digits = getDigitsOnly(value);

  // Empty check
  if (!digits) {
    return {
      isValid: false,
      formatted: "",
      e164: "",
      national: "",
      error: "Please enter a phone number",
    };
  }

  try {
    const parsed = parsePhoneNumberFromString(value, countryCode);

    if (!parsed) {
      return {
        isValid: false,
        formatted: value,
        e164: "",
        national: "",
        error: "Invalid phone number format",
      };
    }

    if (!parsed.isValid()) {
      // Provide more specific error messages
      if (digits.length < 10) {
        return {
          isValid: false,
          formatted: value,
          e164: "",
          national: "",
          error: "Phone number is too short",
        };
      }
      if (digits.length > 15) {
        return {
          isValid: false,
          formatted: value,
          e164: "",
          national: "",
          error: "Phone number is too long",
        };
      }
      return {
        isValid: false,
        formatted: value,
        e164: "",
        national: "",
        error: "Invalid phone number",
      };
    }

    return {
      isValid: true,
      formatted: parsed.formatNational(),
      e164: parsed.format("E.164"),
      national: parsed.formatNational(),
    };
  } catch {
    return {
      isValid: false,
      formatted: value,
      e164: "",
      national: "",
      error: "Invalid phone number format",
    };
  }
}

/**
 * Extract only digits from a string
 */
export function getDigitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

/**
 * Country data for the selector
 */
export interface Country {
  code: CountryCode;
  name: string;
  dialCode: string;
  flag: string;
}

export const COUNTRIES: Country[] = [
  { code: "US", name: "United States", dialCode: "+1", flag: "🇺🇸" },
  { code: "CA", name: "Canada", dialCode: "+1", flag: "🇨🇦" },
  { code: "GB", name: "United Kingdom", dialCode: "+44", flag: "🇬🇧" },
  { code: "AU", name: "Australia", dialCode: "+61", flag: "🇦🇺" },
  { code: "DE", name: "Germany", dialCode: "+49", flag: "🇩🇪" },
  { code: "FR", name: "France", dialCode: "+33", flag: "🇫🇷" },
  { code: "IT", name: "Italy", dialCode: "+39", flag: "🇮🇹" },
  { code: "ES", name: "Spain", dialCode: "+34", flag: "🇪🇸" },
  { code: "MX", name: "Mexico", dialCode: "+52", flag: "🇲🇽" },
  { code: "BR", name: "Brazil", dialCode: "+55", flag: "🇧🇷" },
  { code: "IN", name: "India", dialCode: "+91", flag: "🇮🇳" },
  { code: "JP", name: "Japan", dialCode: "+81", flag: "🇯🇵" },
  { code: "KR", name: "South Korea", dialCode: "+82", flag: "🇰🇷" },
  { code: "CN", name: "China", dialCode: "+86", flag: "🇨🇳" },
  { code: "NL", name: "Netherlands", dialCode: "+31", flag: "🇳🇱" },
  { code: "SE", name: "Sweden", dialCode: "+46", flag: "🇸🇪" },
  { code: "NO", name: "Norway", dialCode: "+47", flag: "🇳🇴" },
  { code: "DK", name: "Denmark", dialCode: "+45", flag: "🇩🇰" },
  { code: "FI", name: "Finland", dialCode: "+358", flag: "🇫🇮" },
  { code: "IE", name: "Ireland", dialCode: "+353", flag: "🇮🇪" },
  { code: "NZ", name: "New Zealand", dialCode: "+64", flag: "🇳🇿" },
  { code: "SG", name: "Singapore", dialCode: "+65", flag: "🇸🇬" },
  { code: "HK", name: "Hong Kong", dialCode: "+852", flag: "🇭🇰" },
  { code: "IL", name: "Israel", dialCode: "+972", flag: "🇮🇱" },
  { code: "AE", name: "United Arab Emirates", dialCode: "+971", flag: "🇦🇪" },
];

/**
 * Get country by code
 */
export function getCountryByCode(code: CountryCode): Country | undefined {
  return COUNTRIES.find((c) => c.code === code);
}
