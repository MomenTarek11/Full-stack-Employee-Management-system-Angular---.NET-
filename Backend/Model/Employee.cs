using Microsoft.AspNetCore.Mvc.RazorPages.Infrastructure;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Employee.api.Model
{
    [Table("employeeTbl")]
    public class Employee
    {
        public int employeeId { get; set; }
        [Required, MaxLength(100)]
        public string? name { get; set; }
        [Required, MaxLength(10),MinLength(10)]
        public string? contactNo { get; set; }
        [Required, MaxLength(100)]

        public string? email { get; set; }
        public string? password { get; set; }
        public string? city { get; set; } 
        public string? state { get; set; }
        public string? pincode { get; set; }
        public string? altContactNo { get; set; }
        public string? address { get; set; }
        public int designationId { get; set; }
        public DateTime createdDate { get; set; }
        public DateTime modifiedDate { get; set; }
        public string role { get; set; } = string.Empty;
    }
}
