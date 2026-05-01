import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Team } from './team';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TeamsService {
  apiUrl = "http://localhost:3000/teams";

  constructor(private http: HttpClient) { }

  getAllTeams(): Observable<Team[]> {
    return this.http.get<Team[]>(this.apiUrl);
  }

  delete(team: Team): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${team.id}`);
  }

  update(team: Team): Observable<Team> {
    return this.http.put<Team>(`${this.apiUrl}/${team.id}`, team);
  }

  save(team: Team): Observable<Team> {
    return this.http.post<Team>(this.apiUrl, team);
  }
}
