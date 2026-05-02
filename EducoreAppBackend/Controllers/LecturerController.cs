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
    public class LecturerController : ControllerBase
    {
        private readonly EducoreDbContext _db;

        public LecturerController(EducoreDbContext db)
        {
            _db = db;
        }

        // GET: api/Lecturer
        [HttpGet("GetAll")]
        [Authorize(Roles="Admin")]
        public async Task<ActionResult<IEnumerable<LecturerReadDto>>> GetAll()
        {
            var lecturers = await _db.Lecturers
                .Select(l => new LecturerReadDto
                {
                    Id = l.Id,
                    StaffNumber = l.StaffNumber,
                    Name = l.Name,
                    Surname = l.Surname,
                    CoursesCount = l.Courses.Count
                }).ToListAsync();

            return Ok(lecturers);
        }

        // GET: api/Lecturer/5
        [HttpGet("GetLecturer{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<LecturerReadDto>> GetById(int id)
        {
            var lecturer = await _db.Lecturers
                .Where(l => l.Id == id)
                .Select(l => new LecturerReadDto
                {
                    Id = l.Id,
                    StaffNumber = l.StaffNumber,
                    Name = l.Name,
                    Surname = l.Surname,
                    CoursesCount = l.Courses.Count
                }).FirstOrDefaultAsync();

            if (lecturer == null) return NotFound();
            return Ok(lecturer);
        }

        // POST: api/Lecturer
        [HttpPost("AddLecturer")]
        [Authorize(Roles ="Admin")]
        public async Task<ActionResult<LecturerReadDto>> Create(LecturerCreateDto dto)
        {
            var lecturer = new Lecturer
            {
                StaffNumber = dto.StaffNumber,
                Name = dto.Name,
                Surname = dto.Surname
            };

            _db.Lecturers.Add(lecturer);
            await _db.SaveChangesAsync();

            var readDto = new LecturerReadDto
            {
                Id = lecturer.Id,
                StaffNumber = lecturer.StaffNumber,
                Name = lecturer.Name,
                Surname = lecturer.Surname,
                CoursesCount = 0
            };

            return CreatedAtAction(nameof(GetById), new { id = lecturer.Id }, readDto);
        }

        // PUT: api/Lecturer/5
        [HttpPut("UpdateLecturer/{id}")]
        [Authorize(Roles ="Admin")]
        public async Task<IActionResult> Update(int id, LecturerUpdateDto dto)
        {
            var lecturer = await _db.Lecturers.FindAsync(id);
            if (lecturer == null) return NotFound();

            lecturer.StaffNumber = dto.StaffNumber;
            lecturer.Name = dto.Name;
            lecturer.Surname = dto.Surname;

            await _db.SaveChangesAsync();
            return NoContent();
        }

        // DELETE: api/Lecturer/5
        [HttpDelete("DeleteLecturer/{id}")]
        [Authorize(Roles ="Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            var lecturer = await _db.Lecturers.FindAsync(id);
            if (lecturer == null) return NotFound();

            _db.Lecturers.Remove(lecturer);
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}
    
