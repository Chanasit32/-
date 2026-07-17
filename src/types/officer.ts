export interface Officer {
  id: string;
  /** รุ่น เช่น 1, 2, 3 */
  generation: number;
  /** ยศ เช่น พ.ต.อ., ร.ต.อ., ด.ต. */
  prefix: string;
  firstName: string;
  lastName: string;
  /** ตำแหน่ง เช่น ผู้กำกับการ, สารวัตร, รองสารวัตร */
  position: string;
  /** สถานีตำรวจ */
  station: string;
  /** กองบัญชาการ / กองบังคับการ */
  command: string;
  /** จังหวัด */
  province: string;
  phone: string;
  lineId?: string;
  email?: string;
  badgeNumber?: string;
  education?: string;
  status: "active" | "retired" | "transferred";
  notes?: string;
  /** URL รูปภาพ — ถ้าไม่มีจะแสดง initials avatar */
  avatar?: string;
}

export type FilterState = {
  search: string;
  generation: string;
  station: string;
  command: string;
  status: string;
};
