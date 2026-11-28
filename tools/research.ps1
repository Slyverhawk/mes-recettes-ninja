$catalogue = Get-Content -LiteralPath 'research/original-catalogue.json' -Raw | ConvertFrom-Json
$catalogue | Where-Object source | ForEach-Object -Parallel {
    $recipe = $_
    try {
        $response = Invoke-WebRequest -Uri $recipe.source -TimeoutSec 20
        [IO.File]::WriteAllText((Join-Path $using:pwd "research/pages/$($recipe.id).html"), $response.Content)
        "$($recipe.id) : $($response.StatusCode) ($($response.RawContentLength) octets)"
    } catch { "$($recipe.id) : $($_.Exception.Message)" }
} -ThrottleLimit 4
