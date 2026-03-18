import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EmployerProfile {
  id: number;
  userId: number;
  companyName: string;
  description?: string;
  industry?: string;
  companySize?: string;
  website?: string;
  phoneNumber?: string;
  address?: string;
  logoPath?: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CompanyJob {
  id: number;
  title: string;
  location: string;
  salary: string;
  type: string;
  postedDate: string;
  applications: number;
}

@Injectable({
  providedIn: 'root'
})
export class CompanyProfileService {
  private readonly API_URL = 'http://localhost:8080/api/company';

  constructor(private http: HttpClient) {}

  getCurrentEmployerProfile(): Observable<EmployerProfile> {
    return this.http.get<EmployerProfile>(`${this.API_URL}`);
  }

  getEmployerProfile(employerId: number): Observable<EmployerProfile> {
    return this.http.get<EmployerProfile>(`${this.API_URL}/${employerId}`);
  }

  getPublicEmployerProfile(employerId: number): Observable<EmployerProfile> {
    return this.http.get<EmployerProfile>(`${this.API_URL}/public/${employerId}`);
  }

  updateEmployerProfile(profile: Partial<EmployerProfile>): Observable<EmployerProfile> {
    return this.http.put<EmployerProfile>(`${this.API_URL}`, profile);
  }

  getCompanyJobs(employerId: number): Observable<CompanyJob[]> {
    return this.http.get<CompanyJob[]>(`${this.API_URL}/jobs`);
  }

  getDashboard(): Observable<EmployerProfile> {
    return this.http.get<EmployerProfile>(`${this.API_URL}`);
  }
}
