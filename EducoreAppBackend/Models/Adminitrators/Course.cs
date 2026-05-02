using System.ComponentModel.DataAnnotations;
using System.Reflection;

namespace EducoreFullStack.Models.Entities
{
    public class Course
    {
        public int Id { get; set; }
        public required string Name { get; set; } 

        public int? LecturerId { get; set; }
        public Lecturer? Lecturer { get; set; }

        public ICollection<Module> Modules { get; set; } = new List<Module>();
        public ICollection<StudentCourse> StudentCourses { get; set; } = new List<StudentCourse>();
        public ICollection<LecturerCourse> LecturerCourses { get; set; } = new List<LecturerCourse>();
    }
}
