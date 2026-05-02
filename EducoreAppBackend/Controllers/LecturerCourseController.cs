using EducoreFullStack.Data;
using EducoreFullStack.Models.Entities;
using EducoreFullStack.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

namespace EducoreFullStack.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LecturerCourseController : ControllerBase
    {
        private readonly EducoreDbContext _context;

        public LecturerCourseController(EducoreDbContext context)
        {
            _context = context;
        }


        [HttpGet("GetAll")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<IEnumerable<LecturerCourseReadDto>>> GetAll()
        {
            var data = await _context.LecturerCourses
                .Include(lc => lc.Lecturer)
                .Include(lc => lc.Course)
                .Select(lc => new LecturerCourseReadDto
                {
                    Id = lc.Id,
                    LecturerId = lc.LecturerId,
                    CourseId = lc.CourseId,
                    LecturerName = lc.Lecturer.Name,
                    LecturerSurname = lc.Lecturer.Surname,
                    CourseName = lc.Course.Name
                })
                .ToListAsync();

            return Ok(data);
        }

        // ✅ POST: api/LecturerCourse/Create
        [HttpPost("Add")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult> Create([FromBody] LecturerCourseCreateDto dto)
        {
            var lecturer = await _context.Lecturers.FindAsync(dto.LecturerId);
            var course = await _context.Courses.FindAsync(dto.CourseId);

            if (lecturer == null || course == null)
                return NotFound("Lecturer or Course not found.");

            // prevent duplicate assignment
            var exists = await _context.LecturerCourses
                .AnyAsync(lc => lc.LecturerId == dto.LecturerId && lc.CourseId == dto.CourseId);

            if (exists)
                return BadRequest("This lecturer is already assigned to this course.");

            var entity = new LecturerCourse
            {
                LecturerId = dto.LecturerId,
                CourseId = dto.CourseId
            };

            _context.LecturerCourses.Add(entity);
            await _context.SaveChangesAsync();

            return Ok("Lecturer assigned successfully.");
        }

        // ✅ PUT: api/LecturerCourse/Update/{id}
        [HttpPut("Update/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult> Update(int id, [FromBody] LecturerCourseUpdateDto dto)
        {
            var entity = await _context.LecturerCourses.FindAsync(id);
            if (entity == null)
                return NotFound("Assignment not found.");

            // optional: check if the new assignment already exists
            var exists = await _context.LecturerCourses
                .AnyAsync(lc => lc.LecturerId == dto.LecturerId && lc.CourseId == dto.CourseId && lc.Id != id);

            if (exists)
                return BadRequest("This lecturer is already assigned to this course.");

            entity.LecturerId = dto.LecturerId;
            entity.CourseId = dto.CourseId;

            await _context.SaveChangesAsync();
            return Ok("Assignment updated successfully.");
        }

        // ✅ DELETE: api/LecturerCourse/Delete/{id}
        [HttpDelete("Delete/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult> Delete(int id)
        {
            var entity = await _context.LecturerCourses.FindAsync(id);
            if (entity == null)
                return NotFound("Assignment not found.");

            _context.LecturerCourses.Remove(entity);
            await _context.SaveChangesAsync();

            return Ok("Assignment deleted successfully.");
        }

        [HttpGet("GetByLecturer/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<IEnumerable<LecturerCourseReadDto>>> GetByLecturer(int id)
        {
            var data = await _context.LecturerCourses
                .Include(lc => lc.Course)
                .Include(lc => lc.Lecturer)
                .Where(lc => lc.LecturerId == id)
                .Select(lc => new LecturerCourseReadDto
                {
                    Id = lc.Id,
                    LecturerId = lc.LecturerId,
                    CourseId = lc.CourseId,
                    LecturerName = lc.Lecturer.Name,
                    LecturerSurname = lc.Lecturer.Surname,
                    CourseName = lc.Course.Name
                })
                .ToListAsync();

            if (!data.Any())
                return NotFound("This lecturer is not assigned to any courses.");

            return Ok(data);
        }
    }
}
