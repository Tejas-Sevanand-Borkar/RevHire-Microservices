import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JobSeekerProfile } from '../models/job-seeker-profile.model';

@Injectable({
  providedIn: 'root'
})
export class JobSeekerProfileService {
  private readonly API_URL = 'http://localhost:8080/api/profile';

  constructor(private http: HttpClient) {}

  getProfileByUserId(userId: number): Observable<JobSeekerProfile> {
    return this.http.get<JobSeekerProfile>(`${this.API_URL}/seeker`);
  }

  createProfile(profile: JobSeekerProfile): Observable<JobSeekerProfile> {
    return this.http.post<JobSeekerProfile>(`${this.API_URL}/seeker`, profile);
  }

  updateProfile(id: number, profile: Partial<JobSeekerProfile>): Observable<JobSeekerProfile> {
    return this.http.put<JobSeekerProfile>(`${this.API_URL}/seeker`, profile);
  }

  deleteProfile(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

  uploadResume(file: File): Observable<{ resumePath: string; fileName: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ resumePath: string; fileName: string }>(`${this.API_URL}/seeker/resume`, formData);
  }

  uploadProfilePicture(file: File): Observable<{ profilePicture: string }> {
    const formData = new FormData();
    formData.append('profilePicture', file);
    return this.http.post<{ profilePicture: string }>(`${this.API_URL}/seeker/profile-picture`, formData);
  }

  deleteResume(): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/seeker/resume`);
  }

  deleteProfilePicture(): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/seeker/profile-picture`);
  }

  // Saved jobs methods
  getSavedJobs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/seeker/saved-jobs`);
  }

  saveJob(jobId: number, job: any): Observable<any> {
    return this.http.post(`${this.API_URL}/seeker/saved-jobs/${jobId}`, {
      jobTitle: job.title,
      companyName: job.companyName || job.company,
      jobLocation: job.location,
      jobType: job.jobType
    });
  }

  unsaveJob(jobId: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/seeker/saved-jobs/${jobId}`);
  }
}
