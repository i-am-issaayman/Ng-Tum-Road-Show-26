import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Task {
  id: number;
  course: string;
  deadline: string;
  completed: boolean;
}

@Component({
  selector: 'app-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tracker.component.html',
  styleUrls: ['./tracker.component.css']
})
export class TrackerComponent implements OnInit {

  tasks: Task[] = [];
  newCourse = '';
  newDeadline = '';
  currentFilter = 'all';

  ngOnInit() {
    const saved = localStorage.getItem('pwani_tasks');
    if (saved) {
      this.tasks = JSON.parse(saved);
    }
  }

  saveData() {
    localStorage.setItem('pwani_tasks', JSON.stringify(this.tasks));
  }

  addTask() {
    if (this.newCourse && this.newDeadline) {
      this.tasks.push({
        id: Date.now(),
        course: this.newCourse,
        deadline: this.newDeadline,
        completed: false
      });
      this.newCourse = '';
      this.newDeadline = '';
      this.saveData();
    }
  }

  toggleDone(task: Task) {
    task.completed = !task.completed;
    this.saveData();
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.saveData();
  }

  setFilter(filter: string) {
    this.currentFilter = filter;
  }

  get filteredTasks() {
    if (this.currentFilter === 'pending') {
      return this.tasks.filter(t => !t.completed);
    }
    if (this.currentFilter === 'completed') {
      return this.tasks.filter(t => t.completed);
    }
    return this.tasks;
  }
}