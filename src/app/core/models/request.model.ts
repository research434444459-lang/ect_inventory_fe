export interface BorrowRequest {
  timestamp: string;
  agreePolicy: string;
  grade: string; // ชั้นปีการศึกษา
  receiveDate: string; // วันที่เข้ารับอุปกรณ์ (จากฟอร์ม)
  receiveTime: string; // เวลาเข้ารับอุปกรณ์
  status: string; // สถานะ
  remark?: string; // หมายเหตุ
  fullname: string;
  studentId: string;
  phone: string;
  members?: string; // สมาชิกภายในกลุ่ม (ขึ้นบรรทัดใหม่ด้วย \n)
  subject?: string; // รายวิชา
  subjectOther?: string;
  teacher?: string;
  // ช่อง "อุปกรณ์สำหรับงานผลิตสื่อชิ้นที่ X" จะ map เป็น array
  items: string[];
  attachFormUrl?: string;
  attachStudentCardUrl?: string;
}