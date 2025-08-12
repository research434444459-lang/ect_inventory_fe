import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { EquipmentService } from '../../../app/core/services/equipment.service';
import { EquipmentItem } from '../../../app/core/models/equipment.model';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './equipment-detail.component.html'
})
export class EquipmentDetailComponent {
  private route = inject(ActivatedRoute);
  private equip = inject(EquipmentService);
  item?: EquipmentItem;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.equip.getOne(id).subscribe(i => this.item = i);
  }
}