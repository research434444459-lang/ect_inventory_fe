import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EquipmentItem } from '../../../core/models/equipment.model';

@Component({
  selector: 'le-equipment-card',
  standalone: true,
  imports: [NgIf, RouterLink],
  templateUrl: './equipment-card.component.html'
})
export class EquipmentCardComponent {
  @Input() item!: EquipmentItem;
  @Input() showStock = true;

  // ✅ คำนวณจำนวน "พร้อมใช้งาน" ที่นี่ (ห้ามใช้ => ใน template)
  availableCount(item?: EquipmentItem): number {
    if (!item?.units?.length) return 0;
    return item.units.filter(u => u.status === 'พร้อมใช้งาน').length;
    // ถ้าจะ optimize เพิ่ม: precompute ที่ parent แล้วส่งเข้ามาก็ได้
  }
}
