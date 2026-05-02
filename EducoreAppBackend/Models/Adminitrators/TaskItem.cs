using System.ComponentModel.DataAnnotations;

namespace EducoreFullStack.Models.Entities
{
    public enum TaskStatus { NotStarted = 0, InProgress = 1, Complete = 2 }
    public class TaskItem
    {
        public int Id { get; set; }
        public required string TaskName { get; set; } = string.Empty;

        public DateTime DueDate { get; set; }

        public TaskStatus Status { get; set; } = TaskStatus.NotStarted;

        public int ModuleId { get; set; }
        public Module Module { get; set; } = default!;
    }
}
