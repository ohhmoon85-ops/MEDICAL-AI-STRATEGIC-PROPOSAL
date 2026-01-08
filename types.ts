
export interface SlideData {
  id: string;
  title: string;
  coreMessage: string;
  visualizationDescription: string;
  simulationElements?: string[];
  audiencePoints: {
    clinician: string;
    management: string;
    remote: string;
  };
}
