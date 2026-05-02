using EducoreFullStack.Data;
using EducoreFullStack.Models.Entities;
using EducoreFullStack.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EducoreFullStack.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentCourseController : ControllerBase
    {
        private readonly EducoreDbContext _db;

        public StudentCourseController(EducoreDbContext db)
        {
            _db = db;
        }

        // GET: api/StudentCourse/GetAll
        [HttpGet("GetAll")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<IEnumerable<StudentCourseReadDto>>> GetAll()
        {
            var data = await _db.StudentCourses
                .Include(sc => sc.Student)
                .Include(sc => sc.Course)
                .Select(sc => new StudentCourseReadDto
                {
                    StudentId = sc.StudentId,
                    StudentName = $"{sc.Student.Name} {sc.Student.Surname}",
                    CourseId = sc.CourseId,
                    CourseName = $"{sc.Course.Name}",
                })
                .ToListAsync();

            return Ok(data);
        }

        // POST: api/StudentCourse/Assign
        [HttpPost("AddStudentCourse")]
        [Authorize(Roles =("Admin"))]
        
        public async Task<ActionResult> Assign(StudentCourseCreateDto dto)
        {
            var exists = await _db.StudentCourses
                .AnyAsync(sc => sc.StudentId == dto.StudentId && sc.CourseId == dto.CourseId);

            if (exists)
                return BadRequest("This student is already assigned to the selected course.");

            var studentExists = await _db.Students.AnyAsync(s => s.Id == dto.StudentId);
            var courseExists = await _db.Courses.AnyAsync(c => c.Id == dto.CourseId);

            if (!studentExists || !courseExists)
                return NotFound("Invalid Student or Course ID.");

            var newAssignment = new StudentCourse
            {
                StudentId = dto.StudentId,
                CourseId = dto.CourseId
            };

            _db.StudentCourses.Add(newAssignment);
            await _db.SaveChangesAsync();

            return Ok("Student successfully assigned to course.");
        }

        [HttpPut("Update")]
        [Authorize(Roles ="Admin")]

        public async Task<IActionResult> Update(StudentCourseUpdateDto dto)
        {
            var studentCourse = await _db.StudentCourses
                .FirstOrDefaultAsync(sc => sc.StudentId == dto.StudentId && sc.CourseId == dto.CourseId);

            if (studentCourse == null)
                return NotFound();

            // Remove the old association
            _db.StudentCourses.Remove(studentCourse);
            await _db.SaveChangesAsync();

            // Add new association
            var newStudentCourse = new StudentCourse
            {
                StudentId = dto.StudentId,
                CourseId = dto.NewCourseId
            };

            _db.StudentCourses.Add(newStudentCourse);
            await _db.SaveChangesAsync();

            return Ok(newStudentCourse);
        }

        // DELETE: api/StudentCourse/Remove/5/3
        [HttpDelete("Delete/{id}")]
        [Authorize(Roles ="Admin")]
        
        public async Task<ActionResult> Remove(int studentId, int courseId)
        {
            var record = await _db.StudentCourses
                .FirstOrDefaultAsync(sc => sc.StudentId == studentId && sc.CourseId == courseId);

            if (record == null)
                return NotFound("Assignment not found.");

            _db.StudentCourses.Remove(record);
            await _db.SaveChangesAsync();

            return Ok("Student removed from course.");
        }

        // GET: api/StudentCourse/GetByStudent/5
        [HttpGet("GetByStudentCourse/{id}")]
        [Authorize(Roles ="Admin")]
        
        public async Task<ActionResult<IEnumerable<StudentCourseReadDto>>> GetByStudent(int studentId)
        {
            var data = await _db.StudentCourses
                .Include(sc => sc.Course)
                .Include(sc => sc.Student)
                .Where(sc => sc.StudentId == studentId)
                .Select(sc => new StudentCourseReadDto
                {
                    StudentId = sc.StudentId,
                    StudentName = $"{sc.Student.Name} {sc.Student.Surname}",
                    CourseId = sc.CourseId,
                    CourseName = $"{sc.Course.Name}",
                })
                .ToListAsync();

            if (!data.Any())
                return NotFound("This student is not enrolled in any courses.");

            return Ok(data);


        }
    }
}
