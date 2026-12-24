/** Coordinates and dimensions are expressed in the diagram's coordinate space. */
export interface DiagramPoint {
  x: number;
  y: number;
}

export interface DiagramSize {
  width: number;
  height: number;
}

/** Attachment locations on the rectangular bounds of a rendered symbol. */
export type EquipmentPort = 'north' | 'east' | 'south' | 'west' | 'center';
