using Employee.api.DTOs;
using Employee.api.Model;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using EmployeeModel = Employee.api.Model.Employee;
namespace Employee.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeeController : ControllerBase
    {
        private readonly EmployeeDbContext _context;

        public EmployeeController(EmployeeDbContext context)
        {
            _context = context;
        }
        // 1. GET ALL EMPLOYEES
        [HttpGet("GetAllEmployees")]
        public IActionResult GetAllEmployees(int PageNumber = 1, int PageSize = 10)
        {
            try
            {
                if (PageNumber < 1 || PageSize < 1 || PageSize > 100)
                    return BadRequest("Invalid page number or page size.");

                var query = _context.Employees.AsNoTracking();

                var totalRecords = query.Count();

                var employees = query
                    .OrderBy(x => x.employeeId)
                    .Skip((PageNumber - 1) * PageSize)
                    .Take(PageSize)
                    .Select(x => new EmployeeDTO
                    {
                        id = x.employeeId,
                        name = x.name,
                        contactNo = x.contactNo,
                        email = x.email,
                        city = x.city,
                        state = x.state,
                        pincode = x.pincode,
                        altContactNo = x.altContactNo,
                        address = x.address,
                        role = x.role,
                        Designation = x.designation == null ? null : new DesignationDTO
                        {
                            designationId = x.designation.designationId,
                            depratmentId = x.designation.depratmentId,
                            designationName = x.designation.designationName
                        },
                        department = x.department == null ? null : new DepartmentDTO
                        {
                            departmentId = x.department.departmentId,
                            departmentName = x.department.departmentName
                        }
                    })
                    .ToList();

                return Ok(new
                {
                    pageNo = PageNumber,
                    pageSize = PageSize,
                    total = totalRecords,
                    data = employees,
                    totalPages = (int)Math.Ceiling((double)totalRecords / PageSize)
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPost("AddNewEmployee")]
        public IActionResult AddNewEmployee(AddEmployeeDTO item)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var newEmployee = new EmployeeModel
                {
                    
                    name = item.name,
                    contactNo = item.contactNo,
                    email = item.email,
                    city = item.city,
                    state = item.state,
                    pincode = item.pincode,
                    address = item.address,
                    designationId = item.designationId,
                    createdDate = DateTime.Now,
                    modifiedDate = DateTime.Now,
                    role=item.role,
                    departmentId=item.departmentId,
                    password=item.password

                };

                if (_context.Employees.Any(x=>x.email==item.email ))
                {
                    return BadRequest("Email already exists");
                }

                _context.Employees.Add(newEmployee);
                _context.SaveChanges();

                return Ok(new {message="Employee Added Succefully"});
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // 3. UPDATE EMPLOYEE
        [HttpPut("UpdateEmployee/{id}")]
        public IActionResult UpdateEmployee(int id, AddEmployeeDTO item)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var existedItem = _context.Employees
                    .FirstOrDefault(x => x.employeeId == id);

                if (existedItem is null)
                {
                    return NotFound("Employee Not Found");
                }

                existedItem.name = item.name;
                existedItem.contactNo = item.contactNo;
                existedItem.email = item.email;
                existedItem.city = item.city;
                existedItem.state = item.state;
                existedItem.pincode = item.pincode;
                existedItem.address = item.address;
                existedItem.designationId = item.designationId;
                existedItem.modifiedDate = DateTime.Now;

                _context.SaveChanges();

                return Ok(new {message="Employee updated successfully"});
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
        [HttpGet("GetEmployeeById/{id}")]
        public IActionResult GetEmployeeById(int id)
        {
            try
            {
                var selectedEmployee = _context.Employees.Find(id);

                if (selectedEmployee is null)
                {
                    return NotFound("Employee Not Found");
                }

                return Ok(selectedEmployee);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // 5. DELETE EMPLOYEE
        [HttpDelete("DeleteEmployee/{id}")]
        public IActionResult DeleteEmployee(int id)
        {
            try
            {
                var selectedEmployee = _context.Employees.Find(id);
                if (selectedEmployee is null)
                {
                    return NotFound("Employee Not Found");
                }
                _context.Employees.Remove(selectedEmployee);
                _context.SaveChanges();
                return Ok(new { message = "Deleted successfully"});
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // 6. FILTER EMPLOYEES
        [HttpGet("FilterEmployees")]
        public IActionResult FilterEmployees(
            string? name,
            string? city,
            string? state,
            int? designationId)
        {
            try
            {
                var employees = _context.Employees.AsQueryable();
                if (!string.IsNullOrEmpty(name))
                {
                    employees = employees.Where(x =>
                        x.name!.Contains(name));
                }
                if (!string.IsNullOrEmpty(city))
                {
                    employees = employees.Where(x =>
                        x.city!.Contains(city));
                }
                if (!string.IsNullOrEmpty(state))
                {
                    employees = employees.Where(x =>
                        x.state!.Contains(state));
                }
                if (designationId.HasValue)
                {
                    employees = employees.Where(x =>
                        x.designationId == designationId.Value);
                }
                return Ok(employees.ToList());
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
    }
}
