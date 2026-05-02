namespace EducoreFullStack.Models.Entities
{
    public class Lecturer
    {
        public int Id { get; set; }
        public required string StaffNumber { get; set; }
        public required string Name { get; set; } 
        public  required string Surname { get; set; } 

        public ICollection<Course> Courses { get; set; } = new List<Course>();
        public ICollection<LecturerCourse> LecturerCourses { get; set; } = new List<LecturerCourse>();
    }
}
