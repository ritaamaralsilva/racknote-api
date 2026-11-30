export interface CaseLayout {
  rackCase: {
    id: string;
    name: string;
    widthHp: number;
  };
  rows: CaseRow[];
}

export interface CaseRow {
  id: string;
  rowIndex: number;
  heightU: number;
}
