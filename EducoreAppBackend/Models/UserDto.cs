namespace EducoreFullStack.Models
{
    public class UserDto
    {
        public required string Id { get; set; } 
        public required string FullName { get; set; } 
        public required string Email { get; set; } 
        public IEnumerable<string> Roles { get; set; } = Array.Empty<string>();
        public required string Token { get; set; } 
    }
}

