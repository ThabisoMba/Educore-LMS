namespace EducoreFullStack.Models
{
    public class TaskItemUpdateDto
    {
        public string TaskName { get; set; } = string.Empty;
        public DateTime DueDate { get; set; }
        public int Status { get; set; }
        public int ModuleId { get; set; }
    }
}
