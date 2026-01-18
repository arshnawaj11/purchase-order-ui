import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { PurchaseOrderService, PurchaseOrder } from './purchase-order.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, HttpClientModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('Purchase Order UI');

  purchaseOrders: PurchaseOrder[] = [];
  newPO: Partial<PurchaseOrder> = {};

  constructor(private poService: PurchaseOrderService) {
    this.loadPOs();
  }

  loadPOs() {
    this.poService.getAll().subscribe(data => {
      this.purchaseOrders = data;
    });
  }

  addPO() {
    if (!this.newPO.poNumber || !this.newPO.supplierName) return;

    const po: PurchaseOrder = {
      id: 0,
      poNumber: this.newPO.poNumber!,
      description: this.newPO.description || '',
      supplierName: this.newPO.supplierName!,
      orderDate: this.newPO.orderDate || new Date().toISOString(),
      totalAmount: this.newPO.totalAmount || 0,
      status: this.newPO.status || 'Draft'
    };

    this.poService.create(po).subscribe(() => {
      this.newPO = {};
      this.loadPOs();
    });
  }

  deletePO(id: number) {
    this.poService.delete(id).subscribe(() => {
      this.loadPOs();
    });
  }
}
