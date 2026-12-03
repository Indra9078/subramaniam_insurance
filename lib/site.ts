/** Contact details used across the site (supplied by the client). */
export const site = {
  name: "A. Subramaniam",
  phoneDisplay: "+91 97879 20117",
  phoneHref: "tel:+919787920117",
  whatsappHref: "https://wa.me/919787920117",
  email: "subramaniam9757@gmail.com",
  mapsHref:
    "https://www.google.com/maps/place/Subramaniam+Insurance/@11.2127189,77.1794891,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba8fd30f3d24751:0x15ca0a03c32b00af!8m2!3d11.2127136!4d77.182064",
  mapsEmbed: "https://www.google.com/maps?q=11.2127136,77.182064&z=17&output=embed",
} as const;

/** Official insurer names. Logos only with written permission. */
export const insurers = [
  "LIC",
  "Tata AIA Life Insurance",
  "Star Health Insurance",
  "HDFC Life Insurance",
  "IFFCO-Tokio General Insurance",
  "United India Insurance",
] as const;
