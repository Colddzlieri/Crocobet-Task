import { Component, OnInit } from '@angular/core';
import { DataService } from '../services/data.service';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: { name: string };
}

@Component({
  selector: 'app-all-users',
  templateUrl: './all-users.component.html',
  styleUrls: ['./all-users.component.css']
})
export class AllUsersComponent implements OnInit {

  users: User[] = [];
  searchTerm: string = '';

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getUsers().subscribe((users: User[]) => {
      this.users = users;
    });
  }

  getFirstName(fullName: string): string {
    return fullName.split(' ')[0];
  }

  getLastName(fullName: string): string {
    return fullName.split(' ')[1] || '';
  }

  // filter users

  filteredUsers(): User[] {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      return this.users;
    }

    return this.users.filter(user =>
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user.phone.toLowerCase().includes(term) 
    );
  }
}