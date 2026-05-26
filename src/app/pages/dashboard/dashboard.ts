import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UserService } from '../../services/user';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  users: any[] = [];
  filteredUsers: any[] = [];

  searchText: string = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.getUsers();
  }

  getUsers() {

    this.userService.getUsers().subscribe((data) => {
      this.users = data;
      this.filteredUsers = data;
    });

  }

  searchUsers() {

    const value = this.searchText.toLowerCase();

    this.filteredUsers = this.users.filter((user) => {

      return (
        user.username.toLowerCase().includes(value) ||
        user.id.toString().includes(value)
      );

    });

  }

}