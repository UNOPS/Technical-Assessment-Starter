using Backend.Models;

namespace Backend.Data;

public static class SeedData
{
    public static void Initialize(AppDbContext context, IConfiguration configuration)
    {
        if (context.Users.Any())
            return;

        var users = configuration.GetSection("Users").Get<List<UserSeedConfig>>();
        if (users is null) return;

        var roleNames = users.Select(u => u.Role).Distinct().ToList();
        var roles = new Dictionary<string, Role>();

        foreach (var roleName in roleNames)
        {
            var role = new Role { Name = roleName };
            context.Roles.Add(role);
            roles[roleName] = role;
        }

        context.SaveChanges();

        foreach (var user in users)
        {
            context.Users.Add(new User
            {
                Username = user.Username,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(user.Password),
                DisplayName = user.DisplayName,
                RoleId = roles[user.Role].Id
            });
        }

        context.SaveChanges();
    }

    private sealed record UserSeedConfig(string Username, string Password, string DisplayName, string Role);
}
