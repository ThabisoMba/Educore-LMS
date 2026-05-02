using EducoreFullStack.Data;
using EducoreFullStack.Models.Entities;
using EducoreFullStack.Models;
using Microsoft.AspNetCore.Mvc;
using TaskStatusEnum = EducoreFullStack.Models.Entities.TaskStatus;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Authorization.Infrastructure;


namespace EducoreFullStack.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TaskItemController : ControllerBase
    {
        private readonly EducoreDbContext _db;

        public TaskItemController(EducoreDbContext db)
        {
            _db = db;
        }

        // GET: api/TaskItem/GetAll
        [HttpGet("GetAll")]
        [Authorize(Roles="Lecturer,Student")]
        public async Task<ActionResult<IEnumerable<TaskItemReadDto>>> GetAll()
        {
            var tasks = await _db.Tasks
                .Select(t => new TaskItemReadDto
                {
                    Id = t.Id,
                    TaskName = t.TaskName,
                    DueDate = t.DueDate,
                    Status = (int)t.Status,
                    ModuleId = t.ModuleId
                })
                .ToListAsync();

            return Ok(tasks);
        }

        // GET: api/TaskItem/GetById/5
        [HttpGet("GetById/{id}")]
        [Authorize(Roles ="Lecturer,Student")]
        public async Task<ActionResult<TaskItemReadDto>> GetById(int id)
        {
            var task = await _db.Tasks.FindAsync(id);
            if (task == null)
                return NotFound();

            return Ok(new TaskItemReadDto
            {
                Id = task.Id,
                TaskName = task.TaskName,
                DueDate = task.DueDate,
                Status = (int)task.Status,
                ModuleId = task.ModuleId
            });
        }

        // POST: api/TaskItem/Add
        [HttpPost("Add")]
        [Authorize(Roles="Lecturer")]
        public async Task<ActionResult<TaskItemReadDto>> Add(TaskItemCreateDto dto)
        {
            var task = new TaskItem
            {
                TaskName = dto.TaskName,
                DueDate = dto.DueDate,
                Status = (TaskStatusEnum)dto.Status,
                ModuleId = dto.ModuleId
            };

            _db.Tasks.Add(task);
            await _db.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = task.Id }, new TaskItemReadDto
            {
                Id = task.Id,
                TaskName = task.TaskName,
                DueDate = task.DueDate,
                Status = (int)task.Status,
                ModuleId = task.ModuleId
            });
        }

        // PUT: api/TaskItem/Update/5
        [HttpPut("Update/{id}")]
        [Authorize(Roles ="Lecturer,Student")]
        public async Task<IActionResult> Update(int id, TaskItemUpdateDto dto)
        {
            var task = await _db.Tasks.FindAsync(id);
            if (task == null)
                return NotFound();

            task.TaskName = dto.TaskName;
            task.DueDate = dto.DueDate;
            task.Status = (TaskStatusEnum)dto.Status;
            task.ModuleId = dto.ModuleId;

            _db.Entry(task).State = EntityState.Modified;
            await _db.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/TaskItem/Delete/5
        [HttpDelete("Delete/{id}")]
        [Authorize(Roles ="Lecturer")]
        public async Task<IActionResult> Delete(int id)
        {
            var task = await _db.Tasks.FindAsync(id);
            if (task == null)
                return NotFound();

            _db.Tasks.Remove(task);
            await _db.SaveChangesAsync();

            return NoContent();

        }
    }
}
    

