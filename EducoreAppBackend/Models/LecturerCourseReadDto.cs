namespace EducoreFullStack.Models
{
    public class LecturerCourseReadDto
    {

        public int Id { get; set; }
        public int LecturerId { get; set; }
        public int CourseId { get; set; }

        // Extra details for frontend display
        public string LecturerName { get; set; } = string.Empty;
        public string LecturerSurname { get; set; } = string.Empty;
        public string CourseName { get; set; } = string.Empty;
    }
}
