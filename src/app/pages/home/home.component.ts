import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EquipmentCardComponent } from '../../../app/shared/components/equipment-card/equipment-card.component';
import { EquipmentService } from '../../../app/core/services/equipment.service';
import { EquipmentItem } from '../../../app/core/models/equipment.model';

@Component({
  standalone: true,
  selector: 'le-home',
  imports: [CommonModule, FormsModule, RouterLink, EquipmentCardComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  keyword = '';
  dateISO = '';
  featured: EquipmentItem[] = [];

  private equip = inject(EquipmentService);

  ngOnInit() {
    // โหลดรายการแนะนำ (mock จาก API ภายหลัง)
    this.equip.list().subscribe(items => {
      this.featured = items.slice(0, 3);
    });
  }

  search() {
    // นำทางไปหน้า /availability พร้อม query params
    const qs = new URLSearchParams({ dateISO: this.dateISO, keyword: this.keyword }).toString();
    window.location.href = `/availability?${qs}`;
  }
}