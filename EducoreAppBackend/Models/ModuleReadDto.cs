namespace EducoreFullStack.Models
{
    public class ModuleReadDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = null!;
        public int CourseId { get; set; }

        public string? CourseName { get; set; }
        public int TaskCount { get; set; }
    }
}
