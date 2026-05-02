using Microsoft.AspNetCore.Identity;

namespace EducoreFullStack.Models.Entities
{
        public class ApplicationUser : IdentityUser
        {
            public string FullName { get; set; } = string.Empty;
            public DateTime CreatedAt { get; set; } 
            public int? StudentId { get; set; }
            public Student? Student { get; set; }

            public int? LecturerId { get; set; }
            public Lecturer? Lecturer { get; set; }
        }
    }

