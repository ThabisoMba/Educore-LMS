using EducoreFullStack.Data;
using EducoreFullStack.Models.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskStatusEnum = EducoreFullStack.Models.Entities.TaskStatus;


namespace EducoreFullStack.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TasksController : ControllerBase
    {
        private readonly EducoreDbContext _db;
        public TasksController(EducoreDbContext db) => _db = db;

        [HttpGet("by-student/{studentId:int}")]
        [Authorize(Roles = "Student,Lecturer")]
        public async Task<ActionResult<IEnumerable<TaskItem>>> GetByStudent(int studentId, [FromQuery] TaskStatusEnum? status)
        {
            var moduleIds = await _db.StudentCourses
                .Where(sc => sc.StudentId == studentId)
                .SelectMany(sc => sc.Course.Modules.Select(m => m.Id))
                .ToListAsync();

            var query = _db.Tasks.Where(t => moduleIds.Contains(t.ModuleId));
            if (status.HasValue) query = query.Where(t => t.Status == status.Value);

            return Ok(await query
                .Include(t => t.Module)
                .ThenInclude(m => m.Course)
                .OrderBy(t => t.DueDate)
                .ToListAsync());
       
        }
    }
}
