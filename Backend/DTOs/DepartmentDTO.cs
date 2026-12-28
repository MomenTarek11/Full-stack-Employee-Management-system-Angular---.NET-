namespace Employee.api.DTOs
{
    public class DepartmentDTO
    {
        public int departmentId { get; set; }
        public string? departmentName { get; set; }
        public bool isActive { get; set; }
    }
    public class AddDepartmentDTO
    {
        public string departmentName { get; set; } = string.Empty;
        public bool isActive { get; set; }
    }
}
