export type EquipmentStatus = 'พร้อมใช้งาน' | 'ไม่พร้อมใช้งาน' | 'ใช้งานในภาควิชา';

export interface EquipmentUnit {
  machineNo: string;      // หมายเลขเครื่อง
  serialNumber: string;   // Serial number
  status: EquipmentStatus;
  defects?: string;       // รอยตำหนิ
  note?: string;          // หมายเหตุ
}

export interface EquipmentItem {
  id: string;             // slug/uuid ของชนิดอุปกรณ์
  name: string;           // ชื่อ
  coverUrl?: string;      // รูปภาพ
  details?: string;       // รายละเอียด
  units: EquipmentUnit[]; // แต่ละเครื่อง
}

export interface AvailabilityQuery {
  dateISO: string;        // YYYY-MM-DD
  keyword?: string;
}