using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class HealthController : ControllerBase
{
    private readonly IConfiguration _configuration;

    public HealthController(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    [HttpGet]
    public IActionResult Get()
    {
        var configured = _configuration.GetSection("Users").GetChildren().Any();

        return Ok(new { status = "ok", configured, timestamp = DateTime.UtcNow });
    }
}
