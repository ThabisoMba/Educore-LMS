namespace EducoreFullStack.Models.Entities;
public class LecturerCourse
{
    
    public int Id { get; set; }


    public int LecturerId { get; set; }

 
    public int CourseId { get; set; }


    public Lecturer Lecturer { get; set; } = default!;
    public Course Course { get; set; } = default!;
}


