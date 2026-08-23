export declare function validateEnum<T>(field: string, value: T, allowed: readonly T[]): void;
export interface RangeOptions {
    min?: number;
    max?: number;
    exclusiveMin?: number;
    exclusiveMax?: number;
    multipleOf?: number;
}
export declare function validateRange(field: string, value: number, opts: RangeOptions): void;
export interface LengthOptions {
    min?: number;
    max?: number;
}
export declare function validateLength(field: string, value: string, opts: LengthOptions): void;
export declare function validateItems<T>(field: string, value: readonly T[], opts: LengthOptions): void;
export declare function validatePattern(field: string, value: string, pattern: string): void;
export declare function validateDate(field: string, value: string | Date): void;
