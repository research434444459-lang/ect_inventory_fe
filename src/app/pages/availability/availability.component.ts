import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { EquipmentService } from '../../../app/core/services/equipment.service';
import { EquipmentItem } from '../../../app/core/models/equipment.model';
import { EquipmentCardComponent } from '../../../app/shared/components/equipment-card/equipment-card.component';

@Component({
  standalone: true,
  imports: [CommonModule, EquipmentCardComponent],
  templateUrl: './availability.component.html'
})
export class AvailabilityComponent {
  items: EquipmentItem[] = [];
  dateISO = '';
  keyword = '';

  private route = inject(ActivatedRoute);
  private equip = inject(EquipmentService);

  ngOnInit() {
    this.route.queryParamMap.subscribe(q => {
      this.dateISO = q.get('dateISO') || '';
      this.keyword = q.get('keyword') || '';
      this.equip.availability({ dateISO: this.dateISO, keyword: this.keyword }).subscribe(res => this.items = res);
    });
  }
}