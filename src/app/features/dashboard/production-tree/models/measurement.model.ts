/** A numeric value with an explicit engineering unit. */
export interface Measurement {
  value: number;
  unit: string;
}

/** A live or simulated measurement shown beside an equipment item. */
export interface InstrumentReading extends Measurement {
  /** Timestamp in ISO 8601 format when the value was observed. */
  observedAt?: string;
  quality?: 'good' | 'stale' | 'uncertain' | 'bad';
}
