using EducoreFullStack.Data;
using EducoreFullStack.Models;
using EducoreFullStack.Models.Adminitrators;
using EducoreFullStack.Models.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EducoreFullStack.Controllers
{

    [Route("api/[controller]")]
    public class CoursesController : ControllerBase
    {
        private readonly EducoreDbContext _db;

        public CoursesController(EducoreDbContext db)
        {
            _db = db;
        }
        
        // GET: api/Courses
        [HttpGet("GetAll")]
        [Authorize(Roles ="Admin")]
        public async Task<ActionResult<IEnumerable<CourseReadDto>>> GetAll()
        {
            var courses = await _db.Courses
                .Include(c => c.Lecturer)
                .Select(c => new CourseReadDto
                {
                    Id = c.Id,
                    Name = c.Name,
                    LecturerId = c.LecturerId,
                    LecturerName = c.Lecturer != null ? c.Lecturer.Name : null
                }).ToListAsync();

            return Ok(courses);
        }

        // GET: api/Courses/5
        [HttpGet("GetCourse/{id}")]
        [Authorize(Roles ="Admin")]
        public async Task<ActionResult<CourseReadDto>> GetById(int id)
        {
            var course = await _db.Courses
                .Include(c => c.Lecturer)
                .Where(c => c.Id == id)
                .Select(c => new CourseReadDto
                {
                    Id = c.Id,
                    Name = c.Name,
                    LecturerId = c.LecturerId,
                    LecturerName = c.Lecturer != null ? c.Lecturer.Name : null
                }).FirstOrDefaultAsync();

            if (course == null) return NotFound();
            return Ok(course);
        }

        // POST: api/Courses
        [HttpPost(("AddCourse"))]
        [Authorize(Roles ="Admin")]
        public async Task<ActionResult<CourseReadDto>> Create(CourseCreateDto dto)
        {
            var course = new Course
            {
                Name = dto.Name,
                LecturerId = dto.LecturerId
            };

            _db.Courses.Add(course);
            await _db.SaveChangesAsync();

            var readDto = new CourseReadDto
            {
                Id = course.Id,
                Name = course.Name,
                LecturerId = course.LecturerId
            };

            return CreatedAtAction(nameof(GetById), new { id = course.Id }, readDto);
        }

        // PUT: api/Courses/5
        [HttpPut("UpdateCourse/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update(int id, CourseUpdateDto dto)
        {
            var course = await _db.Courses.FindAsync(id);
            if (course == null) return NotFound();

            course.Name = dto.Name;
            course.LecturerId = dto.LecturerId;

            await _db.SaveChangesAsync();
            return NoContent();
        }

        // DELETE: api/Courses/5
        [HttpDelete("Delete/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            var course = await _db.Courses.FindAsync(id);
            if (course == null) return NotFound();

            _db.Courses.Remove(course);
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}

