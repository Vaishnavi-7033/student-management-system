import { FormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {

  students: Student[] = [];
  searchText: string = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.students = this.studentService.getStudents();
  }

  // Search students
  get filteredStudents(): Student[] {
    const search = this.searchText.toLowerCase().trim();

    return this.students.filter(student =>
      student.fullName.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.course.toLowerCase().includes(search)
    );
  }

  // Edit student with validation
  editStudent(student: Student): void {

    const fullName = prompt('Enter full name:', student.fullName);
    if (fullName === null) return;

    if (!/^[A-Za-z ]{3,50}$/.test(fullName.trim())) {
      alert('Name must contain 3–50 letters and spaces.');
      return;
    }

    const email = prompt('Enter email:', student.email);
    if (email === null) return;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      alert('Please enter a valid email address.');
      return;
    }

    const course = prompt('Enter course:', student.course);
    if (course === null) return;

    if (course.trim().length < 2 || course.trim().length > 50) {
      alert('Course must contain 2–50 characters.');
      return;
    }

    const ageInput = prompt('Enter age:', student.age.toString());
    if (ageInput === null) return;

    const age = Number(ageInput);

    if (!Number.isInteger(age) || age < 16 || age > 100) {
      alert('Please enter a valid age between 16 and 100.');
      return;
    }

    const updatedStudent: Student = {
      ...student,
      fullName: fullName.trim(),
      email: email.trim(),
      course: course.trim(),
      age
    };

    this.studentService.updateStudent(updatedStudent);

    this.students = this.studentService.getStudents();

    alert('Student updated successfully!');
  }

  // Delete student
  deleteStudent(id: number): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      this.studentService.deleteStudent(id);
      this.students = this.studentService.getStudents();

      alert('Student deleted successfully!');
    }
  }
}