export type TaxCategory =
  | "digital-goods"
  | "ebooks"
  | "implementation-services"
  | "professional-services"
  | "saas"
  | "software-programming-services"
  | "standard"
  | "training-services"
  | "website-hosting"
  | (string & {});

export type TaxMode = "account_setting" | "external" | "internal" | "location" | (string & {});
