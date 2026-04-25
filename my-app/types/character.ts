export interface CharacterProfile {
  id: number;
  name: string;
  elementId: number;
  element: string;
  role: string;
  preferredWeights: Record<string, number>;
  portraitUri?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ElementDefinition {
  id: number;
  name: string;
  icon: string;
  color: string;
}
