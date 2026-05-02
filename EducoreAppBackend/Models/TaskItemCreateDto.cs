namespace EducoreFullStack.Models
{
    public class TaskItemCreateDto
    {
        public string TaskName { get; set; } = string.Empty;
        public DateTime DueDate { get; set; }
        public int Status { get; set; } = 0; // default NotStarted
        public int ModuleId { get; set; }
    }
}

