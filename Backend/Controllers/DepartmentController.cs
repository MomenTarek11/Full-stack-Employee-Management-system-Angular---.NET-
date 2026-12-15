using Employee.api.DTOs;
using Employee.api.Model;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Employee.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DepartmentController : ControllerBase
    {
        private readonly EmployeeDbContext _context;
        public DepartmentController(EmployeeDbContext context)
        {
            _context= context;
        }

        [HttpGet("GetAllDepartment")]
        public IActionResult GetAllDepartment()
        {
            var departments = _context.Departements.ToList();
            return Ok(departments);
        }
        [HttpPost("AddNewDepartment")]
        public  IActionResult AddNewDepartment(Departement Item)
        {
           _context.Departements.Add(Item);
            _context.SaveChanges();
            return Ok();
        }
        [HttpPut("UpdateDepartment/{id}")]
        public IActionResult UpdateDepartment(int id ,DepartmentDTO item)
        {
            var ExistedItem= _context.Departements.FirstOrDefault(x=>x.departmentId==id);
            if (ExistedItem is null)
            {
                return NotFound();
            }
            ExistedItem.departmentName = item.departmentName;
            ExistedItem.isActive = item.isActive;
            _context.SaveChanges();
            return Ok("Item Updated Successfully");
        }
        [HttpGet("GetDepartmentById/{id}")]
        public IActionResult GetDepartmentById(int id)
        {
            var selectedDepartment = _context.Departements.Find(id);
            if (selectedDepartment is null)
            {
                return NotFound();
            }
            return Ok(selectedDepartment);
        }
        [HttpDelete("DeleteDepartment/{id}")]
        public IActionResult DeleteDepartment(int id)
        {
            var selectedDepartment = _context.Departements.Find(id);
            if (selectedDepartment is null)
            {
                return NotFound();
            }
            _context.Departements.Remove(selectedDepartment);
            _context.SaveChanges();
            return Ok("Department Deleted successfully");
        }
    }
}
