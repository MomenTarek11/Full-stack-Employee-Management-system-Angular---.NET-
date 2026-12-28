using Employee.api.DTOs;
using Employee.api.Model;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Employee.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DesignationController : ControllerBase
    {
        private readonly EmployeeDbContext _context;

        public DesignationController(EmployeeDbContext context)
        {
            _context = context;
        }

        [HttpGet("GetAllDesignations")]
        public IActionResult GetAllDesignation()
        {
            var items = _context.Designations
      //.Include(d => d.Department)
      .ToList();

            return Ok(items);
        }
        [HttpGet("GetDesignationbyid/{id}")]
        public IActionResult GetDesignationById(int id)
        {
            var item = _context.Designations.Find(id);
            if (item is null)
            {
                return NotFound("This item not founed");
            }
            return Ok(item);
        }


        [HttpPost("AddNewDesignation")]
        public IActionResult AddNewDesignation(DesignationDTO item)
        {
            if (item is null)
            {
                return BadRequest("Item not found");
            }
            var designation = new Designation
            {
                depratmentId = item.depratmentId,
                designationName = item.designationName 
            };
            _context.Designations.Add(designation);
            _context.SaveChanges();
            return Ok("Designation Added successfully");
        }

        [HttpPut("UpdateDesignation/{id}")]
        public IActionResult UpdateDesignation(int id, DesignationDTO item)
        {
            var selectedItem = _context.Designations.Find(id);
            if (selectedItem is null)
            {
                return NotFound("This item not found to update");
            }
            selectedItem.depratmentId = item.depratmentId;
            selectedItem.designationName = item.designationName;
            _context.SaveChanges();
            return Ok("Item updated successfully");
        }

        [HttpDelete("DeleteDesignation/{id}")]
        public IActionResult DeleteDesignation(int id)
        {
            var item = _context.Designations.Find(id);
            if (item is null)
            {
                return NotFound("The item not found to delete");
            }
            _context.Designations.Remove(item);
            _context.SaveChanges();
            return Ok("Item deleted succefully");

        }

    }
}
