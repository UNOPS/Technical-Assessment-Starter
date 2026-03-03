using System.ComponentModel.DataAnnotations;

namespace Backend.Models;

public sealed class Role
{
    public int Id { get; set; }

    [Required]
    [MaxLength(20)]
    public string Name { get; set; } = string.Empty;
}
