namespace EducoreFullStack.Models
{
    public class LecturerReadDto
    {
        public int Id { get; set; }
        public string StaffNumber { get; set; } = null!;
        public string Name { get; set; } = null!;
        public string Surname { get; set; } = null!;
        public int CoursesCount { get; set; }
    }
}
