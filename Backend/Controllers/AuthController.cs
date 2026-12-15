using Employee.api.DTOs;
using Employee.api.Model;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Employee.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly EmployeeDbContext _context;

        public AuthController(EmployeeDbContext context)
        {
            this._context = context;
        }
        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto login)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }
                var user = await _context.Employees.FirstOrDefaultAsync(employee => employee.email == login.email);
                if (user == null)
                {
                    return Unauthorized(new { Message = "Invalid Email or Password" });
                }
                if (user.password != login.password)
                {
                    return Unauthorized(new { Message = "Invalid Email or Password" });
                }
                return Ok(new
                {
                    message = "Login Successful",
                    data = new
                    {
                        user
                    } 
                });
            }
            catch (Exception ex)
            {
                return BadRequest(ex);
            }

        }
    }
}
