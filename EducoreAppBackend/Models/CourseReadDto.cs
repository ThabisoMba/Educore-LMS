namespace EducoreFullStack.Models
{
    public class CourseReadDto
    {

        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public int? LecturerId { get; set; }
        public string? LecturerName { get; set; }

    }
}
