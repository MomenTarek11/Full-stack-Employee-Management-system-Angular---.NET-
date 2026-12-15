using System.ComponentModel.DataAnnotations;

namespace Employee.api.DTOs
{
    public class EmployeeDTO
    {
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

        [Range(1, int.MaxValue, ErrorMessage = "Please select a valid designation")]
        public int designationId { get; set; }

        public string role { get; set; } = string.Empty;
    }
}
