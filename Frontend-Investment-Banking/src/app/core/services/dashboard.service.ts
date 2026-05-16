import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  
  constructor(private http: HttpClient) {}
  
  getDashboardStats(): Observable<any> {
    return this.http.get(`${environment.apiUrl}/dashboard/stats`);
  }
  
  getPipelineSummary(): Observable<any> {
    return this.http.get(`${environment.apiUrl}/dashboard/pipeline-summary`);
  }
  
  getRecentActivities(): Observable<any> {
    return this.http.get(`${environment.apiUrl}/dashboard/recent-activities`);
  }
}