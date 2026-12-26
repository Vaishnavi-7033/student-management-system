
import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  students: Student[] = [];

  // Get all students
  getStudents(): Student[] {
    return this.students;
  }

  // Add a new student
  addStudent(student: Student): void {
    this.students.push(student);
  }

  // Update student details
  updateStudent(updatedStudent: Student): void {
    const index = this.students.findIndex(
      s => s.id === updatedStudent.id
    );

    if (index !== -1) {
      this.students[index] = updatedStudent;
    }
  }

  // Delete a student
  deleteStudent(id: number): void {
    this.students = this.students.filter(
      student => student.id !== id
    );
  }
}

