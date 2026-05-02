namespace EducoreFullStack.Models
{
    public class StudentReadDto
    {
        public int Id { get; set; }
        public required string StudentNumber { get; set; } 
        public required string Name { get; set; } 
        public required string Surname { get; set; } 
        public required string Email { get; set; } 
        public required string Gender { get; set; }
        public required DateTime DateOfBirth { get; set; }
        public required string HomeAddress { get; set; }
        public  string? PhoneNumber { get; set; }
        
    }
}
 