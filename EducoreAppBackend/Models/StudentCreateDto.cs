namespace EducoreFullStack.Models
{
    public class StudentCreateDto
    {
        public  required string StudentNumber { get; set; } 
        public required string Name { get; set; } 
        public required string Surname { get; set; } 
        public string Gender { get; set; } = "Unspecified";
        public DateTime DateOfBirth { get; set; }
        public required string HomeAddress { get; set; }
        public required string Email { get; set; } 
        public string? PhoneNumber { get; set; }
    }
}
