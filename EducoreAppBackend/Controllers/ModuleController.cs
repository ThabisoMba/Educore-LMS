using EducoreFullStack.Data;
using EducoreFullStack.Models;
using EducoreFullStack.Models.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;



namespace EducoreFullStack.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ModuleController : ControllerBase
    {
        private readonly EducoreDbContext _db;

        public ModuleController(EducoreDbContext db)
        {
            _db = db;
        }

        [HttpGet("GetAll")]
        [Authorize(Roles="Admin")]
        public async Task<ActionResult<IEnumerable<ModuleReadDto>>> GetAll()
        {
            var modules = await _db.Modules
                .Include(m => m.Course)
                .Select(m => new ModuleReadDto
                {
                    Id = m.Id,
                    Title = m.Title,
                    CourseId = m.CourseId,
                    CourseName = m.Course.Name,
                    TaskCount = m.Tasks.Count
                }).ToListAsync();

            return Ok(modules);
        }

        [HttpGet("GetModule/{id}")]
        [Authorize(Roles ="Admin")]
        public async Task<ActionResult<ModuleReadDto>> GetById(int id)
        {
            var module = await _db.Modules
                .Include(m => m.Course)
                .Where(m => m.Id == id)
                .Select(m => new ModuleReadDto
                {
                    Id = m.Id,
                    Title = m.Title,
                    CourseId = m.CourseId,
                    CourseName = m.Course.Name,
                    TaskCount = m.Tasks.Count
                }).FirstOrDefaultAsync();

            if (module == null) return NotFound();
            return Ok(module);
        }

        [HttpPost("AddModule")]
        [Authorize(Roles ="Admin")]
        public async Task<ActionResult<ModuleReadDto>> Create(ModuleCreateDto dto)
        {
            var module = new Module
            {
                Title = dto.Title,
                CourseId = dto.CourseId
            };

            _db.Modules.Add(module);
            await _db.SaveChangesAsync();

            var readDto = new ModuleReadDto
            {
                Id = module.Id,
                Title = module.Title,
                CourseId = module.CourseId,
                TaskCount = 0
            };

            return CreatedAtAction(nameof(GetById), new { id = module.Id }, readDto);
        }

        [HttpPut("Update/{id}")]
        [Authorize(Roles ="Admin")]
        public async Task<IActionResult> Update(int id, ModuleUpdateDto dto)
        {
            var module = await _db.Modules.FindAsync(id);
            if (module == null) return NotFound();

            module.Title = dto.Title;
            module.CourseId = dto.CourseId;

            await _db.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("Delete/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            var module = await _db.Modules.FindAsync(id);
            if (module == null) return NotFound();

            _db.Modules.Remove(module);
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}

      
