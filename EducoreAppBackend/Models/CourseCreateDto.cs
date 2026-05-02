namespace EducoreFullStack.Models
{
    public class CourseCreateDto
    {
        public string Name { get; set; } = null!;
        public int? LecturerId { get; set; }
    }
}
