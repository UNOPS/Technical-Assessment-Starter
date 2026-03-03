using System.ComponentModel.DataAnnotations;

namespace Backend.Models;

public sealed class User
{
    public int Id { get; set; }

    [Required]
    [MaxLength(50)]
    public string Username { get; set; } = string.Empty;

    [Required]
    public string PasswordHash { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string DisplayName { get; set; } = string.Empty;

    public int RoleId { get; set; }
    public Role Role { get; set; } = null!;
}
