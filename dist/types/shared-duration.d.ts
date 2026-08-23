/**
 * Duration
 */
export interface Duration {
    /**
     * Unit of time.
     */
    interval: DurationInterval;
    /**
     * Amount of time.
     */
    frequency: number;
}
export type DurationInterval = "day" | "week" | "month" | "year";
