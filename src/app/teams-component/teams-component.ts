import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Team } from '../team';
import { TeamsService } from '../teams-service';

@Component({
  selector: 'app-teams-component',
  standalone: false,
  templateUrl: './teams-component.html',
  styleUrl: './teams-component.css',
})
export class TeamsComponent {
  formGroupTeam: FormGroup;
  teams = signal<Team[]>([]);
  isEditing: boolean = false;

  constructor(private formBuilder: FormBuilder, private service: TeamsService) {
    this.formGroupTeam = this.formBuilder.group({
      id: [],
      name: [],
      mascot: [],
      sponsor: [],
      nationalRank: [],
      foundationYear: [],
      hasWorldClubCup: []
    });
  };

  ngOnInit(): void {
    this.service.getAllTeams().subscribe({
      next: json => this.teams.set(json)
    });
  }

  delete(team: Team) {
    this.service.delete(team).subscribe(
      {
        next: () => { this.teams.update(teams => teams.filter(t => t.id !== team.id)); }
      })
  }

  update() {
    this.service.update(this.formGroupTeam.value).subscribe(
      {
        next: json => {
          this.teams.update(teams => teams.map(t => t.id === json.id ? json : t));
          this.isEditing = false;
          this.formGroupTeam.reset();
        }
      }
    )
  }

  onClickUpdate(team: Team) {
    this.formGroupTeam.setValue(team);
    this.isEditing = true;
  }

  save() {
    this.service.save(this.formGroupTeam.value).subscribe({
      next: json => {
        this.teams.update(teams => [...teams, json]);
        this.formGroupTeam.reset();
      }
    });
  }
}
