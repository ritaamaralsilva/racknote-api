export interface Module {
  id: string;
  name: string;
  brand: string;
  panelWidthHp: number;
  panelHeightU: number;
  imagePath: string | null;
  description: string | null;
  depthMm: number | null;
  functions: string[];
  powerPlus12vMa: number | null;
  powerMinus12vMa: number | null;
  powerPlus5vMa: number | null;
  createdAt: string;
}

export interface CreateModuleReviewRequest {
  brand: string;
  name: string;
}

export interface ModuleReviewRequest extends CreateModuleReviewRequest {
  id: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
}
