var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
var builder = WebApplication.CreateBuilder(args);
builder.UseSentry(o =>
{
    o.Dsn = "https://dd8ed0d131c1832fe8dec6b791072b14@o4512522007412736.ingest.de.sentry.io/4512522049814608";
    // When configuring for the first time, to see what the SDK is doing:
    o.Debug = true;
    // Set TracesSampleRate to 1.0 to capture 100%
    // of transactions for tracing.
    // We recommend adjusting this value in production
    o.TracesSampleRate = 1.0;
    // Send ILogger entries to Sentry as logs
    o.EnableLogs = true;
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();


SentrySdk.CaptureMessage("Hello Sentry");

app.Run();
