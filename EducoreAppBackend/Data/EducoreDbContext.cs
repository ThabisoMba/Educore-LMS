using EducoreFullStack.Models.Entities;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using System;

namespace EducoreFullStack.Data
{
    public class EducoreDbContext : IdentityDbContext<ApplicationUser>
    {
        public EducoreDbContext(DbContextOptions<EducoreDbContext> options) : base(options) { }

        public DbSet<Student> Students => Set<Student>();
        public DbSet<Lecturer> Lecturers => Set<Lecturer>();
        public DbSet<Course> Courses => Set<Course>();
        public DbSet<Module> Modules => Set<Module>();
        public DbSet<TaskItem> Tasks => Set<TaskItem>();
        public DbSet<StudentCourse> StudentCourses => Set<StudentCourse>();
        public DbSet<LecturerCourse> LecturerCourses => Set<LecturerCourse>();

        protected override void OnModelCreating(ModelBuilder b)
        {
            base.OnModelCreating(b);

            b.Entity<Student>()
                .HasIndex(x => x.StudentNumber)
                .IsUnique();

            b.Entity<Lecturer>()
                .HasIndex(x => x.StaffNumber)
                .IsUnique();

            b.Entity<StudentCourse>()
                .HasKey(sc => new { sc.StudentId, sc.CourseId });

            b.Entity<StudentCourse>()
                .HasOne(sc => sc.Student)
                .WithMany(s => s.StudentCourses)
                .HasForeignKey(sc => sc.StudentId);

            b.Entity<StudentCourse>()
                .HasOne(sc => sc.Course)
                .WithMany(c => c.StudentCourses)
                .HasForeignKey(sc => sc.CourseId);

            b.Entity<Course>()
                .HasOne(c => c.Lecturer)
                .WithMany(l => l.Courses)
                .HasForeignKey(c => c.LecturerId)
                .OnDelete(DeleteBehavior.SetNull);

            b.Entity<Module>()
                .HasOne(m => m.Course)
                .WithMany(c => c.Modules)
                .HasForeignKey(m => m.CourseId);

            b.Entity<TaskItem>()
                .Property(t => t.Status)
                .HasConversion<int>();

            b.Entity<LecturerCourse>()
                .HasKey(lc => lc.Id);

            b.Entity<LecturerCourse>()
               .HasKey(lc => lc.Id);

            b.Entity<LecturerCourse>()
                .HasOne(lc => lc.Lecturer)
                .WithMany(l => l.LecturerCourses) // ✅ points to ICollection<LecturerCourse>
                .HasForeignKey(lc => lc.LecturerId)
                .OnDelete(DeleteBehavior.Restrict);

            b.Entity<LecturerCourse>()
                .HasOne(lc => lc.Course)
                .WithMany(c => c.LecturerCourses) // ✅ points to ICollection<LecturerCourse>
                .HasForeignKey(lc => lc.CourseId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
