using EducoreFullStack.Data;
using EducoreFullStack.Models;
using EducoreFullStack.Models.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;


namespace EducoreFullStack.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentsController : ControllerBase
    {
        private readonly EducoreDbContext _db;
        public StudentsController(EducoreDbContext db) => _db = db;

        [HttpGet("GetAll")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<IEnumerable<StudentReadDto>>> GetAll([FromQuery] string? q)
        {
            var query = _db.Students.AsQueryable();
            if (!string.IsNullOrWhiteSpace(q))
            {
                q = q.ToLower();
                query = query.Where(s =>
                    s.StudentNumber.ToLower().Contains(q) ||
                    s.Name.ToLower().Contains(q) ||
                    s.Surname.ToLower().Contains(q));
                    
                    
            }
            var items = await query
                .OrderBy(s => s.Surname)
                .Select(s => new StudentReadDto
                {
                    Id = s.Id,
                    StudentNumber = s.StudentNumber,
                    Name = s.Name,
                    Surname = s.Surname,
                    Email = s.Email,
                    Gender = s.Gender,
                    DateOfBirth = s.DateOfBirth,
                    PhoneNumber = s.PhoneNumber,
                    HomeAddress = s.HomeAddress,
                })
                .ToListAsync();

            return Ok(items);
        }
        [HttpGet("GetStudents/{id:int}")]
        [Authorize(Roles = "Admin,")]
        public async Task<ActionResult<Student>> Get(int id)
        {
            var entity = await _db.Students
                .Include(s => s.StudentCourses)
                    .ThenInclude(sc => sc.Course)
                .FirstOrDefaultAsync(s => s.Id == id);

            return entity == null ? NotFound() : Ok(entity);
        }
        [HttpPost("AddStudents")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<Student>> Create(StudentCreateDto dto)
        {
            var entity = new Student
            {
                StudentNumber = dto.StudentNumber,
                Name = dto.Name,
                Surname = dto.Surname,
                Gender = dto.Gender,
                DateOfBirth = dto.DateOfBirth,
                HomeAddress = dto.HomeAddress,
                Email = dto.Email,
                PhoneNumber = dto.PhoneNumber
            };
            _db.Students.Add(entity);
            await _db.SaveChangesAsync();
            return CreatedAtAction(nameof(Get), new { id = entity.Id }, entity);
        }
        [HttpPut("UpdateStudents/{id:int}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update(int id, StudentUpdateDto dto)
        {
            var entity = await _db.Students.FindAsync(id);
            if (entity == null) return NotFound();

            entity.StudentNumber = dto.StudentNumber;
            entity.Name = dto.Name;
            entity.Surname = dto.Surname;
            entity.Gender = dto.Gender;
            entity.DateOfBirth = dto.DateOfBirth;
            entity.HomeAddress = dto.HomeAddress;
            entity.Email = dto.Email;
            entity.PhoneNumber = dto.PhoneNumber;

            await _db.SaveChangesAsync();
            return NoContent();
        }
        [HttpDelete("DeleteStudents/{id:int}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            var entity = await _db.Students.FindAsync(id);
            if (entity == null) return NotFound();
            _db.Students.Remove(entity);
            await _db.SaveChangesAsync();
            return NoContent();
        }

        [HttpPost("EnrollStudents/{studentId:int}/enroll/{courseId:int}")]
        [Authorize(Roles ="Admin")]
        public async Task<IActionResult> Enroll(int studentId, int courseId)
        {
            var exists = await _db.StudentCourses.FindAsync(studentId, courseId);
            if (exists != null) return BadRequest("Already enrolled.");

            var sc = new StudentCourse { StudentId = studentId, CourseId = courseId };
            _db.StudentCourses.Add(sc);
            await _db.SaveChangesAsync();
            return Ok();
        }
    }
}