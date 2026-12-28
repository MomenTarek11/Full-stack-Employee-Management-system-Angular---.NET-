using System.ComponentModel.DataAnnotations;

namespace Employee.api.DTOs
{
    public class EmployeeDTO
    {
        [Key]
        public int id { get; set; }
        [Required, MaxLength(100)]
        public string? name { get; set; }

        [Required, MaxLength(10), MinLength(10)]
        public string? contactNo { get; set; }

        [Required, EmailAddress]
        public string? email { get; set; }

        public string? city { get; set; }
        public string? state { get; set; }
        public string? pincode { get; set; }
        public string? altContactNo { get; set; }
        public string? address { get; set; }

        [Range(1, int.MaxValue,
            ErrorMessage = "Please select a valid designation")]
        public DesignationDTO? Designation { get; set; }
        public DepartmentDTO? department { get; set; }
        public string? role { get; set; }
    }
    public class AddEmployeeDTO
    {
        public string? name { get; set; }
        public string? contactNo { get; set; }
        public string? email { get; set; }
        public string? password { get; set; }
        public string? city { get; set; }
        public string? state { get; set; }
        public string? pincode { get; set; }
        public string? address { get; set; }
        public int departmentId { get; set; }
        public int designationId { get; set; }
        public string? role { get; set; }
    }
}
