using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.JSInterop;
using Microsoft.OpenApi;
using Microsoft.OpenApi.Models;
using SampleApp.API.Data;
using SampleApp.API.Extensions;
using SampleApp.API.Interfaces;
using SampleApp.API.Repositories;
using SampleApp.API.Services;

var builder = WebApplication.CreateBuilder(args);
builder.WebHost.UseUrls("http://localhost:5003");
builder.Services.AddControllers();
builder.Services.AddSwaggerGen();
builder.Services.AddScoped<IUserRepository, UsersRepository>();
builder.Services.AddScoped<TokenService>();
builder.Services.AddSingleton<IRoleRepository, RolesMemoryRepository>();
builder.Services.AddCors();
builder.Services.AddDbContext<SampleAppContext>(o =>
    o.UseNpgsql(builder.Configuration["ConnectionStrings:PostgreSQL"])
);
builder.Services.AddJwtServices(builder.Configuration);

var app = builder.Build();
app.UseSwagger();
app.UseSwaggerUI();
app.UseCors(o =>
    o.WithOrigins("http://localhost:5173") // Адрес вашего фронтенда
        .AllowAnyMethod()
        .AllowAnyHeader()
        .AllowCredentials() // Если используете куки или сессии, но для JWT не обязательно
);
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.Use(
    async (context, next) =>
    {
        if (context.Request.Method == "OPTIONS")
        {
            context.Response.Headers.Append(
                "Access-Control-Allow-Origin",
                context.Request.Headers["Origin"]
            );
            context.Response.Headers.Append(
                "Access-Control-Allow-Methods",
                "GET, POST, PUT, DELETE, OPTIONS"
            );
            context.Response.Headers.Append(
                "Access-Control-Allow-Headers",
                "Content-Type, Authorization"
            );
            context.Response.StatusCode = 200;
            return;
        }
        await next();
    }
);
app.Run();
