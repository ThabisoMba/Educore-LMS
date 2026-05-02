using System.ComponentModel.DataAnnotations;

namespace EducoreFullStack.Models.Entities
{
    public class Module
    {
        public int Id { get; set; }

        
        public required string Title { get; set; } 

        public int CourseId { get; set; }
        public Course Course { get; set; } = default!;

        public ICollection<TaskItem> Tasks { get; set; } = new List<TaskItem>();
    }
}
