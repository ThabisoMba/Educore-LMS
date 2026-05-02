namespace EducoreFullStack.Models
{
    public class TaskItemReadDto
    {
        public int Id { get; set; }
        public string TaskName { get; set; } = string.Empty;
        public DateTime DueDate { get; set; }
        public int Status { get; set; } // you can map enum as int
        public int ModuleId { get; set; }
    }
}
