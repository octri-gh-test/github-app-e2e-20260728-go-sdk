/**
 * Card metadata
 */
export interface Card {
  /**
   * Type of credit or debit card used to pay.
   */
  type: CardType;
  /**
   * Last four digits of the card used to pay.
   */
  last4: CardLast4;
  /**
   * Month of the expiry date of the card used to pay.
   */
  expiryMonth: CardExpiryMonth;
  /**
   * Year of the expiry date of the card used to pay.
   */
  expiryYear: CardExpiryYear;
  /**
   * The name on the card used to pay.
   */
  cardholderName: CardCardholderName;
}

export type CardCardholderName = string;

export type CardExpiryMonth = number;

export type CardExpiryYear = number;

export type CardLast4 = string;

export type CardType =
  | "american_express"
  | "diners_club"
  | "discover"
  | "jcb"
  | "mada"
  | "maestro"
  | "mastercard"
  | "union_pay"
  | "unknown"
  | "visa"
  | (string & {});
